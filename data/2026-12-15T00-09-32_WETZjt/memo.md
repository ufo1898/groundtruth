# HumidiFi (WET)

Run `2026-12-15T00-09-32_WETZjt` · 8 sourced responses · written 2026-12-15T00:11:05.369Z

Every figure below carries a bracketed id. Id `[n]` resolves in `provenance.json` to one HTTP call: its URL, its parameters, the moment it was made, the response status and a sha256 of the exact bytes used. Nothing in this memo was written from memory.

**Risk read: LOW (20/100)** [holder_concentration]

## Identity

- **Token:** HumidiFi (WET)[coingecko-001]
- **Chain:** solana[coingecko-001]
- **Contract:** WETZjtprkDMCcUxPi9PfWnowMRZkiGGHDb9rABuRZ2U[coingecko-001]
- **Categories:** Decentralized Exchange (DEX), Decentralized Finance (DeFi), Automated Market Maker (AMM), Solana Ecosystem[coingecko-001]
- **Decimals:** 6[helius-003]

## Market

- **Price:** $0.03[coingecko-001]
- **Market cap:** $7.84M[coingecko-001]
- **Fully diluted valuation:** $34.09M[coingecko-001]
- **24h volume:** $5.74M[coingecko-001]
- **Turnover (volume / market cap):** 73.20%[coingecko-001]
- **24h change:** 5.93%[coingecko-001]
- **7d change:** 12.59%[coingecko-001]
- **30d change:** -10.15%[coingecko-001]
- **All-time high:** $0.33[coingecko-001]
- **Drawdown from ATH:** -89.77%[coingecko-001]
- **Circulating supply:** 230.00M[coingecko-001]
- **Total supply:** 1.00B[coingecko-001]
- **Float:** 23.00%[coingecko-001]

## On chain

- **On-chain supply:** 1000.00M[helius-003]
- **Mint authority:** revoked[helius-003]
- **Freeze authority:** revoked[helius-003]
- **Largest account share:** 32.66%[helius-004][helius-005][helius-006]
- **Top 10 share of sampled balances:** 97.54%[helius-004][helius-005][helius-006]
- **Top 10 share of total supply:** 95.55%[helius-004][helius-005][helius-006][helius-007]

Holder figures come from 3000 token accounts returned by DAS `getTokenAccounts`, aggregated by owner. That endpoint returns accounts in address order, not balance order, so the shares below describe the sample; `top 10 share of total supply` is the figure to read for concentration, and `share of supply covered by sample` tells you how much of the ledger the sample actually saw.

## Price behaviour

- **Observations in window:** 31[coingecko-002]
- **First close in window:** $0.04[coingecko-002]
- **Last close in window:** $0.03[coingecko-002]
- **Return over window:** -9.16%[coingecko-002]
- **Daily volatility:** 5.93%[coingecko-002]
- **Annualised volatility:** 113.4%[coingecko-002]
- **Up days:** 53.3%[coingecko-002]
- **Max drawdown:** -31.32%[coingecko-002]
- **Volume trend (last third vs first third):** 181.5%[coingecko-002]

## Why the risk score is what it is

- **+20** `holder_concentration` — Top 10 accounts hold more than half of supply. 95.55%[helius-004][helius-005][helius-006][helius-007]

## Comparable movers

| coin | 24h | 7d | vs subject 7d |
|---|---|---|---|
| Bitcoin (BTC) | -3.95% | -4.15% | 5.01pp [coingecko-008] |
| Solana (SOL) | -2.78% | -5.67% | 3.49pp [coingecko-008] |

## How each derived figure was computed

| fact | formula | value | record |
|---|---|---|---|
| `turnover` | total_volume.usd / market_cap.usd | 73.20% | coingecko-001 |
| `chg_24h` | price_change_percentage_24h | 5.93% | coingecko-001 |
| `chg_7d` | price_change_percentage_7d | 12.59% | coingecko-001 |
| `chg_30d` | price_change_percentage_30d | -10.15% | coingecko-001 |
| `from_ath` | current_price.usd / ath.usd - 1 | -89.77% | coingecko-001 |
| `float` | circulating_supply / total_supply | 23.00% | coingecko-001 |
| `chart_points` | length(prices) | 31 | coingecko-002 |
| `chart_first` | prices[0][1] | $0.04 | coingecko-002 |
| `chart_last` | prices[n-1][1] | $0.03 | coingecko-002 |
| `chart_ret` | prices[n-1][1] / prices[0][1] - 1 | -9.16% | coingecko-002 |
| `volatility` | stdev(ln(P_t/P_t-1)) | 5.93% | coingecko-002 |
| `ann_vol` | stdev * sqrt(365) | 113.4% | coingecko-002 |
| `up_days` | count(r>0) / count(r) | 53.3% | coingecko-002 |
| `mdd` | min(P_t / max(P_0..P_t) - 1) | -31.32% | coingecko-002 |
| `vol_trend` | mean(vol[-k:]) / mean(vol[:k]) - 1 | 181.5% | coingecko-002 |
| `mint_authority` | data.parsed.info.mintAuthority | revoked | helius-003 |
| `freeze_authority` | data.parsed.info.freezeAuthority | revoked | helius-003 |
| `chain_supply` | supply / 10^decimals | 1000.00M | helius-003 |
| `sampled_accounts` | sum(len(getTokenAccounts.result.token_accounts)) | 3000 | helius-004, helius-005, helius-006 |
| `sampled_owners` | count(distinct owner) | 2949 | helius-004, helius-005, helius-006 |
| `sampled_cover` | sum(amount)/10^decimals / getTokenSupply.uiAmount | 98.0% | helius-004, helius-005, helius-006, helius-007 |
| `top1_share` | owners[0].amt / sum(owners) | 32.66% | helius-004, helius-005, helius-006 |
| `top10_share` | sum(owners[0:10]) / sum(owners) | 97.54% | helius-004, helius-005, helius-006 |
| `top10_of_supply` | sum(owners[0:10])/10^decimals / totalSupply | 95.55% | helius-004, helius-005, helius-006, helius-007 |
| `owners_for_half` | count of top owners until cumulative >= 50% | 2 | helius-004, helius-005, helius-006 |

## What this memo does not say

It does not forecast. Nothing here is a price target.
It does not audit the contract source; it reads the mint account and the market data the API returns.
Where a figure is missing, the endpoint did not return it for this token. The memo reports the gap rather than filling it.
