// Builds a single self-contained HTML file for a run: the memo on the left,
// and clicking any [n] opens the exact response bytes behind that claim.
// No server, no network, no build step — open the file.
import fs from 'node:fs';
import path from 'node:path';

export function buildViewer(run, memo, outPath, extra = {}) {
  const records = run.prov.records.map((r) => {
    const body = fs.readFileSync(path.join(run.dir, r.bodyPath), 'utf8');
    return { ...r, body };
  });
  const payload = JSON.stringify({ memo, records, chart: extra.chart || '' }).replace(/</g, '\\u003c');

  const html = `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>groundtruth — provenance viewer</title>
<style>
:root{--bg:#0d1117;--panel:#161b22;--line:#30363d;--fg:#e6edf3;--dim:#8b949e;--acc:#58a6ff;--ok:#3fb950;--warn:#d29922}
*{box-sizing:border-box}
body{margin:0;background:var(--bg);color:var(--fg);font:15px/1.65 ui-sans-serif,-apple-system,"Segoe UI",Roboto,"Helvetica Neue",sans-serif}
.wrap{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,520px);gap:0;height:100vh}
.left{overflow:auto;padding:32px 40px 120px}
.right{border-left:1px solid var(--line);background:var(--panel);overflow:auto;padding:20px}
.right.empty{display:flex;align-items:center;justify-content:center;color:var(--dim);text-align:center;padding:40px;font-size:13px}
h1{font-size:28px;margin:0 0 6px}
h2{font-size:17px;margin:30px 0 10px;padding-bottom:6px;border-bottom:1px solid var(--line);color:var(--acc)}
.meta{color:var(--dim);font-size:13px;margin-bottom:22px}
.risk{display:inline-block;padding:3px 10px;border-radius:999px;font-size:12px;font-weight:600;letter-spacing:.04em}
.risk.low{background:#12331d;color:var(--ok)} .risk.elevated{background:#33280d;color:var(--warn)} .risk.high{background:#3d1518;color:#f85149}
ul.facts{list-style:none;padding:0;margin:0}
ul.facts li{padding:5px 0;border-bottom:1px solid #21262d;display:flex;justify-content:space-between;gap:16px}
ul.facts li b{font-weight:600;color:var(--dim);flex:0 0 auto}
ul.facts li span{font-variant-numeric:tabular-nums;text-align:right;max-width:60%;word-break:break-all}
code.cite{background:#1f6feb22;color:var(--acc);border:1px solid #1f6feb55;border-radius:5px;padding:1px 6px;margin-left:6px;cursor:pointer;font-size:12px;white-space:nowrap}
code.cite:hover{background:#1f6feb44}
code.cite.on{background:var(--acc);color:#0d1117;border-color:var(--acc)}
.tbl{width:100%;border-collapse:collapse;font-size:13px}
.tbl td,.tbl th{border-bottom:1px solid #21262d;padding:6px 8px;text-align:left;vertical-align:top}
.tbl th{color:var(--dim);font-weight:600}
pre{white-space:pre-wrap;word-break:break-all;font:12px/1.55 ui-monospace,SFMono-Regular,Menlo,monospace;background:#0b0f14;border:1px solid var(--line);border-radius:8px;padding:12px;margin:0 0 14px}
.kv{font-size:12px;color:var(--dim);margin-bottom:10px;display:grid;grid-template-columns:88px 1fr;gap:4px 10px}
.kv b{color:#c9d1d9;font-weight:600}
.hash{font-family:ui-monospace,monospace;color:var(--ok);word-break:break-all}
.note{color:var(--dim);font-size:12px;margin:22px 0 0;border-left:2px solid var(--line);padding-left:12px}
.pill{display:inline-block;padding:1px 7px;border-radius:5px;background:#21262d;color:var(--dim);font-size:11px;margin-right:6px}
@media(max-width:900px){.wrap{grid-template-columns:1fr}.right{display:none}}
</style></head><body>
<div class="wrap">
  <div class="left" id="memo"></div>
  <div class="right empty" id="panel">Click any <code class="cite">[n]</code> marker to see the exact response it came from.</div>
</div>
<script>
const DATA = ${payload};
const R = {};
for (const r of DATA.records) R[r.id] = r;

function esc(s){return String(s).replace(/[&<>]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;'}[c]));}

// --- re-implementation of the memo markdown, minimal but exact ------------
function inline(s){
  return esc(s)
    .replace(/\\*\\*(.+?)\\*\\*/g,'<b>$1</b>')
    .replace(/\`([^\`]+)\`/g,'<code>$1</code>')
    .replace(/\\[([a-z]+-\\d{3})((?:[,\\s]+[a-z]+-\\d{3})*)\\]/g,(m,first,rest)=>{
      const ids = (first+rest).split(/[,\\s]+/).filter(Boolean);
      return ids.map(id=>'<code class="cite" data-id="'+id+'">['+id+']</code>').join(' ');
    });
}
function render(md){
  const out=[]; const lines=md.split('\\n'); let i=0;
  while(i<lines.length){
    const l=lines[i];
    if(/^# /.test(l)){out.push('<h1>'+inline(l.slice(2))+'</h1>');i++;continue;}
    if(/^## /.test(l)){out.push('<h2>'+inline(l.slice(3))+'</h2>');i++;continue;}
    if(/^\\|/.test(l)){
      const rows=[]; while(i<lines.length && /^\\|/.test(lines[i])){rows.push(lines[i]);i++;}
      const cell=r=>r.split('|').slice(1,-1).map(c=>c.trim());
      const head=cell(rows[0]); const body=rows.slice(2).map(cell);
      out.push('<table class="tbl"><thead><tr>'+head.map(h=>'<th>'+inline(h)+'</th>').join('')+'</tr></thead><tbody>'+
        body.map(r=>'<tr>'+r.map(c=>'<td>'+inline(c)+'</td>').join('')+'</tr>').join('')+'</tbody></table>');
      continue;
    }
    if(/^- /.test(l)){
      const items=[]; while(i<lines.length && /^- /.test(lines[i])){items.push(lines[i].slice(2));i++;}
      out.push('<ul class="facts">'+items.map(t=>{
        const m=t.match(/^\\*\\*(.+?):\\*\\*\\s*(.*)$/);
        return m ? '<li><b>'+esc(m[1])+'</b><span>'+inline(m[2])+'</span></li>' : '<li><span>'+inline(t)+'</span></li>';
      }).join('')+'</ul>');
      continue;
    }
    if(l.trim()===''){i++;continue;}
    out.push('<p>'+inline(l)+'</p>'); i++;
  }
  return out.join('\\n');
}
const memoEl=document.getElementById('memo');
memoEl.innerHTML=render(DATA.memo);
if(DATA.chart){
  const h2=[...memoEl.querySelectorAll('h2')].find(e=>/On chain/i.test(e.textContent));
  const box=document.createElement('div');
  box.style.cssText='margin:10px 0 4px;overflow-x:auto';
  box.innerHTML=DATA.chart;
  if(h2&&h2.nextSibling) memoEl.insertBefore(box,h2.nextSibling); else memoEl.appendChild(box);
}
// risk pill
memoEl.innerHTML=memoEl.innerHTML.replace(/<p>\\*\\*Risk read: ([A-Z]+) \\((\\d+\\/100)\\)\\*\\*([\\s\\S]*?)<\\/p>/,(m,lvl,sc,rest)=>
  '<p><span class="risk '+lvl.toLowerCase()+'">RISK '+lvl+' '+sc+'</span>'+rest+'</p>');

document.addEventListener('click',e=>{
  const el=e.target.closest('code.cite'); if(!el) return;
  document.querySelectorAll('code.cite.on').forEach(x=>x.classList.remove('on'));
  el.classList.add('on');
  const r=R[el.dataset.id]; const p=document.getElementById('panel');
  if(!r){p.className='right';p.innerHTML='<p>Record '+esc(el.dataset.id)+' is not in this run.</p>';return;}
  p.className='right';
  let pretty=r.body;
  try{pretty=JSON.stringify(JSON.parse(r.body),null,1);}catch{}
  if(pretty.length>60000) pretty=pretty.slice(0,60000)+'\\n… truncated for display, full body in '+esc(r.bodyPath);
  p.innerHTML=
    '<div class="kv">'+
      '<b>cites</b><span>'+esc(el.dataset.id)+'</span>'+
      '<b>source</b><span>'+esc(r.source)+'</span>'+
      '<b>method</b><span>'+esc(r.method)+'</span>'+
      '<b>status</b><span>'+esc(r.status)+'</span>'+
      '<b>fetched</b><span>'+esc(r.fetchedAt)+'</span>'+
      '<b>bytes</b><span>'+r.bytes.toLocaleString()+'</span>'+
      '<b>sha256</b><span class="hash">'+esc(r.bodySha256)+'</span>'+
      '<b>note</b><span>'+esc(r.note||'—')+'</span>'+
    '</div>'+
    '<div class="kv"><b>url</b><span style="word-break:break-all;color:#58a6ff">'+esc(r.url)+'</span></div>'+
    (r.params?'<div class="kv"><b>params</b><span>'+esc(JSON.stringify(r.params))+'</span></div>':'')+
    '<pre>'+esc(pretty)+'</pre>';
  p.scrollTop=0;
});
</script>
</body></html>`;
  fs.writeFileSync(outPath, html);
  return outPath;
}
