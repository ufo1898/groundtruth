# ChainGPT (CGPT)

Run `2026-12-14T23-52-23_CCDfDX` · 8 sourced responses · written 2026-12-14T23:53:48.529Z

Every figure below carries a bracketed id. Id `[n]` resolves in `provenance.json` to one HTTP call: its URL, its parameters, the moment it was made, the response status and a sha256 of the exact bytes used. Nothing in this memo was written from memory.

**Risk read: HIGH (70/100)** [freeze_authority_live][mint_authority_live][holder_concentration]

## Identity

- **Token:** ChainGPT (CGPT)[coingecko-001]
- **Chain:** solana[coingecko-001]
- **Contract:** CCDfDXZxzZtkZLuhY48gyKdXc5KywqpR8xEVHHh8ck1G[coingecko-001]
- **Categories:** Artificial Intelligence (AI), Smart Contract Platform, Analytics, NFT[coingecko-001]
- **Decimals:** 9[helius-003]

## Market

- **Price:** $0.009752[coingecko-001]
- **Market cap:** $9.10M[coingecko-001]
- **Fully diluted valuation:** $9.73M[coingecko-001]
- **24h volume:** $1.10M[coingecko-001]
- **Turnover (volume / market cap):** 12.14%[coingecko-001]
- **24h change:** -2.97%[coingecko-001]
- **7d change:** -6.88%[coingecko-001]
- **30d change:** -34.07%[coingecko-001]
- **All-time high:** $0.56[coingecko-001]
- **Drawdown from ATH:** -98.25%[coingecko-001]
- **Circulating supply:** 933.04M[coingecko-001]
- **Total supply:** 997.77M[coingecko-001]
- **Float:** 93.51%[coingecko-001]

## On chain

- **On-chain supply:** 12.72M[helius-003]
- **Mint authority:** 2NHAbTzjetYBqAcBhSPWLPcjgUpcJ2XJzZUPCNbtf3oq[helius-003]
- **Freeze authority:** 2NHAbTzjetYBqAcBhSPWLPcjgUpcJ2XJzZUPCNbtf3oq[helius-003]
- **Largest account share:** 28.88%[helius-004][helius-005][helius-006]
- **Top 10 share of sampled balances:** 86.34%[helius-004][helius-005][helius-006]
- **Top 10 share of total supply:** 85.44%[helius-004][helius-005][helius-006][helius-007]

Holder figures come from 3000 token accounts returned by DAS `getTokenAccounts`, aggregated by owner. That endpoint returns accounts in address order, not balance order, so the shares below describe the sample; `top 10 share of total supply` is the figure to read for concentration, and `share of supply covered by sample` tells you how much of the ledger the sample actually saw.

## Price behaviour

- **Observations in window:** 31[coingecko-002]
- **First close in window:** $0.02[coingecko-002]
- **Last close in window:** $0.009744[coingecko-002]
- **Return over window:** -35.32%[coingecko-002]
- **Daily volatility:** 5.25%[coingecko-002]
- **Annualised volatility:** 100.3%[coingecko-002]
- **Up days:** 40.0%[coingecko-002]
- **Max drawdown:** -38.75%[coingecko-002]
- **Volume trend (last third vs first third):** 0.2%[coingecko-002]

## Why the risk score is what it is

- **+25** `freeze_authority_live` — Freeze authority is still held by a wallet, so balances can be frozen. 2NHAbTzjetYBqAcBhSPWLPcjgUpcJ2XJzZUPCNbtf3oq[helius-003]
- **+25** `mint_authority_live` — Mint authority is still held by a wallet, so supply can be inflated. 2NHAbTzjetYBqAcBhSPWLPcjgUpcJ2XJzZUPCNbtf3oq[helius-003]
- **+20** `holder_concentration` — Top 10 accounts hold more than half of supply. 85.44%[helius-004][helius-005][helius-006][helius-007]

## Comparable movers

| coin | 24h | 7d | vs subject 7d |
|---|---|---|---|
| Bitcoin (BTC) | -3.90% | -5.09% | 30.23pp [coingecko-008] |
| Solana (SOL) | -2.81% | -7.13% | 28.19pp [coingecko-008] |

## How each derived figure was computed

| fact | formula | value | record |
|---|---|---|---|
| `turnover` | total_volume.usd / market_cap.usd | 12.14% | coingecko-001 |
| `chg_24h` | price_change_percentage_24h | -2.97% | coingecko-001 |
| `chg_7d` | price_change_percentage_7d | -6.88% | coingecko-001 |
| `chg_30d` | price_change_percentage_30d | -34.07% | coingecko-001 |
| `from_ath` | current_price.usd / ath.usd - 1 | -98.25% | coingecko-001 |
| `float` | circulating_supply / total_supply | 93.51% | coingecko-001 |
| `chart_points` | length(prices) | 31 | coingecko-002 |
| `chart_first` | prices[0][1] | $0.02 | coingecko-002 |
| `chart_last` | prices[n-1][1] | $0.009744 | coingecko-002 |
| `chart_ret` | prices[n-1][1] / prices[0][1] - 1 | -35.32% | coingecko-002 |
| `volatility` | stdev(ln(P_t/P_t-1)) | 5.25% | coingecko-002 |
| `ann_vol` | stdev * sqrt(365) | 100.3% | coingecko-002 |
| `up_days` | count(r>0) / count(r) | 40.0% | coingecko-002 |
| `mdd` | min(P_t / max(P_0..P_t) - 1) | -38.75% | coingecko-002 |
| `vol_trend` | mean(vol[-k:]) / mean(vol[:k]) - 1 | 0.2% | coingecko-002 |
| `mint_authority` | data.parsed.info.mintAuthority | 2NHAbTzjetYBqAcBhSPWLPcjgUpcJ2XJzZUPCNbtf3oq | helius-003 |
| `freeze_authority` | data.parsed.info.freezeAuthority | 2NHAbTzjetYBqAcBhSPWLPcjgUpcJ2XJzZUPCNbtf3oq | helius-003 |
| `chain_supply` | supply / 10^decimals | 12.72M | helius-003 |
| `sampled_accounts` | sum(len(getTokenAccounts.result.token_accounts)) | 3000 | helius-004, helius-005, helius-006 |
| `sampled_owners` | count(distinct owner) | 2998 | helius-004, helius-005, helius-006 |
| `sampled_cover` | sum(amount)/10^decimals / getTokenSupply.uiAmount | 99.0% | helius-004, helius-005, helius-006, helius-007 |
| `top1_share` | owners[0].amt / sum(owners) | 28.88% | helius-004, helius-005, helius-006 |
| `top10_share` | sum(owners[0:10]) / sum(owners) | 86.34% | helius-004, helius-005, helius-006 |
| `top10_of_supply` | sum(owners[0:10])/10^decimals / totalSupply | 85.44% | helius-004, helius-005, helius-006, helius-007 |
| `owners_for_half` | count of top owners until cumulative >= 50% | 2 | helius-004, helius-005, helius-006 |

## What this memo does not say

It does not forecast. Nothing here is a price target.
It does not audit the contract source; it reads the mint account and the market data the API returns.
Where a figure is missing, the endpoint did not return it for this token. The memo reports the gap rather than filling it.
