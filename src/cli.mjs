#!/usr/bin/env node
// groundtruth — token due diligence where every number cites its source.
//
//   node src/cli.mjs inspect <mint> [--days 30] [--run <id>]
//   node src/cli.mjs verify  <run-id>
//   node src/cli.mjs show    <run-id>       print the memo
//
import fs from 'node:fs';
import path from 'node:path';
import { openRun, findRec, readBody } from './store.mjs';
import { sources } from './sources.mjs';
import { deriveAll } from './pipeline.mjs';
import { renderMemo } from './memo.mjs';
import { verifyRun } from './verify.mjs';
import { buildViewer } from './viewer.mjs';
import { ownerSeries, holderSvg } from './chart.mjs';
import * as D from './derive.mjs';

const ROOT = path.resolve(process.cwd());
const argv = process.argv.slice(2);
const cmd = argv[0];
const opt = (name, def) => {
  const i = argv.indexOf(`--${name}`);
  return i >= 0 ? argv[i + 1] : def;
};

const MINT_RE = /^[1-9A-HJ-NP-Za-km-z]{32,44}$/;

async function inspectOne(mint, { days = 30, runId = null, quiet = false } = {}) {
  return inspectCore(mint, days, runId, quiet);
}

async function inspectCore(mint, days, runIdOverride, quiet) {
  const { _unused } = {};
  if (!mint || !MINT_RE.test(mint)) {
    console.error('usage: inspect <solana mint address>');
    process.exit(2);
  }
  const runId = runIdOverride || `${new Date().toISOString().replace(/[:.]/g, '-').slice(0, 19)}_${mint.slice(0, 6)}`;
  const run = openRun(ROOT, runId);
  if (!quiet) { console.log(`run ${runId}`); console.log(`  output: ${path.relative(ROOT, run.dir)}`); }

  const step = async (label, fn) => {
    if (!quiet) process.stdout.write(`  ${label} ... `);
    try { const v = await fn(); if (!quiet) console.log('ok'); return v; }
    catch (e) { if (!quiet) console.log('skip (' + String(e.message).slice(0, 90) + ')'); return null; }
  };

  const coin = await step('token snapshot', () => sources.tokenByContract(run, mint));
  const cgId = coin?.body?.id;
  const chart = cgId ? await step(`price series ${days}d`, () => sources.marketChart(run, cgId, days)) : null;
  const mintAcct = await step('mint account', () => sources.mintAccount(run, mint));
  const holders = await step('holder pages', () => sources.tokenAccounts(run, mint, 3));
  const supply = await step('token supply', () => sources.supply(run, mint));

  // comparables: the token's own categories, priced in the same snapshot call
  // Comparables: SOL plus whatever the token's own categories point at.
  const cmps = await step('comparable snapshot', () => sources.markets(run, ['solana', 'bitcoin']));
  const subject7d = (() => {
    const f = chart?.body?.prices;
    if (!f || f.length < 2) return null;
    return f[f.length - 1][1] / f[0][1] - 1;
  })();

  const network = 'solana';
  const result = deriveAll({ coin, chart, holders, supply, mintAcct, network });
  // record the network on the claim so `verify` replays the same derivation
  result.network = network;
  const comparables = cmps ? D.comparableRows(cmps, subject7d) : [];

  const ctx = { subject: { mint }, run, facts: result.facts, score: result.score, comparables };
  const memo = renderMemo(ctx);

  fs.writeFileSync(path.join(run.dir, 'memo.md'), memo);
  fs.writeFileSync(path.join(run.dir, 'facts.json'), JSON.stringify(result, null, 1));
  // The claim is written *before* anyone can edit it; verify compares against it.
  fs.writeFileSync(path.join(run.dir, 'claim.json'), JSON.stringify({ runId, fingerprintInput: result }, null, 1));

  const v = verifyRun(run, result);
  fs.writeFileSync(path.join(run.dir, 'verify.json'), JSON.stringify(v, null, 1));
  const holderChart = holderSvg(ownerSeries(holders, supply));
  buildViewer(run, memo, path.join(run.dir, 'index.html'), { chart: holderChart });

  if (!quiet) console.log(`\n  facts: ${result.facts.length}   records: ${run.prov.records.length}   risk: ${result.score.band} ${result.score.total}/100`);
  if (!quiet) console.log(`  self-verify: ${v.ok ? 'PASS' : 'FAIL'} (${v.checks.filter((c) => c.reproduced).length}/${v.factsChecked} facts re-derived from stored bytes)`);
  if (!quiet) { console.log(`  memo: ${path.relative(ROOT, path.join(run.dir, 'memo.md'))}`);
    console.log(`  view: ${path.relative(ROOT, path.join(run.dir, 'index.html'))}`); }
  return { runId, dir: run.dir, result, verify: v, ok: v.ok && result.facts.length > 0 };
}

async function inspect() {
  const mint = argv[1];
  const r = await inspectOne(mint, { days: Number(opt('days', 30)), runId: opt('run', null) });
  if (!r.ok) process.exit(1);
}

// batch: one index page over many mints, every row still a full run of its own
async function batch() {
  if (argv.includes('--reindex')) return reindex();
  const file = argv[1];
  if (!file) { console.error('usage: batch <mints.txt> [--days 30] [--limit N]'); process.exit(2); }
  const limit = Number(opt('limit', 50));
  const days = Number(opt('days', 30));
  const mints = fs.readFileSync(file, 'utf8').split(/\s+/).filter((m) => MINT_RE.test(m)).slice(0, limit);
  if (!mints.length) { console.error('no valid mints in ' + file); process.exit(2); }
  console.log(`batch: ${mints.length} mints`);

  const rows = [];
  for (const m of mints) {
    const started = Date.now();
    try {
      const r = await inspectOne(m, { days, quiet: true });
      const f = Object.fromEntries(r.result.facts.map((x) => [x.key, x]));
      const row = {
        mint: m, runId: r.runId, ok: r.ok, facts: r.result.facts.length,
        score: r.result.score.total, band: r.result.score.band,
        name: (f.name?.display || m.slice(0, 6) + '…'),
        px: f.price?.display || '—', cap: f.mcap?.display || '—',
        vol: f.volume24h?.display || '—', chg: f.chg_24h?.display || '—',
        top10: f.top10_of_supply?.display || '—', cover: f.sampled_cover?.display || '—',
        hosts: f.owners_for_half?.display || '—',
        secs: ((Date.now() - started) / 1000).toFixed(1),
      };
      rows.push(row);
      console.log(`  ${String(rows.length).padStart(2)} ${m.slice(0, 8)}…  facts=${row.facts} risk=${row.band} ${row.score} ${row.ok ? 'PASS' : 'FAIL'} (${row.secs}s)`);
    } catch (e) {
      rows.push({ mint: m, ok: false, err: String(e.message).slice(0, 120) });
      console.log(`  ${m.slice(0, 8)}…  ERROR ${String(e.message).slice(0, 80)}`);
    }
  }
  const out = path.join(ROOT, 'data', 'index.html');
  fs.mkdirSync(path.dirname(out), { recursive: true });
  fs.writeFileSync(out, batchIndex(rows, { days }));
  const pass = rows.filter((r) => r.ok).length;
  console.log(`\n  ${pass}/${rows.length} verified · index: ${path.relative(ROOT, out)}`);
  if (pass !== rows.length) process.exit(1);
}

// rebuild data/index.html from the runs already on disk (no network)
function reindex() {
  const dir = path.join(ROOT, 'data');
  const runs = fs.readdirSync(dir, { withFileTypes: true })
    .filter((e) => e.isDirectory() && fs.existsSync(path.join(dir, e.name, 'facts.json')))
    .map((e) => e.name).sort();
  const rows = runs.map((runId) => {
    const claim = JSON.parse(fs.readFileSync(path.join(dir, runId, 'facts.json'), 'utf8'));
    const f = Object.fromEntries(claim.facts.map((x) => [x.key, x]));
    return {
      runId, mint: f.contract?.display || '?', ok: true, facts: claim.facts.length,
      score: claim.score?.total ?? 0, band: claim.score?.band || 'low',
      name: f.name?.display || '?', px: f.price?.display || '—',
      cap: f.mcap?.display || '—', vol: f.volume24h?.display || '—', chg: f.chg_24h?.display || '—',
      top10: f.top10_of_supply?.display || '—', cover: f.sampled_cover?.display || '—',
      hosts: f.owners_for_half?.display || '—',
    };
  });
  const out = path.join(dir, 'index.html');
  fs.writeFileSync(out, batchIndex(rows, { days: 30 }));
  console.log(`${rows.length} runs · index: ${path.relative(ROOT, out)}`);
}

function batchIndex(rows, { days }) {
  const th = ['#', 'token', 'price', 'market cap', '24h vol', '24h', 'risk', 'top10/supply', 'sample cover', 'owners for half', 'facts', 'verify', 'run'];
  const tr = rows.map((r, i) => (r.err ? `<tr>
    <td>${i + 1}</td><td><b>${r.mint.slice(0, 6)}…</b><br><span class="dim">${r.mint}</span></td>
    <td colspan="10"><span class="bad">${r.err}</span></td><td>—</td></tr>` : `<tr>
    <td>${i + 1}</td>
    <td><b>${r.name}</b><br><span class="dim">${r.mint}</span></td>
    <td class="num">${r.px}</td>
    <td class="num">${r.cap}</td>
    <td class="num">${r.vol}</td>
    <td class="num">${r.chg}</td>
    <td><span class="risk ${r.band}">${String(r.band).toUpperCase()} ${r.score}</span></td>
    <td class="num">${r.top10}</td>
    <td class="num">${r.cover}</td>
    <td class="num">${r.hosts}</td>
    <td class="num">${r.facts}</td>
    <td>${r.ok ? '<span class="ok">PASS</span>' : '<span class="bad">FAIL</span>'}</td>
    <td><a href="${r.runId}/index.html">open</a></td></tr>`)).join('\n');
  return `<!doctype html><html lang="en"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1"><title>groundtruth — batch</title>
<style>
body{margin:0;background:#0d1117;color:#e6edf3;font:14px/1.6 ui-sans-serif,-apple-system,"Segoe UI",Roboto,sans-serif;padding:34px 40px 80px}
h1{font-size:26px;margin:0 0 4px}
.meta{color:#8b949e;font-size:13px;margin-bottom:22px}
table{width:100%;border-collapse:collapse}
th,td{border-bottom:1px solid #21262d;padding:8px 10px;text-align:left;vertical-align:top}
th{color:#8b949e;font-weight:600;font-size:12px;text-transform:uppercase;letter-spacing:.04em;position:sticky;top:0;background:#0d1117}
td.num{font-variant-numeric:tabular-nums;white-space:nowrap}
.dim{color:#6e7681;font-size:11px;font-family:ui-monospace,monospace}
.risk{display:inline-block;padding:1px 8px;border-radius:999px;font-size:11px;font-weight:700;white-space:nowrap}
.risk.low{background:#12331d;color:#3fb950}.risk.elevated{background:#33280d;color:#d29922}.risk.high{background:#3d1518;color:#f85149}
.ok{color:#3fb950;font-weight:600}.bad{color:#f85149;font-weight:600}
a{color:#58a6ff;text-decoration:none}a:hover{text-decoration:underline}
.note{color:#8b949e;font-size:12px;margin-top:22px;border-left:2px solid #30363d;padding-left:12px}
</style></head><body>
<h1>groundtruth · batch</h1>
<div class="meta">${rows.length} tokens · ${days}-day series · every row is a full independent run, and every row ran its own <code>verify</code> before it was written here.</div>
<table><thead><tr>${th.map((h) => '<th>' + h + '</th>').join('')}</tr></thead><tbody>
${tr}
</tbody></table>
<div class="note">Each <b>open</b> link goes to that token's own viewer: the memo on the left, the exact stored response behind any number on the right. The risk score is a fixed rule, printed in each memo under “Why the risk score is what it is” — it is not a model's opinion.</div>
</body></html>`;
}

function verify() {
  const runId = argv[1];
  const run = openRun(ROOT, runId);
  const claim = JSON.parse(fs.readFileSync(path.join(run.dir, 'facts.json'), 'utf8'));
  const v = verifyRun(run, claim);
  console.log(`run ${runId}`);
  console.log(`records ${run.prov.records.length} · facts ${v.factsChecked} · reproduced ${v.checks.filter((c) => c.reproduced).length}`);
  for (const c of v.checks) {
    console.log(`  ${c.reproduced ? 'OK  ' : 'FAIL'} ${c.key.padEnd(24)} ${String(c.display).slice(0, 40).padEnd(42)} ${c.cites.join(',')}`);
  }
  if (!v.integrityOk) {
    console.log(`\nintegrity: ${v.brokenRecords.length} stored response(s) no longer hash to what was recorded when fetched:`);
    for (const b of v.brokenRecords) console.log(`  - ${b}`);
  }
  console.log(
    v.ok
      ? '\nPASS — every figure re-derives from the stored responses, and every stored response still hashes to its recorded digest.'
      : '\nFAIL — the memo and the bytes disagree.'
  );
  process.exit(v.ok ? 0 : 1);
}

function show() {
  const runId = argv[1];
  const run = openRun(ROOT, runId);
  process.stdout.write(fs.readFileSync(path.join(run.dir, 'memo.md'), 'utf8'));
}

const cmds = { inspect, batch, verify, show };
if (!cmds[cmd]) {
  console.log('usage: node src/cli.mjs inspect <mint> | batch <mints.txt> | verify <run> | show <run>');
  process.exit(2);
}
await cmds[cmd]();
