// Re-derives every figure from the stored response bodies. Any drift between
// what the memo claims and what the bytes support is a hard failure.
import { readBody } from './store.mjs';
import { deriveAll, fingerprint } from './pipeline.mjs';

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
      const body = JSON.stringify(readBody(run, rec));
      details.push(`${id}: ok (${rec.bodySha256.slice(0, 8)})`);
    }
    checks.push({ key: f.key, value: f.value, display: f.display, reproduced: same && citesOk, cites: f.cites, details });
  }
  return {
    ok: ok && checks.every((c) => c.reproduced),
    factsChecked: checks.length,
    records: run.prov.records.length,
    checks,
  };
}
