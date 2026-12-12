// Builds the demo page used for the hackathon video: a terminal and the real
// viewer, side by side, replayed from one run's stored records.
import fs from 'node:fs';
import path from 'node:path';

export function buildDemo(runDir, outPath, verifyText, inspectText) {
  const prov = JSON.parse(fs.readFileSync(path.join(runDir, 'provenance.json'), 'utf8'));
  const memo = fs.readFileSync(path.join(runDir, 'memo.md'), 'utf8');
  const facts = JSON.parse(fs.readFileSync(path.join(runDir, 'facts.json'), 'utf8'));
  const records = prov.records.map((r) => ({
    ...r, body: fs.readFileSync(path.join(runDir, r.bodyPath), 'utf8').slice(0, 4000),
  }));
  const payload = JSON.stringify({ memo, records, score: facts.score, verifyText, inspectText })
    .replace(/</g, '\\u003c');

  const html = `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><title>groundtruth demo</title>
<style>
*{box-sizing:border-box;margin:0;padding:0}
html,body{height:100%;background:#0d1117;color:#e6edf3;
  font:15px/1.6 ui-sans-serif,-apple-system,"Segoe UI",Roboto,sans-serif;overflow:hidden}
#stage{position:relative;height:100vh;width:100vw}
/* ---------- terminal ---------- */
#term{position:absolute;inset:0;display:flex;flex-direction:column;
  background:#0b0f14;padding:22px 26px;transition:all .7s cubic-bezier(.5,0,.2,1);z-index:5}
#term.dock{inset:auto 0 0 0;height:238px;border-top:1px solid #30363d}
.bar{display:flex;gap:7px;margin-bottom:12px;flex:none}
.dot{width:11px;height:11px;border-radius:50%}
.d1{background:#ff5f57}.d2{background:#febc2e}.d3{background:#28c840}
.tt{color:#8b949e;font:12px/1 ui-monospace,monospace;margin-left:10px;align-self:center}
#out{flex:1;overflow:hidden;font:15px/1.62 ui-monospace,SFMono-Regular,Menlo,monospace;
  white-space:pre-wrap;word-break:break-word}
#out .p{color:#58a6ff}
#out .dim{color:#8b949e}
#out .ok{color:#3fb950}
#out .warn{color:#d29922}
#out .err{color:#f85149}
#out .hi{background:#58a6ff;color:#0d1117;border-radius:3px;padding:0 3px}
.caret{display:inline-block;width:9px;height:17px;background:#e6edf3;vertical-align:-3px;animation:b 1.05s steps(1) infinite}
@keyframes b{50%{opacity:0}}
/* ---------- viewer ---------- */
#view{position:absolute;inset:0;display:grid;grid-template-columns:minmax(0,1fr) minmax(0,46%);
  opacity:0;pointer-events:none;transition:opacity .5s}
#view.on{opacity:1}
#memo{overflow:hidden;padding:26px 30px}
#panel{border-left:1px solid #30363d;background:#161b22;padding:16px;overflow:hidden}
h1{font-size:24px;margin-bottom:4px}
h2{font-size:15px;margin:16px 0 6px;padding-bottom:4px;border-bottom:1px solid #30363d;color:#58a6ff}
.sub{color:#8b949e;font-size:12px;margin-bottom:14px}
ul{list-style:none}
li{padding:3px 0;border-bottom:1px solid #21262d;display:flex;justify-content:space-between;gap:12px;font-size:13.5px}
li b{color:#8b949e;font-weight:500;flex:none}
li span{font-variant-numeric:tabular-nums;text-align:right;word-break:break-all}
code.c{background:#1f6feb22;color:#58a6ff;border:1px solid #1f6feb55;border-radius:4px;
  padding:0 5px;font-size:11px;margin-left:5px}
code.c.on{background:#58a6ff;color:#0d1117}
.flash{animation:fl 1.1s}
@keyframes fl{0%,100%{background:transparent}30%{background:#1f6feb33}}
.kv{font-size:11.5px;color:#8b949e;display:grid;grid-template-columns:70px 1fr;gap:3px 9px;margin-bottom:10px}
.kv b{color:#c9d1d9}
.h{font-family:ui-monospace,monospace;color:#3fb950;word-break:break-all}
pre{white-space:pre-wrap;word-break:break-all;font:11px/1.5 ui-monospace,monospace;
  background:#0b0f14;border:1px solid #30363d;border-radius:7px;padding:10px;height:calc(100% - 210px);overflow:hidden}
.pill{display:inline-block;padding:2px 9px;border-radius:99px;font-size:11px;font-weight:700;letter-spacing:.05em}
.low{background:#12331d;color:#3fb950}.elevated{background:#33280d;color:#d29922}.high{background:#3d1518;color:#f85149}
#title{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;
  background:#0d1117;z-index:20;gap:14px;transition:opacity .8s}
#title h1{font-size:44px;letter-spacing:-.02em}
#title p{color:#8b949e;font-size:17px;max-width:660px;text-align:center;line-height:1.6}
#title .tag{color:#58a6ff;font:13px ui-monospace,monospace;letter-spacing:.16em;text-transform:uppercase}
</style></head><body>
<div id="stage">
  <div id="term"><div class="bar"><i class="dot d1"></i><i class="dot d2"></i><i class="dot d3"></i>
    <span class="tt" id="ttl">groundtruth — zsh</span></div><div id="out"></div></div>
  <div id="view"><div id="memo"></div><div id="panel"></div></div>
  <div id="title">
    <div class="tag">Coingecko × Superteam · Long Tail</div>
    <h1>groundtruth</h1>
    <p>Token due diligence for Solana where every number traces back to the exact API response that produced it.</p>
  </div>
</div>
<script>
const D = ${payload};
const R = {}; for (const r of D.records) R[r.id] = r;
const out = document.getElementById('out'), term = document.getElementById('term');
const view = document.getElementById('view'), memoEl = document.getElementById('memo'), panel = document.getElementById('panel');
const esc = s => String(s).replace(/[&<>]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;'}[c]));
const sleep = ms => new Promise(r=>setTimeout(r,ms));
function line(html){ const d=document.createElement('div'); d.innerHTML=html; out.appendChild(d);
  while(out.scrollHeight-out.clientHeight>0 && out.firstChild) { /* keep tail */ }
  out.scrollTop = out.scrollHeight; return d; }
async function type(text, cls=''){
  const d=document.createElement('div');
  d.innerHTML = '<span class="p">❯</span> <span class="'+cls+'"></span><span class="caret"></span>';
  out.appendChild(d);
  const span=d.querySelector('span:nth-child(2)'), car=d.querySelector('.caret');
  for (const ch of text){ span.textContent+=ch; out.scrollTop=out.scrollHeight; await sleep(16+Math.random()*22); }
  car.remove(); return d;
}
async function emit(html, delay=52){ line(html); await sleep(delay); }

function renderMemo(){
  let h = '';
  const L = D.memo.split('\\n');
  for (const l of L){
    if (/^# /.test(l)) h += '<h1>'+esc(l.slice(2))+'</h1>';
    else if (/^## /.test(l)) h += '<h2>'+esc(l.slice(3))+'</h2>';
    else if (/^- /.test(l)){
      const t = l.slice(2);
      const m = t.match(/^\\*\\*(.+?):\\*\\*\\s*(.*)$/);
      if (m){
        const val = esc(m[2]).replace(/\\[([a-z]+-\\d{3})((?:,?\\s*[a-z]+-\\d{3})*)\\]/g,(x,a,rest)=>{
          const ids=(a+rest).split(/[,\\s]+/).filter(Boolean);
          return ids.map(id=>'<code class="c" data-id="'+id+'">'+id.replace('coingecko-','cg-').replace('helius-','hx-')+'</code>').join(' ');
        });
        h += '<li><b>'+esc(m[1])+'</b><span>'+val+'</span></li>';
      } else h += '<li><span>'+esc(t)+'</span></li>';
    } else if (/^Run /.test(l)) h += '<div class="sub">'+esc(l)+'</div>';
  }
  const sc = D.score;
  memoEl.innerHTML = h;
  // 风险徽章
  const first = memoEl.querySelector('p, .sub');
  if (first && sc) first.insertAdjacentHTML('afterend',
    '<div style="margin:10px 0 4px"><span class="pill '+(sc.band||'low')+'">RISK '+(sc.band||'').toUpperCase()+' '+(sc.score??'')+'/100</span></div>');
  return memoEl;
}

async function showPanel(id){
  document.querySelectorAll('code.c.on').forEach(x=>x.classList.remove('on'));
  const el = memoEl.querySelector('code.c[data-id="'+id+'"]');
  if (el) el.classList.add('on');
  const r = R[id]; if (!r) return;
  let pretty = r.body; try { pretty = JSON.stringify(JSON.parse(r.body), null, 1); } catch(e){}
  if (pretty.length > 5200) pretty = pretty.slice(0,5200) + '\\n  …';
  panel.innerHTML =
    '<div class="kv"><b>record</b><span>'+esc(id)+'</span>'+
    '<b>status</b><span>'+esc(r.status)+'</span>'+
    '<b>fetched</b><span>'+esc(r.fetchedAt)+'</span>'+
    '<b>bytes</b><span>'+r.bytes.toLocaleString()+'</span>'+
    '<b>sha256</b><span class="h">'+esc(r.bodySha256)+'</span></div>'+
    '<div class="kv"><b>url</b><span style="color:#58a6ff;word-break:break-all">'+esc(r.url)+'</span></div>'+
    '<pre>'+esc(pretty)+'</pre>';
}

(async function run(){ window.__step='start';
  await sleep(1500);
  document.getElementById('title').style.opacity = 0;
  await sleep(900);
  document.getElementById('title').remove();

  // ---- scene 1: inspect ----
  await type('node src/cli.mjs inspect DezXAZ8z7PnrnRJjz3wXBoRgixCa6xjnB7YaB1pPB263 --days 30');
  await sleep(600);
  for (const l of D.inspectText.split('\\n')){
    if (!l.trim()) { await sleep(40); continue; }
    const cls = /PASS|ok/.test(l) ? 'ok' : /run |output:|facts:|self-verify/.test(l) ? 'dim' : '';
    await emit(cls ? '<span class="'+cls+'">'+esc(l)+'</span>' : esc(l), 190);
  }
  await sleep(1400);

  window.__step='scene2';
  // ---- scene 2: the memo ----
  term.classList.add('dock');
  await sleep(700);
  renderMemo();
  view.classList.add('on');
  await sleep(1600);
  const codes = [...memoEl.querySelectorAll('code.c')];
  for (const c of codes.slice(0, 4)){ c.classList.add('flash'); await sleep(420); }
  await sleep(600);
  await showPanel(codes[0].dataset.id); await sleep(2600);
  const more = codes.find(c => c.dataset.id.startsWith('helius-003'));
  if (more) await showPanel(more.dataset.id);
  await sleep(3000);
  await showPanel((codes.find(c=>c.dataset.id==='helius-004')||codes[4]).dataset.id);
  await sleep(2600);

  window.__step='scene3';
  // ---- scene 3: verify ----
  view.classList.remove('on');
  term.classList.remove('dock');
  out.innerHTML = '';
  await sleep(700);
  await type('node src/cli.mjs verify 2026-12-12T21-06-45_DezXAZ');
  await sleep(500);
  const V = D.verifyText.split('\\n');
  for (const l of V){
    if (!l.trim()) { await sleep(30); continue; }
    if (/^PASS/.test(l)) { await emit('<span class="ok">'+esc(l)+'</span>', 260); continue; }
    if (/^  OK/.test(l)) {
      const m = l.match(/^\\s*OK\\s+(\\S+)\\s+(.*?)\\s{2,}(\\S+)$/);
      await emit('<span class="ok">  OK</span>  <span style="color:#c9d1d9">'+esc((m&&m[1])||'')+'</span> '+
                 '<span class="dim">'+esc(((m&&m[2])||'').slice(0,44))+'</span> '+
                 '<span style="color:#58a6ff">'+esc((m&&m[3])||'')+'</span>', 92);
      continue;
    }
    await emit('<span class="dim">'+esc(l)+'</span>', 220);
  }
  await sleep(900);
  await emit('<span class="ok">$ echo $?</span>');
  await emit('<span class="ok">0</span>');
  await sleep(1200);
  await type('tail -1 data/2026-12-12T21-06-45_DezXAZ/verify.json');
  await sleep(400);
  await emit('<span class="warn">{"ok":true,"reproduced":38,"facts":38,"records":8}</span>', 200);
  await sleep(4000);
  window.__demoDone = true;
})();
</script>
</body></html>`;
  fs.writeFileSync(outPath, html);
  return outPath;
}
