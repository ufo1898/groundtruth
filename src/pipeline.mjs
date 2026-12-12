// The derivation stage as a single reusable function. `verify` calls exactly
// this, over stored bytes instead of live responses, and compares.
import * as D from './derive.mjs';

export function deriveAll({ coin, chart, holders, supply, mintAcct, network }) {
  const facts = [
    ...(coin ? D.identityFacts(coin, network) : []),
    ...(coin ? D.marketFacts(coin) : []),
    ...(chart ? D.chartFacts(chart) : []),
    ...(mintAcct ? D.authorityFacts(mintAcct) : []),
    ...(holders ? D.holderFacts(holders, supply) : []),
  ];
  const score = D.riskScore(facts);
  return { facts, score };
}

export function fingerprint(result) {
  return result.facts.map((f) => `${f.key}=${JSON.stringify(f.value)}`).join('|') + `#score=${result.score.total}`;
}
