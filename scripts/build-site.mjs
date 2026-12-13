// 把 data/ 里的 run 组装成一个可以直接挂 GitHub Pages 的静态站点。
//
//   node scripts/build-site.mjs [outDir=site]
//
// 产物：
//   site/index.html          落地页（项目说明 + 入口）
//   site/batch.html          data/index.html 的副本（跨币对照表）
//   site/runs/<run>/index.html 每个 run 的自包含 viewer
import { readFile, writeFile, mkdir, cp, readdir, rm } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { join, resolve } from 'node:path';

const ROOT = resolve(import.meta.dirname, '..');
const DATA = join(ROOT, 'data');
const OUT = resolve(ROOT, process.argv[2] || 'site');

const runs = (await readdir(DATA, { withFileTypes: true }))
  .filter((d) => d.isDirectory())
  .map((d) => d.name)
  .sort();

await rm(OUT, { recursive: true, force: true });
await mkdir(join(OUT, 'runs'), { recursive: true });

for (const r of runs) {
  const src = join(DATA, r, 'index.html');
  if (!existsSync(src)) continue;
  await mkdir(join(OUT, 'runs', r), { recursive: true });
  await cp(src, join(OUT, 'runs', r, 'index.html'));
}

// batch 页：把相对链接改到 runs/ 下
let batch = await readFile(join(DATA, 'index.html'), 'utf8');
batch = batch.replace(/href="(?!https?:)([^"]+?)\/index\.html"/g, 'href="runs/$1/index.html"');
batch = batch.replace('<title>groundtruth — batch</title>', '<title>groundtruth — batch view</title>');
await writeFile(join(OUT, 'batch.html'), batch);

const rows = [];
for (const r of runs) {
  const facts = join(DATA, r, 'facts.json');
  let name = r, facts_n = '—', risk = '';
  if (existsSync(facts)) {
    try {
      const f = JSON.parse(await readFile(facts, 'utf8'));
      const list = f.facts || f;
      const get = (k) => (list.find?.((x) => x.key === k) || {}).value ?? null;
      name = get('name') || r;
      facts_n = Array.isArray(list) ? list.length : '—';
      const sc = f.score || {};
      risk = sc.band ? `${sc.band} ${sc.total}/100` : '';
    } catch {}
  }
  rows.push({ run: r, name, facts: facts_n, risk });
}

const rowHtml = rows
  .map(
    (r) => `      <tr>
        <td><a href="runs/${r.run}/index.html">${r.name}</a></td>
        <td class="mono">${r.run}</td>
        <td>${r.facts}</td>
        <td>${r.risk || '—'}</td>
      </tr>`
  )
  .join('\n');

const page = `<!doctype html>
<html lang="en"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>groundtruth — token due diligence where every number traces to bytes</title>
<style>
:root{--bg:#0d1117;--fg:#e6edf3;--dim:#8b949e;--line:#21262d;--accent:#58a6ff;--green:#3fb950}
*{box-sizing:border-box}
body{margin:0;background:var(--bg);color:var(--fg);font:15px/1.65 ui-sans-serif,-apple-system,"Segoe UI",Roboto,sans-serif;padding:48px 24px 96px}
.wrap{max-width:860px;margin:0 auto}
h1{font-size:34px;line-height:1.2;margin:0 0 10px;letter-spacing:-.02em}
h2{font-size:19px;margin:38px 0 10px}
p{color:var(--fg)}
.lede{color:var(--dim);font-size:17px;margin:0 0 30px;max-width:70ch}
a{color:var(--accent);text-decoration:none}
a:hover{text-decoration:underline}
code{background:#161b22;border:1px solid var(--line);border-radius:5px;padding:1px 6px;font-size:13px}
pre{background:#161b22;border:1px solid var(--line);border-radius:8px;padding:14px 16px;overflow:auto;font-size:13px}
table{width:100%;border-collapse:collapse;font-size:14px}
th,td{text-align:left;padding:9px 10px;border-bottom:1px solid var(--line)}
th{color:var(--dim);font-weight:500;font-size:12px;text-transform:uppercase;letter-spacing:.06em}
.mono{font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:12.5px;color:var(--dim)}
.cta{display:inline-block;background:var(--accent);color:#04131f;font-weight:600;padding:11px 20px;border-radius:8px;margin:6px 12px 6px 0}
.cta.ghost{background:transparent;color:var(--accent);border:1px solid #30363d}
.note{border-left:2px solid var(--line);padding-left:14px;color:var(--dim);font-size:14px}
.ok{color:var(--green)}
</style></head>
<body><div class="wrap">
<h1>groundtruth</h1>
<p class="lede">Token due diligence for Solana where every number in the memo traces back to the exact bytes that produced it — and you can replay the derivation to check.</p>

<a class="cta" href="batch.html">Open the batch view</a>
<a class="cta ghost" href="https://github.com/ufo1898/groundtruth">Source on GitHub</a>

<h2>What you are looking at</h2>
<p>Each run is a self-contained folder: the raw API responses, a fact table derived from them, a rendered memo, and a verify report. Click any number in the memo and it names the record it came from; click the record and you see the response body that was actually received.</p>
<p class="note">Nothing here is a forecast. There is no price target and no opinion about the future. Missing data stays missing — it is shown as a gap, never interpolated.</p>

<h2>Runs</h2>
<table>
  <thead><tr><th>Token</th><th>Run</th><th>Facts</th><th>Risk band</th></tr></thead>
  <tbody>
${rowHtml}
  </tbody>
</table>

<h2>How the provenance works</h2>
<p>Every call goes through a recorder that writes the response to <code>raw/&lt;source&gt;-&lt;nnn&gt;.json</code> and hashes it. The derivation stage reads only those files, so the same bytes always produce the same facts. <code>verify</code> replays the whole derivation offline and compares, then re-hashes each record:</p>
<pre>node src/cli.mjs inspect &lt;mint&gt; --days 30
node src/cli.mjs batch mints.txt --days 30
node src/cli.mjs verify &lt;run-id&gt;      # replay from stored bytes, no network</pre>
<p>Both runs published here were built by that pipeline and both report <span class="ok">PASS</span> on replay.</p>

<h2>Holder concentration</h2>
<p>Token accounts are read through DAS and aggregated by owner, because one wallet spread across twenty addresses is one holder, not twenty. The sample size, the distinct owner count and the covered share of supply are all stated in the memo — a 3,000-account sample of a 90,000-holder token is evidence about the sample, not the population.</p>

<p class="note" style="margin-top:36px">Built for the Superteam × Coingecko Long Tail hackathon.</p>
</div></body></html>`;

await writeFile(join(OUT, 'index.html'), page);
await writeFile(join(OUT, '.nojekyll'), '');
console.log(`site built: ${runs.length} runs -> ${OUT}`);
console.log(`  index.html, batch.html, runs/${runs.join(', runs/')}`);
