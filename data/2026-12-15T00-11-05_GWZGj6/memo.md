# Lingo (LINGO)

Run `2026-12-15T00-11-05_GWZGj6` · 5 sourced responses · written 2026-12-15T00:13:15.546Z

Every figure below carries a bracketed id. Id `[n]` resolves in `provenance.json` to one HTTP call: its URL, its parameters, the moment it was made, the response status and a sha256 of the exact bytes used. Nothing in this memo was written from memory.

**Risk read: ELEVATED (45/100)** [mint_authority_live][holder_concentration]

## Identity

- **Token:** Lingo (LINGO)[coingecko-001]
- **Chain:** solana[coingecko-001]
- **Contract:** GWZGj6AM4pkWxQW6bifE6JChSRf2hEQFWFkYC4REaL7H[coingecko-001]
- **Categories:** Solana Ecosystem, Real World Assets (RWA), Base Ecosystem, RWA Protocol[coingecko-001]
- **Decimals:** 9[helius-002]

## Market

- **Price:** $0.01[coingecko-001]
- **Market cap:** $7.34M[coingecko-001]
- **Fully diluted valuation:** $7.34M[coingecko-001]
- **24h volume:** $136.66K[coingecko-001]
- **Turnover (volume / market cap):** 1.86%[coingecko-001]
- **24h change:** 8.39%[coingecko-001]
- **7d change:** 1.22%[coingecko-001]
- **30d change:** -19.91%[coingecko-001]
- **All-time high:** $0.69[coingecko-001]
- **Drawdown from ATH:** -98.49%[coingecko-001]
- **Circulating supply:** 708.74M[coingecko-001]
- **Total supply:** 708.74M[coingecko-001]
- **Float:** 100.00%[coingecko-001]

## On chain

- **On-chain supply:** 2.74M[helius-002]
- **Mint authority:** GVnWsMAzozPcCBNaBiXdMbxjDeR2dtN36jh5cLPgRkZE[helius-002]
- **Freeze authority:** revoked[helius-002]
- **Largest account share:** 19.97%[helius-003]
- **Top 10 share of sampled balances:** 63.26%[helius-003]
- **Top 10 share of total supply:** 52.99%[helius-003][helius-004]

Holder figures come from 860 token accounts returned by DAS `getTokenAccounts`, aggregated by owner. That endpoint returns accounts in address order, not balance order, so the shares below describe the sample; `top 10 share of total supply` is the figure to read for concentration, and `share of supply covered by sample` tells you how much of the ledger the sample actually saw.

## Price behaviour



## Why the risk score is what it is

- **+25** `mint_authority_live` — Mint authority is still held by a wallet, so supply can be inflated. GVnWsMAzozPcCBNaBiXdMbxjDeR2dtN36jh5cLPgRkZE[helius-002]
- **+20** `holder_concentration` — Top 10 accounts hold more than half of supply. 52.99%[helius-003][helius-004]

## Comparable movers

| coin | 24h | 7d | vs subject 7d |
|---|---|---|---|
| Bitcoin (BTC) | -4.12% | -4.15% | n/a [coingecko-005] |
| Solana (SOL) | -2.84% | -5.67% | n/a [coingecko-005] |

## How each derived figure was computed

| fact | formula | value | record |
|---|---|---|---|
| `turnover` | total_volume.usd / market_cap.usd | 1.86% | coingecko-001 |
| `chg_24h` | price_change_percentage_24h | 8.39% | coingecko-001 |
| `chg_7d` | price_change_percentage_7d | 1.22% | coingecko-001 |
| `chg_30d` | price_change_percentage_30d | -19.91% | coingecko-001 |
| `from_ath` | current_price.usd / ath.usd - 1 | -98.49% | coingecko-001 |
| `float` | circulating_supply / total_supply | 100.00% | coingecko-001 |
| `mint_authority` | data.parsed.info.mintAuthority | GVnWsMAzozPcCBNaBiXdMbxjDeR2dtN36jh5cLPgRkZE | helius-002 |
| `freeze_authority` | data.parsed.info.freezeAuthority | revoked | helius-002 |
| `chain_supply` | supply / 10^decimals | 2.74M | helius-002 |
| `sampled_accounts` | sum(len(getTokenAccounts.result.token_accounts)) | 860 | helius-003 |
| `sampled_owners` | count(distinct owner) | 859 | helius-003 |
| `sampled_cover` | sum(amount)/10^decimals / getTokenSupply.uiAmount | 83.8% | helius-003, helius-004 |
| `top1_share` | owners[0].amt / sum(owners) | 19.97% | helius-003 |
| `top10_share` | sum(owners[0:10]) / sum(owners) | 63.26% | helius-003 |
| `top10_of_supply` | sum(owners[0:10])/10^decimals / totalSupply | 52.99% | helius-003, helius-004 |
| `owners_for_half` | count of top owners until cumulative >= 50% | 6 | helius-003 |

## What this memo does not say

It does not forecast. Nothing here is a price target.
It does not audit the contract source; it reads the mint account and the market data the API returns.
Where a figure is missing, the endpoint did not return it for this token. The memo reports the gap rather than filling it.
