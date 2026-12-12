// Data sources. Every call goes through the recorder, so nothing enters the
// pipeline without a citable record behind it.
import { record } from './store.mjs';

const CG_BASE = process.env.CG_BASE || 'https://api.coingecko.com/api/v3';
const CG_KEY = process.env.COINGECKO_API_KEY || '';
const HELIUS_KEY = process.env.HELIUS_API_KEY || '';
const HELIUS_RPC = process.env.HELIUS_RPC || 'https://mainnet.helius-rpc.com';

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

function cgHeaders() {
  const h = { accept: 'application/json' };
  if (CG_KEY) h['x-cg-demo-api-key'] = CG_KEY;
  return h;
}

// Coingecko public tier is aggressively throttled; back off instead of failing.
async function cgGet(run, pathname, params = {}, { note = null, tries = 5 } = {}) {
  const qs = new URLSearchParams(params).toString();
  const url = `${CG_BASE}${pathname}${qs ? '?' + qs : ''}`;
  let lastErr = null;
  for (let i = 0; i < tries; i++) {
    const res = await fetch(url, { headers: cgHeaders() });
    const text = await res.text();
    if (res.status === 429) {
      const wait = 8000 * (i + 1);
      console.error(`  429 on ${pathname}, backing off ${wait}ms`);
      await sleep(wait);
      lastErr = new Error('429 after retries');
      continue;
    }
    const out = record(run, { source: 'coingecko', method: 'GET', url, params, status: res.status, bodyText: text, note });
    if (!res.ok) throw new Error(`coingecko ${res.status} ${pathname}: ${text.slice(0, 160)}`);
    return out;
  }
  throw lastErr || new Error('coingecko failed');
}

async function heliusRpc(run, method, params, note) {
  const url = `${HELIUS_RPC}/?api-key=${HELIUS_KEY}`;
  const res = await fetch(url, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ jsonrpc: '2.0', id: 1, method, params }),
  });
  const text = await res.text();
  const out = record(run, { source: 'helius', method, url: `${HELIUS_RPC}/?api-key=***`, params, status: res.status, bodyText: text, note });
  if (!res.ok) throw new Error(`helius ${res.status} ${method}: ${text.slice(0, 160)}`);
  if (out.body?.error) throw new Error(`helius ${method}: ${JSON.stringify(out.body.error).slice(0, 160)}`);
  return out;
}

export const sources = {
  // ---- market identity -------------------------------------------------
  tokenByContract: (run, mint) =>
    cgGet(run, `/coins/solana/contract/${mint}`, { localization: 'false', tickers: 'false', market_data: 'true', community_data: 'false', developer_data: 'false' }, { note: 'token identity + market snapshot' }),

  marketChart: (run, coingeckoId, days) =>
    cgGet(run, `/coins/${coingeckoId}/market_chart`, { vs_currency: 'usd', days: String(days), interval: 'daily' }, { note: `${days}d price and volume series` }),

  categories: (run, coingeckoId) =>
    cgGet(run, `/coins/${coingeckoId}`, { localization: 'false', tickers: 'false', market_data: 'false', community_data: 'false', developer_data: 'false' }, { note: 'categories and platform identity' }),

  trending: (run) =>
    cgGet(run, '/search/trending', {}, { note: 'current trending coins (context for comparables)' }),

  global: (run) =>
    cgGet(run, '/global', {}, { note: 'market-wide context' }),

  markets: (run, ids) =>
    cgGet(run, '/coins/markets', {
      vs_currency: 'usd', ids: ids.join(','),
      price_change_percentage: '24h,7d', per_page: String(ids.length), page: '1',
    }, { note: 'comparable snapshot' }),

  // ---- on-chain ---------------------------------------------------------
  mintAccount: async (run, mint) => {
    const out = await heliusRpc(run, 'getAccountInfo', [mint, { encoding: 'jsonParsed' }], 'mint authority and supply');
    return out;
  },
  // DAS getTokenAccounts returns owner + balance per token account, which the
  // plain getTokenLargestAccounts does not (it returns accounts, not owners, so
  // one wallet holding twenty accounts looks like twenty holders).
  tokenAccounts: async (run, mint, pages = 3) => {
    const out = [];
    for (let page = 1; page <= pages; page++) {
      const r = await heliusRpc(run, 'getTokenAccounts', { mint, limit: 1000, page }, `holder page ${page}`);
      out.push(r);
      const n = r.body?.result?.token_accounts?.length || 0;
      if (n < 1000) break;
    }
    return out;
  },
  supply: (run, mint) =>
    heliusRpc(run, 'getTokenSupply', [mint], 'supply and decimals'),
};

export { sleep };
