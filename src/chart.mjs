// Distribution chart: pure SVG built from the same owner aggregates the holder
// facts come from. No canvas, no library, no network — the chart is a function
// of the stored response bytes, exactly like every number in the memo.

export function ownerSeries(pages, supplyRes) {
  const list = (Array.isArray(pages) ? pages : [pages]).filter((p) => p?.body?.result?.token_accounts);
  if (!list.length) return null;
  const rows = list.flatMap((p) => p.body.result.token_accounts);
  const byOwner = new Map();
  for (const r of rows) {
    const amt = Number(r.amount);
    if (!Number.isFinite(amt)) continue;
    byOwner.set(r.owner, (byOwner.get(r.owner) || 0) + amt);
  }
  const owners = [...byOwner.entries()].map(([owner, amt]) => ({ owner, amt })).sort((a, b) => b.amt - a.amt);
  if (!owners.length) return null;
  const sampled = owners.reduce((a, o) => a + o.amt, 0);
  const dec = Number(supplyRes?.body?.result?.value?.decimals ?? 0);
  const supply = Number(supplyRes?.body?.result?.value?.uiAmount ?? NaN);
  const cites = list.map((p) => p.rec.id);
  return { owners, sampled, dec, supply, cites };
}

// A Lorenz-style bar: owners sorted by size, each bar one owner's share of the
// sample, then the cumulative curve drawn over them.
export function holderSvg(series, { w = 640, h = 200, maxBars = 60 } = {}) {
  if (!series) return '';
  const { owners, sampled, cites } = series;
  const bars = owners.slice(0, maxBars);
  const pad = { l: 34, r: 8, t: 20, b: 22 };
  const iw = w - pad.l - pad.r;
  const ih = h - pad.t - pad.b;
  const bw = iw / bars.length;
  const maxShare = bars[0].amt / sampled;

  let s = `<svg viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" role="img" aria-label="holder distribution">`;
  s += `<rect x="0" y="0" width="${w}" height="${h}" fill="none"/>`;
  // gridlines at 10/20/...% of the largest bar
  for (const g of [0.25, 0.5, 0.75, 1]) {
    const y = pad.t + ih * (1 - g);
    s += `<line x1="${pad.l}" y1="${y.toFixed(1)}" x2="${w - pad.r}" y2="${y.toFixed(1)}" stroke="#21262d" stroke-width="1"/>`;
    s += `<text x="${pad.l - 6}" y="${(y + 3).toFixed(1)}" fill="#6e7681" font-size="9" text-anchor="end" font-family="ui-monospace,monospace">${(maxShare * g * 100).toFixed(1)}%</text>`;
  }
  // bars
  bars.forEach((o, i) => {
    const share = o.amt / sampled;
    const bh = (share / maxShare) * ih;
    const x = pad.l + i * bw;
    s += `<rect x="${(x + bw * 0.12).toFixed(2)}" y="${(pad.t + ih - bh).toFixed(2)}" width="${(bw * 0.76).toFixed(2)}" height="${bh.toFixed(2)}" fill="#1f6feb" opacity="0.85"/>`;
  });
  // cumulative curve
  let cum = 0;
  const pts = bars.map((o, i) => {
    cum += o.amt;
    const x = pad.l + i * bw + bw / 2;
    const y = pad.t + ih * (1 - cum / sampled);
    return `${x.toFixed(1)},${y.toFixed(1)}`;
  });
  s += `<polyline points="${pts.join(' ')}" fill="none" stroke="#3fb950" stroke-width="1.6"/>`;
  // axis
  s += `<line x1="${pad.l}" y1="${pad.t + ih}" x2="${w - pad.r}" y2="${pad.t + ih}" stroke="#30363d" stroke-width="1"/>`;
  s += `<text x="${pad.l}" y="${h - 5}" fill="#6e7681" font-size="9" font-family="ui-monospace,monospace">owner 1</text>`;
  s += `<text x="${w - pad.r}" y="${h - 5}" fill="#6e7681" font-size="9" text-anchor="end" font-family="ui-monospace,monospace">owner ${bars.length} of ${owners.length}${owners.length > maxBars ? ' shown' : ''}</text>`;
  s += `<text x="${pad.l}" y="${pad.t - 2}" fill="#58a6ff" font-size="9" font-family="ui-monospace,monospace">blue: share of sample · green: cumulative · source ${cites.join(', ')}</text>`;
  s += '</svg>';
  return s;
}
