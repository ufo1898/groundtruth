# Bonk (BONK)

Run `2026-12-14T03-52-16_DezXAZ` · 7 sourced responses · written 2026-12-14T03:54:36.125Z

Every figure below carries a bracketed id. Id `[n]` resolves in `provenance.json` to one HTTP call: its URL, its parameters, the moment it was made, the response status and a sha256 of the exact bytes used. Nothing in this memo was written from memory.

**Risk read: LOW (0/100)** 

## Identity

- **Token:** Bonk (BONK)[coingecko-001]
- **Chain:** solana[coingecko-001]
- **Contract:** DezXAZ8z7PnrnRJjz3wXBoRgixCa6xjnB7YaB1pPB263[coingecko-001]
- **Categories:** BNB Chain Ecosystem, Solana Ecosystem, Polygon Ecosystem, Meme[coingecko-001]
- **Decimals:** 5[helius-003]

## Market

- **Price:** $0.000001900[coingecko-001]
- **Market cap:** $167.13M[coingecko-001]
- **Fully diluted valuation:** $167.13M[coingecko-001]
- **24h volume:** $8.75M[coingecko-001]
- **Turnover (volume / market cap):** 5.24%[coingecko-001]
- **24h change:** 0.63%[coingecko-001]
- **7d change:** -0.50%[coingecko-001]
- **30d change:** -28.04%[coingecko-001]
- **All-time high:** $0.00005825[coingecko-001]
- **Drawdown from ATH:** -96.74%[coingecko-001]
- **Circulating supply:** 87994.25B[coingecko-001]
- **Total supply:** 87994.25B[coingecko-001]
- **Float:** 100.00%[coingecko-001]

## On chain

- **On-chain supply:** 87994.25B[helius-003]
- **Mint authority:** revoked[helius-003]
- **Freeze authority:** revoked[helius-003]
- **Largest account share:** 71.29%[helius-004][helius-005][helius-006]
- **Top 10 share of sampled balances:** 91.66%[helius-004][helius-005][helius-006]
- **Top 10 share of total supply:** 0.22%[helius-004][helius-005][helius-006][helius-007]

Holder figures come from 3000 token accounts returned by DAS `getTokenAccounts`, aggregated by owner. That endpoint returns accounts in address order, not balance order, so the shares below describe the sample; `top 10 share of total supply` is the figure to read for concentration, and `share of supply covered by sample` tells you how much of the ledger the sample actually saw.

## Price behaviour

- **Observations in window:** 31[coingecko-002]
- **First close in window:** $0.000002301[coingecko-002]
- **Last close in window:** $0.000001897[coingecko-002]
- **Return over window:** -17.55%[coingecko-002]
- **Daily volatility:** 4.70%[coingecko-002]
- **Annualised volatility:** 89.8%[coingecko-002]
- **Up days:** 46.7%[coingecko-002]
- **Max drawdown:** -29.09%[coingecko-002]
- **Volume trend (last third vs first third):** -33.7%[coingecko-002]

## Why the risk score is what it is

- No rule fired. That is not a clean bill of health: it means the data this run collected did not trigger one.

## Comparable movers

_No comparables in this run._

## How each derived figure was computed

| fact | formula | value | record |
|---|---|---|---|
| `turnover` | total_volume.usd / market_cap.usd | 5.24% | coingecko-001 |
| `chg_24h` | price_change_percentage_24h | 0.63% | coingecko-001 |
| `chg_7d` | price_change_percentage_7d | -0.50% | coingecko-001 |
| `chg_30d` | price_change_percentage_30d | -28.04% | coingecko-001 |
| `from_ath` | current_price.usd / ath.usd - 1 | -96.74% | coingecko-001 |
| `float` | circulating_supply / total_supply | 100.00% | coingecko-001 |
| `chart_points` | length(prices) | 31 | coingecko-002 |
| `chart_first` | prices[0][1] | $0.000002301 | coingecko-002 |
| `chart_last` | prices[n-1][1] | $0.000001897 | coingecko-002 |
| `chart_ret` | prices[n-1][1] / prices[0][1] - 1 | -17.55% | coingecko-002 |
| `volatility` | stdev(ln(P_t/P_t-1)) | 4.70% | coingecko-002 |
| `ann_vol` | stdev * sqrt(365) | 89.8% | coingecko-002 |
| `up_days` | count(r>0) / count(r) | 46.7% | coingecko-002 |
| `mdd` | min(P_t / max(P_0..P_t) - 1) | -29.09% | coingecko-002 |
| `vol_trend` | mean(vol[-k:]) / mean(vol[:k]) - 1 | -33.7% | coingecko-002 |
| `mint_authority` | data.parsed.info.mintAuthority | revoked | helius-003 |
| `freeze_authority` | data.parsed.info.freezeAuthority | revoked | helius-003 |
| `chain_supply` | supply / 10^decimals | 87994.25B | helius-003 |
| `sampled_accounts` | sum(len(getTokenAccounts.result.token_accounts)) | 3000 | helius-004, helius-005, helius-006 |
| `sampled_owners` | count(distinct owner) | 2986 | helius-004, helius-005, helius-006 |
| `sampled_cover` | sum(amount)/10^decimals / getTokenSupply.uiAmount | 0.2% | helius-004, helius-005, helius-006, helius-007 |
| `top1_share` | owners[0].amt / sum(owners) | 71.29% | helius-004, helius-005, helius-006 |
| `top10_share` | sum(owners[0:10]) / sum(owners) | 91.66% | helius-004, helius-005, helius-006 |
| `top10_of_supply` | sum(owners[0:10])/10^decimals / totalSupply | 0.22% | helius-004, helius-005, helius-006, helius-007 |
| `owners_for_half` | count of top owners until cumulative >= 50% | 1 | helius-004, helius-005, helius-006 |

## What this memo does not say

It does not forecast. Nothing here is a price target.
It does not audit the contract source; it reads the mint account and the market data the API returns.
Where a figure is missing, the endpoint did not return it for this token. The memo reports the gap rather than filling it.
