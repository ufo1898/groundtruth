# Simon's Cat (CAT)

Run `2026-12-15T00-05-34_3joMRe` · 7 sourced responses · written 2026-12-15T00:07:41.948Z

Every figure below carries a bracketed id. Id `[n]` resolves in `provenance.json` to one HTTP call: its URL, its parameters, the moment it was made, the response status and a sha256 of the exact bytes used. Nothing in this memo was written from memory.

**Risk read: LOW (25/100)** [mint_authority_live]

## Identity

- **Token:** Simon's Cat (CAT)[coingecko-001]
- **Chain:** solana[coingecko-001]
- **Contract:** 3joMReCCSESngJEpFLoKR2dNcChjSRCDtybQet5uSpse[coingecko-001]
- **Categories:** BNB Chain Ecosystem, Solana Ecosystem, Meme, Cat-Themed[coingecko-001]
- **Decimals:** 6[helius-002]

## Market

- **Price:** $0.000001100[coingecko-001]
- **Market cap:** $8.27M[coingecko-001]
- **Fully diluted valuation:** $8.93M[coingecko-001]
- **24h volume:** $369.04K[coingecko-001]
- **Turnover (volume / market cap):** 4.46%[coingecko-001]
- **24h change:** -4.63%[coingecko-001]
- **7d change:** -5.58%[coingecko-001]
- **30d change:** -20.60%[coingecko-001]
- **All-time high:** $0.00006811[coingecko-001]
- **Drawdown from ATH:** -98.38%[coingecko-001]
- **Circulating supply:** 7502.92B[coingecko-001]
- **Total supply:** 8098.23B[coingecko-001]
- **Float:** 92.65%[coingecko-001]

## On chain

- **On-chain supply:** 40.83B[helius-002]
- **Mint authority:** 4JRBNbtS9FD1BvcQshEV661gP5Hh7FKNv6hfob95uoUT[helius-002]
- **Freeze authority:** revoked[helius-002]
- **Largest account share:** 9.13%[helius-003][helius-004][helius-005]
- **Top 10 share of sampled balances:** 44.80%[helius-003][helius-004][helius-005]
- **Top 10 share of total supply:** 13.35%[helius-003][helius-004][helius-005][helius-006]

Holder figures come from 3000 token accounts returned by DAS `getTokenAccounts`, aggregated by owner. That endpoint returns accounts in address order, not balance order, so the shares below describe the sample; `top 10 share of total supply` is the figure to read for concentration, and `share of supply covered by sample` tells you how much of the ledger the sample actually saw.

## Price behaviour



## Why the risk score is what it is

- **+25** `mint_authority_live` — Mint authority is still held by a wallet, so supply can be inflated. 4JRBNbtS9FD1BvcQshEV661gP5Hh7FKNv6hfob95uoUT[helius-002]

## Comparable movers

| coin | 24h | 7d | vs subject 7d |
|---|---|---|---|
| Bitcoin (BTC) | -4.05% | -4.15% | n/a [coingecko-007] |
| Solana (SOL) | -2.92% | -5.67% | n/a [coingecko-007] |

## How each derived figure was computed

| fact | formula | value | record |
|---|---|---|---|
| `turnover` | total_volume.usd / market_cap.usd | 4.46% | coingecko-001 |
| `chg_24h` | price_change_percentage_24h | -4.63% | coingecko-001 |
| `chg_7d` | price_change_percentage_7d | -5.58% | coingecko-001 |
| `chg_30d` | price_change_percentage_30d | -20.60% | coingecko-001 |
| `from_ath` | current_price.usd / ath.usd - 1 | -98.38% | coingecko-001 |
| `float` | circulating_supply / total_supply | 92.65% | coingecko-001 |
| `mint_authority` | data.parsed.info.mintAuthority | 4JRBNbtS9FD1BvcQshEV661gP5Hh7FKNv6hfob95uoUT | helius-002 |
| `freeze_authority` | data.parsed.info.freezeAuthority | revoked | helius-002 |
| `chain_supply` | supply / 10^decimals | 40.83B | helius-002 |
| `sampled_accounts` | sum(len(getTokenAccounts.result.token_accounts)) | 3000 | helius-003, helius-004, helius-005 |
| `sampled_owners` | count(distinct owner) | 2995 | helius-003, helius-004, helius-005 |
| `sampled_cover` | sum(amount)/10^decimals / getTokenSupply.uiAmount | 29.8% | helius-003, helius-004, helius-005, helius-006 |
| `top1_share` | owners[0].amt / sum(owners) | 9.13% | helius-003, helius-004, helius-005 |
| `top10_share` | sum(owners[0:10]) / sum(owners) | 44.80% | helius-003, helius-004, helius-005 |
| `top10_of_supply` | sum(owners[0:10])/10^decimals / totalSupply | 13.35% | helius-003, helius-004, helius-005, helius-006 |
| `owners_for_half` | count of top owners until cumulative >= 50% | 14 | helius-003, helius-004, helius-005 |

## What this memo does not say

It does not forecast. Nothing here is a price target.
It does not audit the contract source; it reads the mint account and the market data the API returns.
Where a figure is missing, the endpoint did not return it for this token. The memo reports the gap rather than filling it.
