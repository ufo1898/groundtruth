# GRIFFAIN (GRIFFAIN)

Run `2026-12-15T00-07-42_KENJSU` · 8 sourced responses · written 2026-12-15T00:09:32.428Z

Every figure below carries a bracketed id. Id `[n]` resolves in `provenance.json` to one HTTP call: its URL, its parameters, the moment it was made, the response status and a sha256 of the exact bytes used. Nothing in this memo was written from memory.

**Risk read: LOW (0/100)** 

## Identity

- **Token:** GRIFFAIN (GRIFFAIN)[coingecko-001]
- **Chain:** solana[coingecko-001]
- **Contract:** KENJSUYLASHUMfHyy5o4Hp2FdNqZg1AsUPhfH2kYvEP[coingecko-001]
- **Categories:** Artificial Intelligence (AI), Solana Ecosystem, Meme, AI Meme[coingecko-001]
- **Decimals:** 6[helius-003]

## Market

- **Price:** $0.007822[coingecko-001]
- **Market cap:** $7.82M[coingecko-001]
- **Fully diluted valuation:** $7.82M[coingecko-001]
- **24h volume:** $2.48M[coingecko-001]
- **Turnover (volume / market cap):** 31.68%[coingecko-001]
- **24h change:** -6.36%[coingecko-001]
- **7d change:** -7.41%[coingecko-001]
- **30d change:** -14.63%[coingecko-001]
- **All-time high:** $0.62[coingecko-001]
- **Drawdown from ATH:** -98.75%[coingecko-001]
- **Circulating supply:** 999.84M[coingecko-001]
- **Total supply:** 999.84M[coingecko-001]
- **Float:** 100.00%[coingecko-001]

## On chain

- **On-chain supply:** 999.84M[helius-003]
- **Mint authority:** revoked[helius-003]
- **Freeze authority:** revoked[helius-003]
- **Largest account share:** 32.29%[helius-004][helius-005][helius-006]
- **Top 10 share of sampled balances:** 71.49%[helius-004][helius-005][helius-006]
- **Top 10 share of total supply:** 2.02%[helius-004][helius-005][helius-006][helius-007]

Holder figures come from 3000 token accounts returned by DAS `getTokenAccounts`, aggregated by owner. That endpoint returns accounts in address order, not balance order, so the shares below describe the sample; `top 10 share of total supply` is the figure to read for concentration, and `share of supply covered by sample` tells you how much of the ledger the sample actually saw.

## Price behaviour

- **Observations in window:** 31[coingecko-002]
- **First close in window:** $0.009490[coingecko-002]
- **Last close in window:** $0.007824[coingecko-002]
- **Return over window:** -17.56%[coingecko-002]
- **Daily volatility:** 7.17%[coingecko-002]
- **Annualised volatility:** 137.0%[coingecko-002]
- **Up days:** 63.3%[coingecko-002]
- **Max drawdown:** -31.15%[coingecko-002]
- **Volume trend (last third vs first third):** -3.2%[coingecko-002]

## Why the risk score is what it is

- No rule fired. That is not a clean bill of health: it means the data this run collected did not trigger one.

## Comparable movers

| coin | 24h | 7d | vs subject 7d |
|---|---|---|---|
| Bitcoin (BTC) | -3.96% | -4.15% | 13.41pp [coingecko-008] |
| Solana (SOL) | -2.82% | -5.67% | 11.89pp [coingecko-008] |

## How each derived figure was computed

| fact | formula | value | record |
|---|---|---|---|
| `turnover` | total_volume.usd / market_cap.usd | 31.68% | coingecko-001 |
| `chg_24h` | price_change_percentage_24h | -6.36% | coingecko-001 |
| `chg_7d` | price_change_percentage_7d | -7.41% | coingecko-001 |
| `chg_30d` | price_change_percentage_30d | -14.63% | coingecko-001 |
| `from_ath` | current_price.usd / ath.usd - 1 | -98.75% | coingecko-001 |
| `float` | circulating_supply / total_supply | 100.00% | coingecko-001 |
| `chart_points` | length(prices) | 31 | coingecko-002 |
| `chart_first` | prices[0][1] | $0.009490 | coingecko-002 |
| `chart_last` | prices[n-1][1] | $0.007824 | coingecko-002 |
| `chart_ret` | prices[n-1][1] / prices[0][1] - 1 | -17.56% | coingecko-002 |
| `volatility` | stdev(ln(P_t/P_t-1)) | 7.17% | coingecko-002 |
| `ann_vol` | stdev * sqrt(365) | 137.0% | coingecko-002 |
| `up_days` | count(r>0) / count(r) | 63.3% | coingecko-002 |
| `mdd` | min(P_t / max(P_0..P_t) - 1) | -31.15% | coingecko-002 |
| `vol_trend` | mean(vol[-k:]) / mean(vol[:k]) - 1 | -3.2% | coingecko-002 |
| `mint_authority` | data.parsed.info.mintAuthority | revoked | helius-003 |
| `freeze_authority` | data.parsed.info.freezeAuthority | revoked | helius-003 |
| `chain_supply` | supply / 10^decimals | 999.84M | helius-003 |
| `sampled_accounts` | sum(len(getTokenAccounts.result.token_accounts)) | 3000 | helius-004, helius-005, helius-006 |
| `sampled_owners` | count(distinct owner) | 2999 | helius-004, helius-005, helius-006 |
| `sampled_cover` | sum(amount)/10^decimals / getTokenSupply.uiAmount | 2.8% | helius-004, helius-005, helius-006, helius-007 |
| `top1_share` | owners[0].amt / sum(owners) | 32.29% | helius-004, helius-005, helius-006 |
| `top10_share` | sum(owners[0:10]) / sum(owners) | 71.49% | helius-004, helius-005, helius-006 |
| `top10_of_supply` | sum(owners[0:10])/10^decimals / totalSupply | 2.02% | helius-004, helius-005, helius-006, helius-007 |
| `owners_for_half` | count of top owners until cumulative >= 50% | 3 | helius-004, helius-005, helius-006 |

## What this memo does not say

It does not forecast. Nothing here is a price target.
It does not audit the contract source; it reads the mint account and the market data the API returns.
Where a figure is missing, the endpoint did not return it for this token. The memo reports the gap rather than filling it.
