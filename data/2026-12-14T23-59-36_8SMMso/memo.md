# RHEA (RHEA)

Run `2026-12-14T23-59-36_8SMMso` · 7 sourced responses · written 2026-12-15T00:01:26.306Z

Every figure below carries a bracketed id. Id `[n]` resolves in `provenance.json` to one HTTP call: its URL, its parameters, the moment it was made, the response status and a sha256 of the exact bytes used. Nothing in this memo was written from memory.

**Risk read: LOW (25/100)** [mint_authority_live]

## Identity

- **Token:** RHEA (RHEA)[coingecko-001]
- **Chain:** solana[coingecko-001]
- **Contract:** 8SMMso8Muv8d6i4WmMDthKt6TN1ysN6937sx3DKLXZqB[coingecko-001]
- **Categories:** Decentralized Exchange (DEX), Exchange-based Tokens, Decentralized Finance (DeFi), BNB Chain Ecosystem[coingecko-001]
- **Decimals:** 9[helius-003]

## Market

- **Price:** $0.02[coingecko-001]
- **Market cap:** $8.79M[coingecko-001]
- **Fully diluted valuation:** $21.33M[coingecko-001]
- **24h volume:** $353.94K[coingecko-001]
- **Turnover (volume / market cap):** 4.03%[coingecko-001]
- **24h change:** -4.72%[coingecko-001]
- **7d change:** -16.97%[coingecko-001]
- **30d change:** -31.56%[coingecko-001]
- **All-time high:** $0.20[coingecko-001]
- **Drawdown from ATH:** -89.32%[coingecko-001]
- **Circulating supply:** 411.76M[coingecko-001]
- **Total supply:** 998.98M[coingecko-001]
- **Float:** 41.22%[coingecko-001]

## On chain

- **On-chain supply:** 11.20M[helius-003]
- **Mint authority:** FvULawNPGBbuwYus74ECaQoV1oH9Tk6XPN7VPN51NYds[helius-003]
- **Freeze authority:** revoked[helius-003]
- **Largest account share:** 8.17%[helius-004][helius-005]
- **Top 10 share of sampled balances:** 35.32%[helius-004][helius-005]
- **Top 10 share of total supply:** 35.32%[helius-004][helius-005][helius-006]

Holder figures come from 1089 token accounts returned by DAS `getTokenAccounts`, aggregated by owner. That endpoint returns accounts in address order, not balance order, so the shares below describe the sample; `top 10 share of total supply` is the figure to read for concentration, and `share of supply covered by sample` tells you how much of the ledger the sample actually saw.

## Price behaviour

- **Observations in window:** 30[coingecko-002]
- **First close in window:** $0.03[coingecko-002]
- **Last close in window:** $0.02[coingecko-002]
- **Return over window:** -35.91%[coingecko-002]
- **Daily volatility:** 6.45%[coingecko-002]
- **Annualised volatility:** 123.2%[coingecko-002]
- **Up days:** 41.4%[coingecko-002]
- **Max drawdown:** -36.90%[coingecko-002]
- **Volume trend (last third vs first third):** -3.1%[coingecko-002]

## Why the risk score is what it is

- **+25** `mint_authority_live` — Mint authority is still held by a wallet, so supply can be inflated. FvULawNPGBbuwYus74ECaQoV1oH9Tk6XPN7VPN51NYds[helius-003]

## Comparable movers

| coin | 24h | 7d | vs subject 7d |
|---|---|---|---|
| Bitcoin (BTC) | -3.92% | -4.15% | 31.77pp [coingecko-007] |
| Solana (SOL) | -2.70% | -5.67% | 30.24pp [coingecko-007] |

## How each derived figure was computed

| fact | formula | value | record |
|---|---|---|---|
| `turnover` | total_volume.usd / market_cap.usd | 4.03% | coingecko-001 |
| `chg_24h` | price_change_percentage_24h | -4.72% | coingecko-001 |
| `chg_7d` | price_change_percentage_7d | -16.97% | coingecko-001 |
| `chg_30d` | price_change_percentage_30d | -31.56% | coingecko-001 |
| `from_ath` | current_price.usd / ath.usd - 1 | -89.32% | coingecko-001 |
| `float` | circulating_supply / total_supply | 41.22% | coingecko-001 |
| `chart_points` | length(prices) | 30 | coingecko-002 |
| `chart_first` | prices[0][1] | $0.03 | coingecko-002 |
| `chart_last` | prices[n-1][1] | $0.02 | coingecko-002 |
| `chart_ret` | prices[n-1][1] / prices[0][1] - 1 | -35.91% | coingecko-002 |
| `volatility` | stdev(ln(P_t/P_t-1)) | 6.45% | coingecko-002 |
| `ann_vol` | stdev * sqrt(365) | 123.2% | coingecko-002 |
| `up_days` | count(r>0) / count(r) | 41.4% | coingecko-002 |
| `mdd` | min(P_t / max(P_0..P_t) - 1) | -36.90% | coingecko-002 |
| `vol_trend` | mean(vol[-k:]) / mean(vol[:k]) - 1 | -3.1% | coingecko-002 |
| `mint_authority` | data.parsed.info.mintAuthority | FvULawNPGBbuwYus74ECaQoV1oH9Tk6XPN7VPN51NYds | helius-003 |
| `freeze_authority` | data.parsed.info.freezeAuthority | revoked | helius-003 |
| `chain_supply` | supply / 10^decimals | 11.20M | helius-003 |
| `sampled_accounts` | sum(len(getTokenAccounts.result.token_accounts)) | 1089 | helius-004, helius-005 |
| `sampled_owners` | count(distinct owner) | 1077 | helius-004, helius-005 |
| `sampled_cover` | sum(amount)/10^decimals / getTokenSupply.uiAmount | 100.0% | helius-004, helius-005, helius-006 |
| `top1_share` | owners[0].amt / sum(owners) | 8.17% | helius-004, helius-005 |
| `top10_share` | sum(owners[0:10]) / sum(owners) | 35.32% | helius-004, helius-005 |
| `top10_of_supply` | sum(owners[0:10])/10^decimals / totalSupply | 35.32% | helius-004, helius-005, helius-006 |
| `owners_for_half` | count of top owners until cumulative >= 50% | 25 | helius-004, helius-005 |

## What this memo does not say

It does not forecast. Nothing here is a price target.
It does not audit the contract source; it reads the mint account and the market data the API returns.
Where a figure is missing, the endpoint did not return it for this token. The memo reports the gap rather than filling it.
