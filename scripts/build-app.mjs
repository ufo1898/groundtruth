// 把 data/ 下所有 run 压成手机端用的一个 JSON。
//
//   node scripts/build-app.mjs        -> app/data.json
//
// 只带手机需要的：每个币的事实、风险读数、以及每条事实引用的记录元数据
// （URL / 抓取时刻 / sha256 / 字节数）。原始响应体不带，手机端体积才是可接受的
// 几十 KB 而不是几十 MB —— 要逐字节核对仍然回到仓库跑 verify。
import { readdir, readFile, writeFile, mkdir } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { join, resolve } from 'node:path';

const ROOT = resolve(import.meta.dirname, '..');
const DATA = join(ROOT, 'data');
const OUT = join(ROOT, 'app');
await mkdir(OUT, { recursive: true });

const runs = (await readdir(DATA, { withFileTypes: true })).filter((d) => d.isDirectory()).map((d) => d.name).sort();

const keep = [
  'name', 'chain', 'contract', 'categories', 'price', 'mcap', 'fdv', 'volume24h', 'turnover',
  'chg_24h', 'chg_7d', 'chg_30d', 'ath', 'from_ath', 'circ', 'total_supply', 'float',
  'chart_points', 'chart_ret', 'volatility', 'ann_vol', 'mdd',
  'mint_authority', 'freeze_authority', 'decimals',
  'sampled_accounts', 'sampled_owners', 'sampled_cover', 'top1_share', 'top10_share', 'top10_owner', 'owners_for_half',
];

const tokens = [];
const recordMeta = {};

for (const run of runs) {
  const dir = join(DATA, run);
  const factsPath = join(dir, 'facts.json');
  const provPath = join(dir, 'provenance.json');
  if (!existsSync(factsPath) || !existsSync(provPath)) continue;

  const { facts, score } = JSON.parse(await readFile(factsPath, 'utf8'));
  const prov = JSON.parse(await readFile(provPath, 'utf8'));

  const ownRecords = {};
  for (const r of prov.records) {
    ownRecords[r.id] = {
      url: r.url.replace(/api_key=[^&]+/, 'api_key=***'),
      at: r.fetchedAt,
      sha: r.bodySha256.slice(0, 16),
      bytes: r.bytes,
      note: r.note || null,
    };
    if (!recordMeta[r.id]) {
      recordMeta[r.id] = {
        url: r.url.replace(/api_key=[^&]+/, 'api_key=***'),
        at: r.fetchedAt,
        sha: r.bodySha256.slice(0, 16),
        bytes: r.bytes,
        note: r.note || null,
      };
    }
  }

  const byKey = Object.fromEntries(facts.map((f) => [f.key, f]));
  const val = (k) => (byKey[k] ? byKey[k].display ?? byKey[k].value : null);
  if (!val('name')) continue;

  tokens.push({
    run,
    records: ownRecords,
    symbol: (String(val('name')).match(/\(([^)]+)\)/) || [, String(val('name'))])[1],
    name: String(val('name')).replace(/\s*\([^)]*\)\s*/, ''),
    mint: byKey.contract?.value || '',
    price: val('price'),
    mcap: val('mcap'),
    vol: val('volume24h'),
    chg24h: byKey.chg_24h?.value ?? null,
    chg30d: byKey.chg_30d?.value ?? null,
    fromAth: byKey.from_ath?.value ?? null,
    mdd: byKey.mdd?.value ?? null,
    mintAuth: byKey.mint_authority?.value ?? null,
    freezeAuth: byKey.freeze_authority?.value ?? null,
    decimals: byKey.decimals?.value ?? null,
    sampledAccounts: byKey.sampled_accounts?.value ?? null,
    sampledOwners: byKey.sampled_owners?.value ?? null,
    sampledCover: val('sampled_cover'),
    top1: byKey.top1_share?.value ?? null,
    top10: byKey.top10_share?.value ?? null,
    ownersForHalf: byKey.owners_for_half?.value ?? null,
    categories: byKey.categories?.value ?? [],
    risk: { total: score?.total ?? 0, band: score?.band ?? 'low', rules: (score?.rules || []).map((r) => ({ id: r.id, points: r.points, basis: r.basis })) },
    facts: keep.filter((k) => byKey[k]).map((k) => ({
      key: k,
      label: byKey[k].label,
      value: byKey[k].display ?? byKey[k].value,
      raw: byKey[k].value,
      unit: byKey[k].unit || null,
      cites: byKey[k].cites || [],
      formula: byKey[k].formula || null,
    })),
  });
}

// 同一个币可能被抓过多次（batch 重跑），只留最新那次 run。
const byMint = new Map();
for (const t of tokens) {
  const key = t.mint || t.symbol;
  const prev = byMint.get(key);
  if (!prev || prev.run < t.run) byMint.set(key, t);
}
const deduped = [...byMint.values()];
deduped.sort((a, b) => (b.risk?.total || 0) - (a.risk?.total || 0) || String(a.symbol).localeCompare(String(b.symbol)));

const out = {
  generatedAt: new Date().toISOString(),
  count: deduped.length,
  factCount: deduped.reduce((a, t) => a + t.facts.length, 0),
  recordCount: Object.keys(recordMeta).length,
  tokens: deduped,
};

await writeFile(join(OUT, 'data.json'), JSON.stringify(out));
console.log(`app/data.json — ${out.count} tokens, ${out.factCount} facts, ${out.recordCount} records, ${(JSON.stringify(out).length / 1024).toFixed(0)} KB`);
