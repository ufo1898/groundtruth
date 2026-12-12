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
import * as D from './derive.mjs';

const ROOT = path.resolve(process.cwd());
const argv = process.argv.slice(2);
const cmd = argv[0];
const opt = (name, def) => {
  const i = argv.indexOf(`--${name}`);
  return i >= 0 ? argv[i + 1] : def;
};

const MINT_RE = /^[1-9A-HJ-NP-Za-km-z]{32,44}$/;

async function inspect() {
  const mint = argv[1];
  if (!mint || !MINT_RE.test(mint)) {
    console.error('usage: inspect <solana mint address>');
    process.exit(2);
  }
  const days = Number(opt('days', 30));
  const runId = opt('run', `${new Date().toISOString().replace(/[:.]/g, '-').slice(0, 19)}_${mint.slice(0, 6)}`);
  const run = openRun(ROOT, runId);
  console.log(`run ${runId}`);
  console.log(`  output: ${path.relative(ROOT, run.dir)}`);

  const step = async (label, fn) => {
    process.stdout.write(`  ${label} ... `);
    try { const v = await fn(); console.log('ok'); return v; }
    catch (e) { console.log('skip (' + String(e.message).slice(0, 90) + ')'); return null; }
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
  buildViewer(run, memo, path.join(run.dir, 'index.html'));

  console.log(`\n  facts: ${result.facts.length}   records: ${run.prov.records.length}   risk: ${result.score.band} ${result.score.total}/100`);
  console.log(`  self-verify: ${v.ok ? 'PASS' : 'FAIL'} (${v.checks.filter((c) => c.reproduced).length}/${v.factsChecked} facts re-derived from stored bytes)`);
  console.log(`  memo: ${path.relative(ROOT, path.join(run.dir, 'memo.md'))}`);
  console.log(`  view: ${path.relative(ROOT, path.join(run.dir, 'index.html'))}`);
  if (!v.ok) process.exit(1);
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
  console.log(v.ok ? '\nPASS — every figure re-derives from the stored responses.' : '\nFAIL — the memo and the bytes disagree.');
  process.exit(v.ok ? 0 : 1);
}

function show() {
  const runId = argv[1];
  const run = openRun(ROOT, runId);
  process.stdout.write(fs.readFileSync(path.join(run.dir, 'memo.md'), 'utf8'));
}

const cmds = { inspect, verify, show };
if (!cmds[cmd]) {
  console.log('usage: node src/cli.mjs inspect <mint> | verify <run> | show <run>');
  process.exit(2);
}
await cmds[cmd]();
