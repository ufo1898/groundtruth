# groundtruth

**Live, no clone needed: https://ufo1898.github.io/groundtruth/** — landing page, the batch view, and both runs with clickable citations.

**A token due-diligence agent for Solana where every number can be traced back to the exact API response that produced it — and re-derived later, offline.**

Built for the [Coingecko API × Superteam Solana Hackathon](https://superteam.fun/earn/hackathon/long-tail), tracks **AI Agents** and **Analytics, Data & Media**.

---

## The problem it solves

Ask a language model for a token's liquidity and it will give you a confident number. Ask it where that number came from and it will give you a plausible endpoint that may not exist, with parameters it never sent, returning values it never saw. The number is the least verifiable part of the answer, and it is the only part people act on.

`groundtruth` inverts that. The agent is not allowed to hold a fact that has no record behind it:

- every HTTP call is written to disk with its URL, parameters, status, timestamp, byte count and a **sha256 of the response body**;
- every figure in the memo is a pure function of one or more of those stored bodies, and carries the record ids it read;
- a `verify` pass re-runs the derivation against the **stored bytes**, not the network, and fails if any figure drifted.

So the memo is not a summary of what the agent thinks. It is a claim set that anyone can audit with `node src/cli.mjs verify <run>`.

## What a run produces

```
data/<run-id>/
  provenance.json    one record per HTTP call: url, params, status, time, sha256, bytes
  raw/coingecko-001.json …   the response bodies, verbatim
  memo.md            the memo, every figure suffixed with [record-id]
  facts.json         the derived facts and the risk score
  claim.json         the claim written before verify runs
  verify.json        per-fact reproduction result
  index.html         self-contained viewer: click any [n] to see the response bytes
```

Open `index.html` in a browser with no server and no network. The left pane is the memo. Click `[coingecko-001]` and the right pane shows the URL that was called, the parameters actually sent, the sha256 of the bytes, and the raw JSON.

## Quick start

```bash
git clone <this repo> && cd groundtruth
export HELIUS_API_KEY=...          # Solana RPC + DAS
export COINGECKO_API_KEY=...       # optional; the public tier works but is throttled

node src/cli.mjs inspect DezXAZ8z7PnrnRJjz3wXBoRgixCa6xjnB7YaB1pPB263 --days 30
node src/cli.mjs batch   mints.txt --days 30        # many tokens -> data/index.html
node src/cli.mjs batch   --reindex                  # rebuild the index from disk, no network
node src/cli.mjs verify  2026-12-12T21-06-45_DezXAZ
node src/cli.mjs show    2026-12-12T21-06-45_DezXAZ
```

Node 20+. No dependencies — `fetch` is built in.

## What it derives

**Identity** — name, chain, contract address, categories, decimals, taken from the network that was actually queried rather than the first platform in the response.

**Market** — price, market cap, FDV, 24h volume, turnover (volume ÷ market cap), 24h/7d/30d change, ATH and drawdown from it, circulating and total supply, float (circulating ÷ total).

**On chain** (Helius) — mint authority, freeze authority, on-chain supply. Authorities are the two flags that decide whether a token can be inflated or frozen out from under you, and they are read from the mint account itself, not from a description of it.

**Holder concentration** — the agent reads up to 3,000 token accounts through the DAS `getTokenAccounts` endpoint and **aggregates by owner**. This matters: the plain `getTokenLargestAccounts` call returns *accounts*, so one wallet spread across twenty addresses reads as twenty holders. The memo reports the sample size, the distinct owner count and what share of total supply the sample actually covers, because a 3,000-account sample of a token with 90,000 holders is evidence about the sample, not the population.

**Holder distribution** — the owner aggregates are also drawn as a chart in the viewer: one bar per owner sorted by size, with the cumulative curve over it, so concentration is a shape rather than a number you have to trust. The chart is SVG generated from the same stored bytes, with the record ids printed in the caption.

**Price behaviour** — return over the window, daily volatility from log returns, annualised volatility, up-day ratio, max drawdown, and the volume trend comparing the last third of the window to the first.

**Comparables** — SOL and BTC in the same snapshot, with the subject's 7d return expressed relative to each.

**Risk score** — a small, named rule set. Each rule states the fact keys it reads and inherits their citations, so the score is auditable down to the same bytes:

| rule | points | fires when |
|---|---|---|
| `freeze_authority_live` | 25 | freeze authority still held by a wallet |
| `mint_authority_live` | 25 | mint authority still held by a wallet |
| `holder_concentration` | 20 | top 10 owners hold > 50% of supply |
| `thin_float` | 10 | under 20% of supply circulates |
| `illiquid` | 10 | 24h volume < 0.5% of market cap |
| `high_volatility` | 5 | annualised volatility > 200% |

No rule firing is reported as *"the data collected did not trigger one"*, not as a clean bill of health. That distinction is the whole point.

## The verify contract

`src/derive.mjs` is pure: bodies in, facts out. No network. `verify` replays it over `raw/*.json` and compares the resulting `key=value` fingerprint with the one stored at run time, and re-hashes every cited body.

```
$ node src/cli.mjs verify 2026-12-12T21-06-45_DezXAZ

run 2026-12-12T21-06-45_DezXAZ
records 8 · facts 38 · reproduced 38
  OK   name                     Bonk (BONK)                               coingecko-001
  OK   price                    $0.000001890                              coingecko-001
  …
  OK   top10_of_supply          0.20%                                     helius-004,helius-005,helius-006,helius-007

PASS — every figure re-derives from the stored responses.
```

Edit one byte in `raw/` and the corresponding fact turns to `FAIL`. That is the property the whole design exists to have.

## Layout

```
src/store.mjs      content-addressed record of every response
src/sources.mjs    Coingecko + Helius clients; every call passes through the recorder
src/derive.mjs     pure derivations — the only place numbers are computed
src/pipeline.mjs   the derivation stage as one function, shared by run and verify
src/memo.mjs       renders the memo from facts
src/verify.mjs     replays derivation over stored bytes, compares, re-hashes
src/viewer.mjs     builds the self-contained citation viewer
src/chart.mjs      holder distribution as SVG, from the same owner aggregates
src/cli.mjs        inspect / batch / verify / show
```

## Limits, stated plainly

- **No forecasting.** There is no price target anywhere in the output and the agent has no opinion about the future.
- **No source-code audit.** It reads the mint account and market data. It does not decompile the program or check the token for honeypot logic.
- **Sampling.** Holder concentration is computed over a bounded sample and labelled as such; it is not a full ledger scan.
- **Rate limits.** The Coingecko public tier throttles hard; the client backs off and retries rather than dropping data. Hazarding a guess to avoid a wait is not an option here.
- **Missing data stays missing.** If an endpoint does not return a field for a token, the memo shows the gap. Nothing is interpolated.

## Why this belongs in an agents track

The track asks for agents that do real work with live data and are *grounded, with every number traceable to data rather than invented*. Most agents satisfy that in the prompt. This one satisfies it in the filesystem: the provenance trail is a build artifact, `verify` is a command, and the viewer makes the link between a number and its bytes a single click. The grounding is structural, not a system-prompt request the model can drift from.

## A 60-second tour

[`demo/groundtruth-live.mp4`](demo/groundtruth-live.mp4) — the live site, the citation trail, batch output, the test suite, and a response body edited by one number to show `verify` refusing it.

## Tests

```bash
npm test        # offline: no network, no API quota
```

Three things are asserted, and the second one is the point: a stored run replays to the same facts; **a single mutated byte in any stored response makes `verify` fail**, because the digest recorded at fetch time is re-checked, not just the derived figures; and the holder chart is a pure function of its input (same bytes, byte-identical SVG, cite ids present).

The digest check matters more than it looks. Without it, `verify` would still pass after someone edited a response body whose values happen not to feed the facts you compare — the memo would agree with the bytes while the bytes were no longer the ones that were received.

## Publishing the site

`node scripts/build-site.mjs` assembles `site/` from `data/` (landing page, `batch.html`, `runs/<id>/`), and the contents are pushed to the `gh-pages` branch. Everything is static and self-contained — no build step, no network at view time.

## Batch mode

A single token is a demo; a watchlist is the actual job. `batch` runs the full pipeline per mint — each one its own directory, its own provenance, its own `verify` — and then writes an index page across all of them:

```bash
cat > mints.txt <<'EOF'
DezXAZ8z7PnrnRJjz3wXBoRgixCa6xjnB7YaB1pPB263
EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v
EOF
node src/cli.mjs batch mints.txt --days 30
```

The index sorts nothing away: price, market cap, 24h volume, change, risk band, top-10 share of supply, sample coverage, how many owners hold half the sample, fact count and the verify result, with a link into each token's own viewer. A row is only written as `PASS` if that token's own replay passed. If any token fails, the batch exits non-zero — a watchlist that quietly contains an unverifiable row is worse than no watchlist.

## Demo runs in this repo

| run | token | facts | verify |
|---|---|---|---|
| `2026-12-12T21-06-45_DezXAZ` | BONK | 38 | PASS |
| `2026-12-13T08-09-36_EPjFWd` | USDC | 38 | PASS |

Open `data/index.html` for the batch view, or `data/<run-id>/index.html` for one token.
