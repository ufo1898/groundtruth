# Wormhole (W)

Run `2026-12-14T04-11-55_85VBFQ` · 8 sourced responses · written 2026-12-14T04:12:14.679Z

Every figure below carries a bracketed id. Id `[n]` resolves in `provenance.json` to one HTTP call: its URL, its parameters, the moment it was made, the response status and a sha256 of the exact bytes used. Nothing in this memo was written from memory.

**Risk read: LOW (0/100)** 

## Identity

- **Token:** Wormhole (W)[coingecko-001]
- **Chain:** solana[coingecko-001]
- **Contract:** 85VBFQZC9TZkfaptBWjvUw7YbZjy52A6mjtPGjstQAmQ[coingecko-001]
- **Categories:** Solana Ecosystem, Arbitrum Ecosystem, Ethereum Ecosystem, Interoperability[coingecko-001]
- **Decimals:** 6[helius-003]

## Market

- **Price:** $0.007073[coingecko-001]
- **Market cap:** $49.10M[coingecko-001]
- **Fully diluted valuation:** $70.73M[coingecko-001]
- **24h volume:** $6.72M[coingecko-001]
- **Turnover (volume / market cap):** 13.68%[coingecko-001]
- **24h change:** 0.32%[coingecko-001]
- **7d change:** -11.14%[coingecko-001]
- **30d change:** -26.36%[coingecko-001]
- **All-time high:** $1.66[coingecko-001]
- **Drawdown from ATH:** -99.57%[coingecko-001]
- **Circulating supply:** 6.94B[coingecko-001]
- **Total supply:** 10.00B[coingecko-001]
- **Float:** 69.42%[coingecko-001]

## On chain

- **On-chain supply:** 10.00B[helius-003]
- **Mint authority:** revoked[helius-003]
- **Freeze authority:** revoked[helius-003]
- **Largest account share:** 27.42%[helius-004][helius-005][helius-006]
- **Top 10 share of sampled balances:** 92.34%[helius-004][helius-005][helius-006]
- **Top 10 share of total supply:** 2.03%[helius-004][helius-005][helius-006][helius-007]

Holder figures come from 3000 token accounts returned by DAS `getTokenAccounts`, aggregated by owner. That endpoint returns accounts in address order, not balance order, so the shares below describe the sample; `top 10 share of total supply` is the figure to read for concentration, and `share of supply covered by sample` tells you how much of the ledger the sample actually saw.

## Price behaviour

- **Observations in window:** 31[coingecko-002]
- **First close in window:** $0.008722[coingecko-002]
- **Last close in window:** $0.007076[coingecko-002]
- **Return over window:** -18.87%[coingecko-002]
- **Daily volatility:** 6.22%[coingecko-002]
- **Annualised volatility:** 118.9%[coingecko-002]
- **Up days:** 43.3%[coingecko-002]
- **Max drawdown:** -25.51%[coingecko-002]
- **Volume trend (last third vs first third):** -31.2%[coingecko-002]

## Why the risk score is what it is

- No rule fired. That is not a clean bill of health: it means the data this run collected did not trigger one.

## Comparable movers

| coin | 24h | 7d | vs subject 7d |
|---|---|---|---|
| Bitcoin (BTC) | -1.18% | 0.41% | 19.28pp [coingecko-008] |
| Solana (SOL) | 0.16% | -6.40% | 12.47pp [coingecko-008] |

## How each derived figure was computed

| fact | formula | value | record |
|---|---|---|---|
| `turnover` | total_volume.usd / market_cap.usd | 13.68% | coingecko-001 |
| `chg_24h` | price_change_percentage_24h | 0.32% | coingecko-001 |
| `chg_7d` | price_change_percentage_7d | -11.14% | coingecko-001 |
| `chg_30d` | price_change_percentage_30d | -26.36% | coingecko-001 |
| `from_ath` | current_price.usd / ath.usd - 1 | -99.57% | coingecko-001 |
| `float` | circulating_supply / total_supply | 69.42% | coingecko-001 |
| `chart_points` | length(prices) | 31 | coingecko-002 |
| `chart_first` | prices[0][1] | $0.008722 | coingecko-002 |
| `chart_last` | prices[n-1][1] | $0.007076 | coingecko-002 |
| `chart_ret` | prices[n-1][1] / prices[0][1] - 1 | -18.87% | coingecko-002 |
| `volatility` | stdev(ln(P_t/P_t-1)) | 6.22% | coingecko-002 |
| `ann_vol` | stdev * sqrt(365) | 118.9% | coingecko-002 |
| `up_days` | count(r>0) / count(r) | 43.3% | coingecko-002 |
| `mdd` | min(P_t / max(P_0..P_t) - 1) | -25.51% | coingecko-002 |
| `vol_trend` | mean(vol[-k:]) / mean(vol[:k]) - 1 | -31.2% | coingecko-002 |
| `mint_authority` | data.parsed.info.mintAuthority | revoked | helius-003 |
| `freeze_authority` | data.parsed.info.freezeAuthority | revoked | helius-003 |
| `chain_supply` | supply / 10^decimals | 10.00B | helius-003 |
| `sampled_accounts` | sum(len(getTokenAccounts.result.token_accounts)) | 3000 | helius-004, helius-005, helius-006 |
| `sampled_owners` | count(distinct owner) | 2994 | helius-004, helius-005, helius-006 |
| `sampled_cover` | sum(amount)/10^decimals / getTokenSupply.uiAmount | 2.2% | helius-004, helius-005, helius-006, helius-007 |
| `top1_share` | owners[0].amt / sum(owners) | 27.42% | helius-004, helius-005, helius-006 |
| `top10_share` | sum(owners[0:10]) / sum(owners) | 92.34% | helius-004, helius-005, helius-006 |
| `top10_of_supply` | sum(owners[0:10])/10^decimals / totalSupply | 2.03% | helius-004, helius-005, helius-006, helius-007 |
| `owners_for_half` | count of top owners until cumulative >= 50% | 2 | helius-004, helius-005, helius-006 |

## What this memo does not say

It does not forecast. Nothing here is a price target.
It does not audit the contract source; it reads the mint account and the market data the API returns.
Where a figure is missing, the endpoint did not return it for this token. The memo reports the gap rather than filling it.
