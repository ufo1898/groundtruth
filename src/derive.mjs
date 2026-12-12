// Pure derivations: raw response bodies in, numbered facts out.
// No network here. Every returned fact carries the record ids it came from,
// so `verify` can replay this file against the stored bytes and get the same
// numbers back.
//
// A fact is:
//   { key, label, value, display, unit, cites: [recordId], formula }

const num = (x) => (typeof x === 'number' && Number.isFinite(x) ? x : null);

function fact(key, label, value, cites, opts = {}) {
  return {
    key, label, value,
    display: opts.display !== undefined ? opts.display : fmt(value, opts),
    unit: opts.unit || null,
    cites,
    formula: opts.formula || null,
  };
}

export function fmt(v, opts = {}) {
  if (v === null || v === undefined) return 'n/a';
  if (typeof v === 'string') return v;
  const d = opts.digits ?? 2;
  const abs = Math.abs(v);
  if (opts.unit === 'usd') {
    if (abs >= 1e9) return '$' + (v / 1e9).toFixed(2) + 'B';
    if (abs >= 1e6) return '$' + (v / 1e6).toFixed(2) + 'M';
    if (abs >= 1e3) return '$' + (v / 1e3).toFixed(2) + 'K';
    if (abs < 0.01) return '$' + v.toPrecision(4);
    return '$' + v.toFixed(d);
  }
  if (opts.unit === 'pct') return (v * 100).toFixed(d) + '%';
  if (opts.unit === 'token') {
    if (abs >= 1e9) return (v / 1e9).toFixed(2) + 'B';
    if (abs >= 1e6) return (v / 1e6).toFixed(2) + 'M';
    if (abs >= 1e3) return (v / 1e3).toFixed(2) + 'K';
  }
  return v.toFixed(d);
}

// ---- derivations -----------------------------------------------------------

export function identityFacts(coin, network) {
  const r = coin.rec.id;
  const out = [];
  out.push(fact('name', 'Token', `${coin.body.name} (${String(coin.body.symbol || '').toUpperCase()})`, [r], { display: `${coin.body.name} (${String(coin.body.symbol || '').toUpperCase()})` }));
  const platforms = coin.body.platforms || {};
  // The chain is the one we asked about, not whichever platform happens to be
  // first in the response. The contract is that platform's address.
  const chain = network || Object.keys(platforms).find((k) => k) || null;
  const contract = (chain && platforms[chain]) || coin.body.contract_address
    || (coin.body.detail_platforms?.[chain]?.contract_address) || null;
  if (chain) out.push(fact('chain', 'Chain', chain, [r], { display: chain }));
  if (contract) out.push(fact('contract', 'Contract', contract, [r], { display: contract }));
  const cats = coin.body.categories || [];
  if (cats.length) out.push(fact('categories', 'Categories', cats, [r], { display: cats.filter(Boolean).slice(0, 4).join(', ') }));
  return out;
}

export function marketFacts(coin) {
  const r = coin.rec.id;
  const md = coin.body.market_data || {};
  const out = [];
  const price = num(md.current_price?.usd);
  if (price !== null) out.push(fact('price', 'Price', price, [r], { unit: 'usd' }));
  const mcap = num(md.market_cap?.usd);
  if (mcap !== null) out.push(fact('mcap', 'Market cap', mcap, [r], { unit: 'usd' }));
  const fdv = num(md.fully_diluted_valuation?.usd);
  if (fdv !== null) out.push(fact('fdv', 'Fully diluted valuation', fdv, [r], { unit: 'usd' }));
  const vol = num(md.total_volume?.usd);
  if (vol !== null) out.push(fact('volume24h', '24h volume', vol, [r], { unit: 'usd' }));
  if (vol !== null && mcap) out.push(fact('turnover', '24h volume / market cap', vol / mcap, [r], {
    unit: 'pct', digits: 2, formula: 'total_volume.usd / market_cap.usd',
  }));
  const ch = (k) => num(md[`price_change_percentage_${k}`]);
  for (const w of ['24h', '7d', '30d']) {
    const v = ch(w);
    if (v !== null) out.push(fact(`chg_${w}`, `${w} change`, v / 100, [r], { unit: 'pct', formula: `price_change_percentage_${w}` }));
  }
  const ath = num(md.ath?.usd);
  if (ath !== null) out.push(fact('ath', 'All-time high', ath, [r], { unit: 'usd' }));
  if (ath && price) out.push(fact('from_ath', 'Drawdown from ATH', price / ath - 1, [r], { unit: 'pct', formula: 'current_price.usd / ath.usd - 1' }));
  const circ = num(md.circulating_supply);
  const total = num(md.total_supply);
  if (circ !== null) out.push(fact('circ', 'Circulating supply', circ, [r], { unit: 'token' }));
  if (total !== null) out.push(fact('total_supply', 'Total supply', total, [r], { unit: 'token' }));
  if (circ !== null && total) out.push(fact('float', 'Float (circulating / total)', circ / total, [r], { unit: 'pct', formula: 'circulating_supply / total_supply' }));
  return out;
}

export function chartFacts(chart) {
  const r = chart.rec.id;
  const prices = (chart.body.prices || []).filter((p) => p && p.length === 2 && Number.isFinite(p[1]));
  const vols = (chart.body.total_volumes || []).filter((p) => p && p.length === 2 && Number.isFinite(p[1]));
  const out = [];
  if (prices.length < 2) return out;
  const first = prices[0][1], last = prices[prices.length - 1][1];
  out.push(fact('chart_points', 'Price observations used', prices.length, [r], { display: String(prices.length), formula: 'length(prices)' }));
  out.push(fact('chart_first', 'First close in window', first, [r], { unit: 'usd', formula: 'prices[0][1]' }));
  out.push(fact('chart_last', 'Last close in window', last, [r], { unit: 'usd', formula: 'prices[n-1][1]' }));
  out.push(fact('chart_ret', 'Return over window', last / first - 1, [r], { unit: 'pct', formula: 'prices[n-1][1] / prices[0][1] - 1' }));
  // realised daily volatility from log returns
  const rets = [];
  for (let i = 1; i < prices.length; i++) {
    if (prices[i - 1][1] > 0 && prices[i][1] > 0) rets.push(Math.log(prices[i][1] / prices[i - 1][1]));
  }
  if (rets.length > 1) {
    const mean = rets.reduce((a, b) => a + b, 0) / rets.length;
    const varr = rets.reduce((a, b) => a + (b - mean) ** 2, 0) / (rets.length - 1);
    const sd = Math.sqrt(varr);
    out.push(fact('volatility', 'Daily volatility (log-return sd)', sd, [r], { unit: 'pct', digits: 2, formula: 'stdev(ln(P_t/P_t-1))' }));
    out.push(fact('ann_vol', 'Annualised volatility', sd * Math.sqrt(365), [r], { unit: 'pct', digits: 1, formula: 'stdev * sqrt(365)' }));
    const pos = rets.filter((x) => x > 0).length;
    out.push(fact('up_days', 'Up days', pos / rets.length, [r], { unit: 'pct', digits: 1, formula: 'count(r>0) / count(r)' }));
  }
  // max drawdown
  let peak = -Infinity, mdd = 0;
  for (const [, p] of prices) { if (p > peak) peak = p; if (peak > 0) mdd = Math.min(mdd, p / peak - 1); }
  out.push(fact('mdd', 'Max drawdown in window', mdd, [r], { unit: 'pct', digits: 2, formula: 'min(P_t / max(P_0..P_t) - 1)' }));
  // volume trend: last third vs first third
  if (vols.length >= 6) {
    const k = Math.floor(vols.length / 3);
    const head = vols.slice(0, k).reduce((a, b) => a + b[1], 0) / k;
    const tail = vols.slice(-k).reduce((a, b) => a + b[1], 0) / k;
    if (head > 0) out.push(fact('vol_trend', 'Volume trend (last third vs first third)', tail / head - 1, [r], { unit: 'pct', digits: 1, formula: 'mean(vol[-k:]) / mean(vol[:k]) - 1' }));
  }
  return out;
}

// Aggregates token accounts by owner. Sampling is stated explicitly in the
// output rather than hidden, because a 3,000-account sample of a token with
// 90,000 holders is evidence about the sample, not about the population.
export function holderFacts(pages, supplyRes) {
  const out = [];
  const list = (Array.isArray(pages) ? pages : [pages]).filter((p) => p?.body?.result?.token_accounts);
  if (!list.length) return out;
  const rows = list.flatMap((p) => p.body.result.token_accounts);
  if (!rows.length) return out;

  const byOwner = new Map();
  for (const r of rows) {
    const amt = Number(r.amount);
    if (!Number.isFinite(amt)) continue;
    byOwner.set(r.owner, (byOwner.get(r.owner) || 0) + amt);
  }
  const owners = [...byOwner.entries()].map(([owner, amt]) => ({ owner, amt })).sort((a, b) => b.amt - a.amt);
  const sampled = owners.reduce((a, o) => a + o.amt, 0);
  if (!sampled) return out;

  const lastRec = list[list.length - 1].rec;
  const cites = list.map((p) => p.rec.id);
  const supply = Number(supplyRes?.body?.result?.value?.uiAmount ?? NaN);
  const dec = Number(supplyRes?.body?.result?.value?.decimals ?? 0);

  out.push(fact('sampled_accounts', 'Token accounts read', rows.length, cites, { display: String(rows.length), formula: 'sum(len(getTokenAccounts.result.token_accounts))' }));
  out.push(fact('sampled_owners', 'Distinct owners in sample', owners.length, cites, { display: String(owners.length), formula: 'count(distinct owner)' }));
  if (Number.isFinite(supply) && supply > 0) {
    const sampledUi = sampled / 10 ** dec;
    const cover = sampledUi / supply;
    out.push(fact('sampled_cover', 'Share of supply covered by sample', cover, [...cites, supplyRes.rec.id], {
      unit: 'pct', display: cover < 0.001 ? '<0.1%' : (cover * 100).toFixed(1) + '%',
      formula: 'sum(amount)/10^decimals / getTokenSupply.uiAmount',
    }));
  }
  const top = (n) => owners.slice(0, n).reduce((a, o) => a + o.amt, 0);
  out.push(fact('top1_share', 'Largest owner share of sample', owners[0].amt / sampled, cites, { unit: 'pct', formula: 'owners[0].amt / sum(owners)' }));
  out.push(fact('top10_share', 'Top 10 owners share of sample', top(10) / sampled, cites, { unit: 'pct', formula: 'sum(owners[0:10]) / sum(owners)' }));
  out.push(fact('top10_owner', 'Largest owner', owners[0].owner, [lastRec.id], { display: owners[0].owner.slice(0, 8) + '…' + owners[0].owner.slice(-4) }));
  if (Number.isFinite(supply) && supply > 0) {
    const dec2 = dec;
    out.push(fact('top10_of_supply', 'Top 10 owners share of total supply', (top(10) / 10 ** dec2) / supply, [...cites, supplyRes.rec.id], {
      unit: 'pct', formula: 'sum(owners[0:10])/10^decimals / totalSupply',
    }));
  }
  // depth: how much of the sample you would have to sell through to move the book
  const half = sampled / 2;
  let cum = 0, n50 = 0;
  for (const o of owners) { cum += o.amt; n50++; if (cum >= half) break; }
  out.push(fact('owners_for_half', 'Owners holding half of sample', n50, cites, { display: String(n50), formula: 'count of top owners until cumulative >= 50%' }));
  return out;
}

export function authorityFacts(mintAcct) {
  const out = [];
  const info = mintAcct?.body?.result?.value?.data?.parsed?.info;
  if (!info) return out;
  const r = mintAcct.rec.id;
  const mintAuth = info.mintAuthority ?? null;
  const freezeAuth = info.freezeAuthority ?? null;
  out.push(fact('mint_authority', 'Mint authority', mintAuth || 'revoked', [r], { display: mintAuth ? mintAuth : 'revoked', formula: 'data.parsed.info.mintAuthority' }));
  out.push(fact('freeze_authority', 'Freeze authority', freezeAuth || 'revoked', [r], { display: freezeAuth ? freezeAuth : 'revoked', formula: 'data.parsed.info.freezeAuthority' }));
  if (info.supply !== undefined) out.push(fact('chain_supply', 'On-chain supply', Number(info.supply) / 10 ** (info.decimals ?? 0), [r], { unit: 'token', formula: 'supply / 10^decimals' }));
  if (info.decimals !== undefined) out.push(fact('decimals', 'Decimals', info.decimals, [r], { display: String(info.decimals) }));
  return out;
}

// ---- scoring ---------------------------------------------------------------

export function riskScore(facts) {
  // Deliberately simple and inspectable: each rule names the fact keys it reads,
  // so the score is auditable against the same provenance trail.
  const get = (k) => facts.find((f) => f.key === k);
  const rules = [];
  const add = (id, points, basis, citeKeys) => rules.push({ id, points, basis, citeKeys, cites: citeKeys.flatMap((k) => get(k)?.cites || []) });

  const fa = get('freeze_authority');
  if (fa && fa.value !== 'revoked') add('freeze_authority_live', 25, 'Freeze authority is still held by a wallet, so balances can be frozen.', ['freeze_authority']);
  const ma = get('mint_authority');
  if (ma && ma.value !== 'revoked') add('mint_authority_live', 25, 'Mint authority is still held by a wallet, so supply can be inflated.', ['mint_authority']);
  const t10 = get('top10_of_supply') || get('top10_share');
  if (t10 && t10.value > 0.5) add('holder_concentration', 20, 'Top 10 accounts hold more than half of supply.', [t10.key]);
  const flt = get('float');
  if (flt && flt.value < 0.2) add('thin_float', 10, 'Less than 20% of supply circulates.', ['float']);
  const turn = get('turnover');
  if (turn && turn.value < 0.005) add('illiquid', 10, '24h volume is under 0.5% of market cap.', ['turnover']);
  const vol = get('ann_vol');
  if (vol && vol.value > 2) add('high_volatility', 5, 'Annualised volatility above 200%.', ['ann_vol']);

  const total = rules.reduce((a, r) => a + r.points, 0);
  const band = total >= 60 ? 'high' : total >= 30 ? 'elevated' : 'low';
  return { total, band, rules };
}


// Comparables come from one /coins/markets call so every row shares a snapshot.
export function comparableRows(markets, subject7d) {
  const arr = Array.isArray(markets?.body) ? markets.body : [];
  const r = markets?.rec?.id;
  return arr.map((c) => {
    const chg24 = num(c.price_change_percentage_24h_in_currency ?? c.price_change_percentage_24h);
    const chg7 = num(c.price_change_percentage_7d_in_currency ?? c.price_change_percentage_7d);
    const a = chg24 === null ? null : chg24 / 100;
    const b = chg7 === null ? null : chg7 / 100;
    return {
      name: c.name, symbol: String(c.symbol || '').toUpperCase(),
      chg24: a, chg7: b,
      rel7: b !== null && subject7d !== null ? b - subject7d : null,
      recId: r,
    };
  });
}
