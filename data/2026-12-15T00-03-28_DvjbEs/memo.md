# Doodles (DOOD)

Run `2026-12-15T00-03-28_DvjbEs` · 7 sourced responses · written 2026-12-15T00:05:33.819Z

Every figure below carries a bracketed id. Id `[n]` resolves in `provenance.json` to one HTTP call: its URL, its parameters, the moment it was made, the response status and a sha256 of the exact bytes used. Nothing in this memo was written from memory.

**Risk read: LOW (0/100)** 

## Identity

- **Token:** Doodles (DOOD)[coingecko-001]
- **Chain:** solana[coingecko-001]
- **Contract:** DvjbEsdca43oQcw2h3HW1CT7N3x5vRcr3QrvTUHnXvgV[coingecko-001]
- **Categories:** Entertainment, NFT, BNB Chain Ecosystem, Solana Ecosystem[coingecko-001]
- **Decimals:** 9[helius-002]

## Market

- **Price:** $0.001058[coingecko-001]
- **Market cap:** $8.26M[coingecko-001]
- **Fully diluted valuation:** $10.59M[coingecko-001]
- **24h volume:** $2.64M[coingecko-001]
- **Turnover (volume / market cap):** 32.01%[coingecko-001]
- **24h change:** -3.39%[coingecko-001]
- **7d change:** -4.31%[coingecko-001]
- **30d change:** -25.78%[coingecko-001]
- **All-time high:** $0.02[coingecko-001]
- **Drawdown from ATH:** -93.97%[coingecko-001]
- **Circulating supply:** 7.80B[coingecko-001]
- **Total supply:** 10.00B[coingecko-001]
- **Float:** 78.00%[coingecko-001]

## On chain

- **On-chain supply:** 10.00B[helius-002]
- **Mint authority:** revoked[helius-002]
- **Freeze authority:** revoked[helius-002]
- **Largest account share:** 91.11%[helius-003][helius-004][helius-005]
- **Top 10 share of sampled balances:** 97.94%[helius-003][helius-004][helius-005]
- **Top 10 share of total supply:** 5.38%[helius-003][helius-004][helius-005][helius-006]

Holder figures come from 3000 token accounts returned by DAS `getTokenAccounts`, aggregated by owner. That endpoint returns accounts in address order, not balance order, so the shares below describe the sample; `top 10 share of total supply` is the figure to read for concentration, and `share of supply covered by sample` tells you how much of the ledger the sample actually saw.

## Price behaviour



## Why the risk score is what it is

- No rule fired. That is not a clean bill of health: it means the data this run collected did not trigger one.

## Comparable movers

| coin | 24h | 7d | vs subject 7d |
|---|---|---|---|
| Bitcoin (BTC) | -3.90% | -4.15% | n/a [coingecko-007] |
| Solana (SOL) | -2.84% | -5.67% | n/a [coingecko-007] |

## How each derived figure was computed

| fact | formula | value | record |
|---|---|---|---|
| `turnover` | total_volume.usd / market_cap.usd | 32.01% | coingecko-001 |
| `chg_24h` | price_change_percentage_24h | -3.39% | coingecko-001 |
| `chg_7d` | price_change_percentage_7d | -4.31% | coingecko-001 |
| `chg_30d` | price_change_percentage_30d | -25.78% | coingecko-001 |
| `from_ath` | current_price.usd / ath.usd - 1 | -93.97% | coingecko-001 |
| `float` | circulating_supply / total_supply | 78.00% | coingecko-001 |
| `mint_authority` | data.parsed.info.mintAuthority | revoked | helius-002 |
| `freeze_authority` | data.parsed.info.freezeAuthority | revoked | helius-002 |
| `chain_supply` | supply / 10^decimals | 10.00B | helius-002 |
| `sampled_accounts` | sum(len(getTokenAccounts.result.token_accounts)) | 3000 | helius-003, helius-004, helius-005 |
| `sampled_owners` | count(distinct owner) | 3000 | helius-003, helius-004, helius-005 |
| `sampled_cover` | sum(amount)/10^decimals / getTokenSupply.uiAmount | 5.5% | helius-003, helius-004, helius-005, helius-006 |
| `top1_share` | owners[0].amt / sum(owners) | 91.11% | helius-003, helius-004, helius-005 |
| `top10_share` | sum(owners[0:10]) / sum(owners) | 97.94% | helius-003, helius-004, helius-005 |
| `top10_of_supply` | sum(owners[0:10])/10^decimals / totalSupply | 5.38% | helius-003, helius-004, helius-005, helius-006 |
| `owners_for_half` | count of top owners until cumulative >= 50% | 1 | helius-003, helius-004, helius-005 |

## What this memo does not say

It does not forecast. Nothing here is a price target.
It does not audit the contract source; it reads the mint account and the market data the API returns.
Where a figure is missing, the endpoint did not return it for this token. The memo reports the gap rather than filling it.
