// Content-addressed record of every byte the agent saw.
// A run directory is self-contained: with it, any number in the memo can be
// re-derived offline, months later, without touching the network.
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';

export const sha256 = (s) => crypto.createHash('sha256').update(s).digest('hex');

export function openRun(root, runId) {
  const dir = path.join(root, 'data', runId);
  const rawDir = path.join(dir, 'raw');
  fs.mkdirSync(rawDir, { recursive: true });
  const provPath = path.join(dir, 'provenance.json');
  const prov = fs.existsSync(provPath)
    ? JSON.parse(fs.readFileSync(provPath, 'utf8'))
    : { runId, createdAt: new Date().toISOString(), records: [] };
  return { dir, rawDir, prov, provPath, root };
}

export function saveProv(run) {
  fs.writeFileSync(run.provPath, JSON.stringify(run.prov, null, 1));
}

// Record one response. Returns the record, body already parsed.
export function record(run, { source, method, url, params, status, bodyText, note }) {
  const id = `${source}-${String(run.prov.records.length + 1).padStart(3, '0')}`;
  const file = `${id}.json`;
  fs.writeFileSync(path.join(run.rawDir, file), bodyText);
  let parsed = null;
  try { parsed = JSON.parse(bodyText); } catch { /* non-json body */ }
  const rec = {
    id, source, method, url, params: params || null, status,
    fetchedAt: new Date().toISOString(),
    bodySha256: sha256(bodyText),
    bytes: Buffer.byteLength(bodyText),
    bodyPath: `raw/${file}`,
    note: note || null,
  };
  run.prov.records.push(rec);
  saveProv(run);
  return { rec, body: parsed, text: bodyText };
}

export function readBody(run, rec) {
  return JSON.parse(fs.readFileSync(path.join(run.dir, rec.bodyPath), 'utf8'));
}

export function findRec(run, id) {
  const r = run.prov.records.find((x) => x.id === id);
  if (!r) throw new Error(`no such record: ${id}`);
  return r;
}
