# pippin (PIPPIN)

Run `2026-12-14T23-53-48_Dfh5Dz` · 8 sourced responses · written 2026-12-14T23:54:16.972Z

Every figure below carries a bracketed id. Id `[n]` resolves in `provenance.json` to one HTTP call: its URL, its parameters, the moment it was made, the response status and a sha256 of the exact bytes used. Nothing in this memo was written from memory.

**Risk read: LOW (5/100)** [high_volatility]

## Identity

- **Token:** pippin (PIPPIN)[coingecko-001]
- **Chain:** solana[coingecko-001]
- **Contract:** Dfh5DzRgSvvCFDoYc2ciTkMrbDfRKybA4SoFbPmApump[coingecko-001]
- **Categories:** Artificial Intelligence (AI), Infrastructure, Solana Ecosystem, Meme[coingecko-001]
- **Decimals:** 6[helius-003]

## Market

- **Price:** $0.009060[coingecko-001]
- **Market cap:** $9.06M[coingecko-001]
- **Fully diluted valuation:** $9.06M[coingecko-001]
- **24h volume:** $1.42M[coingecko-001]
- **Turnover (volume / market cap):** 15.69%[coingecko-001]
- **24h change:** -5.66%[coingecko-001]
- **7d change:** -11.48%[coingecko-001]
- **30d change:** -16.07%[coingecko-001]
- **All-time high:** $0.90[coingecko-001]
- **Drawdown from ATH:** -98.99%[coingecko-001]
- **Circulating supply:** 999.93M[coingecko-001]
- **Total supply:** 999.93M[coingecko-001]
- **Float:** 100.00%[coingecko-001]

## On chain

- **On-chain supply:** 999.93M[helius-003]
- **Mint authority:** revoked[helius-003]
- **Freeze authority:** revoked[helius-003]
- **Largest account share:** 56.55%[helius-004][helius-005][helius-006]
- **Top 10 share of sampled balances:** 90.40%[helius-004][helius-005][helius-006]
- **Top 10 share of total supply:** 3.53%[helius-004][helius-005][helius-006][helius-007]

Holder figures come from 3000 token accounts returned by DAS `getTokenAccounts`, aggregated by owner. That endpoint returns accounts in address order, not balance order, so the shares below describe the sample; `top 10 share of total supply` is the figure to read for concentration, and `share of supply covered by sample` tells you how much of the ledger the sample actually saw.

## Price behaviour

- **Observations in window:** 31[coingecko-002]
- **First close in window:** $0.01[coingecko-002]
- **Last close in window:** $0.009074[coingecko-002]
- **Return over window:** -17.88%[coingecko-002]
- **Daily volatility:** 11.73%[coingecko-002]
- **Annualised volatility:** 224.2%[coingecko-002]
- **Up days:** 40.0%[coingecko-002]
- **Max drawdown:** -54.83%[coingecko-002]
- **Volume trend (last third vs first third):** -74.7%[coingecko-002]

## Why the risk score is what it is

- **+5** `high_volatility` — Annualised volatility above 200%. 224.2%[coingecko-002]

## Comparable movers

| coin | 24h | 7d | vs subject 7d |
|---|---|---|---|
| Bitcoin (BTC) | -3.90% | -5.09% | 12.78pp [coingecko-008] |
| Solana (SOL) | -2.81% | -7.13% | 10.74pp [coingecko-008] |

## How each derived figure was computed

| fact | formula | value | record |
|---|---|---|---|
| `turnover` | total_volume.usd / market_cap.usd | 15.69% | coingecko-001 |
| `chg_24h` | price_change_percentage_24h | -5.66% | coingecko-001 |
| `chg_7d` | price_change_percentage_7d | -11.48% | coingecko-001 |
| `chg_30d` | price_change_percentage_30d | -16.07% | coingecko-001 |
| `from_ath` | current_price.usd / ath.usd - 1 | -98.99% | coingecko-001 |
| `float` | circulating_supply / total_supply | 100.00% | coingecko-001 |
| `chart_points` | length(prices) | 31 | coingecko-002 |
| `chart_first` | prices[0][1] | $0.01 | coingecko-002 |
| `chart_last` | prices[n-1][1] | $0.009074 | coingecko-002 |
| `chart_ret` | prices[n-1][1] / prices[0][1] - 1 | -17.88% | coingecko-002 |
| `volatility` | stdev(ln(P_t/P_t-1)) | 11.73% | coingecko-002 |
| `ann_vol` | stdev * sqrt(365) | 224.2% | coingecko-002 |
| `up_days` | count(r>0) / count(r) | 40.0% | coingecko-002 |
| `mdd` | min(P_t / max(P_0..P_t) - 1) | -54.83% | coingecko-002 |
| `vol_trend` | mean(vol[-k:]) / mean(vol[:k]) - 1 | -74.7% | coingecko-002 |
| `mint_authority` | data.parsed.info.mintAuthority | revoked | helius-003 |
| `freeze_authority` | data.parsed.info.freezeAuthority | revoked | helius-003 |
| `chain_supply` | supply / 10^decimals | 999.93M | helius-003 |
| `sampled_accounts` | sum(len(getTokenAccounts.result.token_accounts)) | 3000 | helius-004, helius-005, helius-006 |
| `sampled_owners` | count(distinct owner) | 2990 | helius-004, helius-005, helius-006 |
| `sampled_cover` | sum(amount)/10^decimals / getTokenSupply.uiAmount | 3.9% | helius-004, helius-005, helius-006, helius-007 |
| `top1_share` | owners[0].amt / sum(owners) | 56.55% | helius-004, helius-005, helius-006 |
| `top10_share` | sum(owners[0:10]) / sum(owners) | 90.40% | helius-004, helius-005, helius-006 |
| `top10_of_supply` | sum(owners[0:10])/10^decimals / totalSupply | 3.53% | helius-004, helius-005, helius-006, helius-007 |
| `owners_for_half` | count of top owners until cumulative >= 50% | 1 | helius-004, helius-005, helius-006 |

## What this memo does not say

It does not forecast. Nothing here is a price target.
It does not audit the contract source; it reads the mint account and the market data the API returns.
Where a figure is missing, the endpoint did not return it for this token. The memo reports the gap rather than filling it.
