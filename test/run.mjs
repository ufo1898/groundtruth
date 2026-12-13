// 离线测试：不联网，不花 Helius/Coingecko 配额。
//
//   node test/run.mjs        （或 npm test）
//
// 覆盖三件事：
//   1. 两个已存的 run 都能从原始字节重放推导，且逐条一致 —— verify 的契约
//   2. 改动任何一个原始响应的字节，重放必须失败 —— 否则 verify 只是装饰
//   3. 持仓图是纯函数：同一份输入永远得到同一段 SVG，且引注 id 出现在里面
import { execFileSync } from 'node:child_process';
import { readFile, writeFile, cp, rm, readdir } from 'node:fs/promises';
import { join, resolve } from 'node:path';
import { ownerSeries, holderSvg } from '../src/chart.mjs';

const ROOT = resolve(import.meta.dirname, '..');
let pass = 0, fail = 0;
const ok = (name, cond, extra = '') => {
  if (cond) { pass++; console.log(`  ok    ${name}`); }
  else { fail++; console.log(`  FAIL  ${name}${extra ? ' — ' + extra : ''}`); }
};
const cli = (...args) => {
  try { return { code: 0, out: execFileSync('node', [join(ROOT, 'src/cli.mjs'), ...args], { encoding: 'utf8', cwd: ROOT }) }; }
  catch (e) { return { code: e.status ?? 1, out: (e.stdout || '') + (e.stderr || '') }; }
};

const runs = (await readdir(join(ROOT, 'data'), { withFileTypes: true })).filter((d) => d.isDirectory()).map((d) => d.name).sort();

console.log('\n1. replay from stored bytes');
ok('at least two runs are stored', runs.length >= 2, `found ${runs.length}`);
for (const r of runs) {
  const res = cli('verify', r);
  const last = res.out.trim().split('\n').slice(-1)[0];
  ok(`${r} verifies`, res.code === 0 && /PASS/.test(res.out), last);
}

console.log('\n2. one mutated byte must fail the replay');
if (runs.length) {
  const victim = runs[0];
  const dir = join(ROOT, 'data', victim);
  const tmpName = `__tamper_${Date.now()}`;
  const tmpDir = join(ROOT, 'data', tmpName);
  await cp(dir, tmpDir, { recursive: true });
  const prov = JSON.parse(await readFile(join(tmpDir, 'provenance.json'), 'utf8'));
  const rec = prov.records[0];
  const rawPath = join(tmpDir, rec.bodyPath);
  const body = JSON.parse(await readFile(rawPath, 'utf8'));
  let mutated = false;
  const bump = (o) => {
    if (o === null || typeof o !== 'object') return false;
    for (const k of Object.keys(o)) {
      if (typeof o[k] === 'number' && Number.isFinite(o[k]) && o[k] !== 0) { o[k] = o[k] + 1; return true; }
      if (typeof o[k] === 'object' && bump(o[k])) return true;
    }
    return false;
  };
  mutated = bump(body);
  ok('found a number to mutate', mutated);
  if (mutated) {
    await writeFile(rawPath, JSON.stringify(body));
    const res = cli('verify', tmpName);
    ok('tampered run is rejected', res.code !== 0 || /FAIL|mismatch|does not match/i.test(res.out), res.out.trim().split('\n').slice(-1)[0]);
  }
  await rm(tmpDir, { recursive: true, force: true });
  ok('scratch run cleaned up', !(await readdir(join(ROOT, 'data'))).includes(tmpName));
}

console.log('\n3. holder chart is a pure function');
const pages = [{ rec: { id: 'helius-004' }, body: { result: { token_accounts: [
  { owner: 'A', amount: '400' }, { owner: 'A', amount: '50' }, { owner: 'B', amount: '200' }, { owner: 'C', amount: '100' },
] } } }];
const supplyRes = { rec: { id: 'helius-007' }, body: { result: { value: { decimals: 0, uiAmount: 1000 } } } };

const s1 = ownerSeries(pages, supplyRes);
ok('series built', !!s1, 'ownerSeries returned null');
ok('owners aggregated by owner, not account', s1?.owners.length === 3, `got ${s1?.owners.length}`);
ok('same owner summed across accounts', s1?.owners[0].amt === 450, `got ${s1?.owners[0].amt}`);
ok('sample total correct', s1?.sampled === 750, `got ${s1?.sampled}`);
ok('cite ids carried through', JSON.stringify(s1?.cites) === '["helius-004"]', JSON.stringify(s1?.cites));

const svg1 = holderSvg(s1);
const svg2 = holderSvg(s1);
ok('same input, byte-identical svg', svg1 === svg2);
ok('svg well formed', svg1.startsWith('<svg') && svg1.trimEnd().endsWith('</svg>'));
ok('caption names the record', /helius-004/.test(svg1));
ok('one bar per owner', (svg1.match(/<rect /g) || []).length >= 3);
ok('no NaN in coordinates', !/NaN/.test(svg1));
ok('null series renders empty string', holderSvg(null) === '');

console.log(`\n${pass} passed, ${fail} failed\n`);
process.exit(fail ? 1 : 0);
