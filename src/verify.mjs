// Re-derives every figure from the stored response bodies. Any drift between
// what the memo claims and what the bytes support is a hard failure.
import fs from 'node:fs';
import path from 'node:path';
import { readBody, sha256 } from './store.mjs';
import { deriveAll, fingerprint } from './pipeline.mjs';

// The bytes on disk are the evidence. If a stored response no longer hashes to
// the digest recorded when it was fetched, the run is not reproducible — even
// when the derived figures happen to come out the same, because the thing being
// verified is no longer the thing that was received.
function rehash(run, rec) {
  const p = path.join(run.dir, rec.bodyPath);
  if (!fs.existsSync(p)) return { ok: false, why: 'file missing' };
  const text = fs.readFileSync(p, 'utf8');
  const actual = sha256(text);
  const ok = actual === rec.bodySha256;
  return { ok, why: ok ? `ok (${actual.slice(0, 8)})` : `sha256 ${actual.slice(0, 8)} != recorded ${String(rec.bodySha256).slice(0, 8)}` };
}

export function verifyRun(run, claimed) {
  const pick = (src, noteIncludes) => {
    // Rebuild the same inputs by replaying records in the order they were made.
    const rec = run.prov.records.find((r) => r.source === src && (!noteIncludes || (r.note || '').includes(noteIncludes)));
    if (!rec) return null;
    return { rec, body: readBody(run, rec), text: JSON.stringify(readBody(run, rec)) };
  };
  const coin = pick('coingecko', 'token identity');
  const chart = pick('coingecko', 'price and volume series');
  const mintAcct = pick('helius', 'mint authority');
  const holders = run.prov.records.filter((r) => r.source === 'helius' && (r.note || '').startsWith('holder page')).map((r) => ({ rec: r, body: readBody(run, r) }));
  const supply = pick('helius', 'supply and decimals');

  const integrity = new Map();
  for (const r of run.prov.records) integrity.set(r.id, rehash(run, r));
  const integrityOk = run.prov.records.every((r) => integrity.get(r.id).ok);

  const replayed = deriveAll({ coin, chart, holders: holders.length ? holders : null, supply, mintAcct, network: claimed.network || null });
  const a = fingerprint(replayed);
  const b = fingerprint(claimed);
  const ok = a === b;

  const checks = [];
  const claimMap = Object.fromEntries(claimed.facts.map((f) => [f.key, f.value]));
  for (const f of replayed.facts) {
    const same = JSON.stringify(claimMap[f.key]) === JSON.stringify(f.value);
    // Every cited record must exist and its stored body must still hash the same.
    let citesOk = true;
    const details = [];
    for (const id of f.cites) {
      const rec = run.prov.records.find((r) => r.id === id);
      if (!rec) { citesOk = false; details.push(`${id}: missing`); continue; }
      const h = integrity.get(id);
      if (!h.ok) { citesOk = false; }
      details.push(`${id}: ${h.why}`);
    }
    checks.push({ key: f.key, value: f.value, display: f.display, reproduced: same && citesOk, cites: f.cites, details });
  }
  // Records no figure cites still have to be intact: an unverifiable response
  // sitting in the run means the run is not a faithful record of what happened.
  const broken = [...integrity.entries()].filter(([, v]) => !v.ok).map(([id, v]) => `${id} (${v.why})`);

  return {
    ok: ok && checks.every((c) => c.reproduced) && integrityOk,
    factsChecked: checks.length,
    records: run.prov.records.length,
    integrityOk,
    brokenRecords: broken,
    checks,
  };
}
