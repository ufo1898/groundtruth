// Renders the memo. Every number is followed by [n] markers that resolve to a
// provenance record: endpoint, parameters, fetch time and a sha256 of the bytes.
import { fmt } from './derive.mjs';

const cite = (f) => f.cites.map((c) => `[${c}]`).join('');
const show = (f) => `${f.display}${cite(f)}`;

function section(title, body) {
  return `## ${title}\n\n${body.trim()}\n`;
}

export function renderMemo(ctx) {
  const { subject, run, facts, score, comparables } = ctx;
  const byKey = Object.fromEntries(facts.map((f) => [f.key, f]));
  const g = (k) => byKey[k];
  const line = (label, key) => (g(key) ? `- **${label}:** ${show(g(key))}` : null);

  const head = [
    `# ${g('name') ? g('name').value : subject.mint}`,
    '',
    `Run \`${run.prov.runId}\` · ${run.prov.records.length} sourced responses · written ${new Date().toISOString()}`,
    '',
    `Every figure below carries a bracketed id. Id \`[n]\` resolves in \`provenance.json\` to one HTTP call: its URL, its parameters, the moment it was made, the response status and a sha256 of the exact bytes used. Nothing in this memo was written from memory.`,
    '',
    `**Risk read: ${score.band.toUpperCase()} (${score.total}/100)** ${score.rules.map((r) => `[${r.id}]`).join('')}`,
    '',
  ].filter((x) => x !== null).join('\n');

  const identity = [
    line('Token', 'name'),
    line('Chain', 'chain'),
    line('Contract', 'contract'),
    line('Categories', 'categories'),
    line('Decimals', 'decimals'),
  ].filter(Boolean).join('\n');

  const market = [
    line('Price', 'price'),
    line('Market cap', 'mcap'),
    line('Fully diluted valuation', 'fdv'),
    line('24h volume', 'volume24h'),
    line('Turnover (volume / market cap)', 'turnover'),
    line('24h change', 'chg_24h'),
    line('7d change', 'chg_7d'),
    line('30d change', 'chg_30d'),
    line('All-time high', 'ath'),
    line('Drawdown from ATH', 'from_ath'),
    line('Circulating supply', 'circ'),
    line('Total supply', 'total_supply'),
    line('Float', 'float'),
  ].filter(Boolean).join('\n');

  const onchainNote = g('sampled_accounts')
    ? `_Holder figures come from ${g('sampled_accounts').display} token accounts returned by DAS \`getTokenAccounts\`, aggregated by owner. That endpoint returns accounts in address order, not balance order, so the shares below describe the sample; \`top 10 share of total supply\` is the figure to read for concentration, and \`share of supply covered by sample\` tells you how much of the ledger the sample actually saw._`
    : '';
  const onchain = [
    line('On-chain supply', 'chain_supply'),
    line('Mint authority', 'mint_authority'),
    line('Freeze authority', 'freeze_authority'),
    line('Largest accounts sampled', 'top_holders_tracked'),
    line('Largest account share', 'top1_share'),
    line('Top 10 share of sampled balances', 'top10_share'),
    line('Top 10 share of total supply', 'top10_of_supply'),
  ].filter(Boolean).join('\n');

  const behaviour = [
    line('Observations in window', 'chart_points'),
    line('First close in window', 'chart_first'),
    line('Last close in window', 'chart_last'),
    line('Return over window', 'chart_ret'),
    line('Daily volatility', 'volatility'),
    line('Annualised volatility', 'ann_vol'),
    line('Up days', 'up_days'),
    line('Max drawdown', 'mdd'),
    line('Volume trend (last third vs first third)', 'vol_trend'),
  ].filter(Boolean).join('\n');

  const rules = score.rules.length
    ? score.rules.map((r) => `- **+${r.points}** \`${r.id}\` — ${r.basis} ${r.citeKeys.map((k) => (g(k) ? show(g(k)) : '')).join(' ')}`).join('\n')
    : '- No rule fired. That is not a clean bill of health: it means the data this run collected did not trigger one.';

  const comp = comparables && comparables.length
    ? [
        '| coin | 24h | 7d | vs subject 7d |',
        '|---|---|---|---|',
        ...comparables.map((c) =>
          `| ${c.name} (${c.symbol}) | ${c.chg24 == null ? 'n/a' : (c.chg24 * 100).toFixed(2) + '%'} | ${c.chg7 == null ? 'n/a' : (c.chg7 * 100).toFixed(2) + '%'} | ${c.rel7 == null ? 'n/a' : (c.rel7 * 100).toFixed(2) + 'pp'} [${c.recId}] |`),
      ].join('\n')
    : '_No comparables in this run._';

  const formulaBlock = facts
    .filter((f) => f.formula)
    .map((f) => `| \`${f.key}\` | ${f.formula} | ${f.display} | ${f.cites.join(', ')} |`)
    .join('\n');

  return [
    head,
    section('Identity', identity),
    section('Market', market),
    section('On chain', onchain + '\n\n' + onchainNote),
    section('Price behaviour', behaviour),
    section('Why the risk score is what it is', rules),
    section('Comparable movers', comp),
    section('How each derived figure was computed', ['| fact | formula | value | record |', '|---|---|---|---|', formulaBlock].join('\n')),
    section('What this memo does not say', [
      'It does not forecast. Nothing here is a price target.',
      'It does not audit the contract source; it reads the mint account and the market data the API returns.',
      'Where a figure is missing, the endpoint did not return it for this token. The memo reports the gap rather than filling it.',
    ].join('\n')),
  ].join('\n');
}

export { fmt };
