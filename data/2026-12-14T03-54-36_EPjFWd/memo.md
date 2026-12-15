# USDC (USDC)

Run `2026-12-14T03-54-36_EPjFWd` · 8 sourced responses · written 2026-12-14T03:55:03.948Z

Every figure below carries a bracketed id. Id `[n]` resolves in `provenance.json` to one HTTP call: its URL, its parameters, the moment it was made, the response status and a sha256 of the exact bytes used. Nothing in this memo was written from memory.

**Risk read: ELEVATED (50/100)** [freeze_authority_live][mint_authority_live]

## Identity

- **Token:** USDC (USDC)[coingecko-001]
- **Chain:** solana[coingecko-001]
- **Contract:** EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v[coingecko-001]
- **Categories:** Stablecoins, USD Stablecoin, Solana Ecosystem, Avalanche Ecosystem[coingecko-001]
- **Decimals:** 6[helius-003]

## Market

- **Price:** $1.00[coingecko-001]
- **Market cap:** $69.67B[coingecko-001]
- **Fully diluted valuation:** $69.68B[coingecko-001]
- **24h volume:** $6.13B[coingecko-001]
- **Turnover (volume / market cap):** 8.80%[coingecko-001]
- **24h change:** -0.01%[coingecko-001]
- **7d change:** -0.00%[coingecko-001]
- **30d change:** 0.02%[coingecko-001]
- **All-time high:** $1.04[coingecko-001]
- **Drawdown from ATH:** -4.15%[coingecko-001]
- **Circulating supply:** 69.69B[coingecko-001]
- **Total supply:** 69.70B[coingecko-001]
- **Float:** 99.99%[coingecko-001]

## On chain

- **On-chain supply:** 8.46B[helius-003]
- **Mint authority:** BJE5MMbqXjVwjAF7oxwPYXnTXDyspzZyt4vwenNw5ruG[helius-003]
- **Freeze authority:** 7dGbd2QZcCKcTndnHcTL8q7SMVXAkp688NTQYwrRCrar[helius-003]
- **Largest account share:** 41.36%[helius-004][helius-005][helius-006]
- **Top 10 share of sampled balances:** 94.74%[helius-004][helius-005][helius-006]
- **Top 10 share of total supply:** 0.02%[helius-004][helius-005][helius-006][helius-007]

Holder figures come from 3000 token accounts returned by DAS `getTokenAccounts`, aggregated by owner. That endpoint returns accounts in address order, not balance order, so the shares below describe the sample; `top 10 share of total supply` is the figure to read for concentration, and `share of supply covered by sample` tells you how much of the ledger the sample actually saw.

## Price behaviour

- **Observations in window:** 31[coingecko-002]
- **First close in window:** $1.00[coingecko-002]
- **Last close in window:** $1.00[coingecko-002]
- **Return over window:** -0.01%[coingecko-002]
- **Daily volatility:** 0.02%[coingecko-002]
- **Annualised volatility:** 0.4%[coingecko-002]
- **Up days:** 46.7%[coingecko-002]
- **Max drawdown:** -0.06%[coingecko-002]
- **Volume trend (last third vs first third):** -8.3%[coingecko-002]

## Why the risk score is what it is

- **+25** `freeze_authority_live` — Freeze authority is still held by a wallet, so balances can be frozen. 7dGbd2QZcCKcTndnHcTL8q7SMVXAkp688NTQYwrRCrar[helius-003]
- **+25** `mint_authority_live` — Mint authority is still held by a wallet, so supply can be inflated. BJE5MMbqXjVwjAF7oxwPYXnTXDyspzZyt4vwenNw5ruG[helius-003]

## Comparable movers

| coin | 24h | 7d | vs subject 7d |
|---|---|---|---|
| Bitcoin (BTC) | -1.01% | 2.35% | 2.36pp [coingecko-008] |
| Solana (SOL) | 0.43% | -5.41% | -5.40pp [coingecko-008] |

## How each derived figure was computed

| fact | formula | value | record |
|---|---|---|---|
| `turnover` | total_volume.usd / market_cap.usd | 8.80% | coingecko-001 |
| `chg_24h` | price_change_percentage_24h | -0.01% | coingecko-001 |
| `chg_7d` | price_change_percentage_7d | -0.00% | coingecko-001 |
| `chg_30d` | price_change_percentage_30d | 0.02% | coingecko-001 |
| `from_ath` | current_price.usd / ath.usd - 1 | -4.15% | coingecko-001 |
| `float` | circulating_supply / total_supply | 99.99% | coingecko-001 |
| `chart_points` | length(prices) | 31 | coingecko-002 |
| `chart_first` | prices[0][1] | $1.00 | coingecko-002 |
| `chart_last` | prices[n-1][1] | $1.00 | coingecko-002 |
| `chart_ret` | prices[n-1][1] / prices[0][1] - 1 | -0.01% | coingecko-002 |
| `volatility` | stdev(ln(P_t/P_t-1)) | 0.02% | coingecko-002 |
| `ann_vol` | stdev * sqrt(365) | 0.4% | coingecko-002 |
| `up_days` | count(r>0) / count(r) | 46.7% | coingecko-002 |
| `mdd` | min(P_t / max(P_0..P_t) - 1) | -0.06% | coingecko-002 |
| `vol_trend` | mean(vol[-k:]) / mean(vol[:k]) - 1 | -8.3% | coingecko-002 |
| `mint_authority` | data.parsed.info.mintAuthority | BJE5MMbqXjVwjAF7oxwPYXnTXDyspzZyt4vwenNw5ruG | helius-003 |
| `freeze_authority` | data.parsed.info.freezeAuthority | 7dGbd2QZcCKcTndnHcTL8q7SMVXAkp688NTQYwrRCrar | helius-003 |
| `chain_supply` | supply / 10^decimals | 8.46B | helius-003 |
| `sampled_accounts` | sum(len(getTokenAccounts.result.token_accounts)) | 3000 | helius-004, helius-005, helius-006 |
| `sampled_owners` | count(distinct owner) | 2934 | helius-004, helius-005, helius-006 |
| `sampled_cover` | sum(amount)/10^decimals / getTokenSupply.uiAmount | <0.1% | helius-004, helius-005, helius-006, helius-007 |
| `top1_share` | owners[0].amt / sum(owners) | 41.36% | helius-004, helius-005, helius-006 |
| `top10_share` | sum(owners[0:10]) / sum(owners) | 94.74% | helius-004, helius-005, helius-006 |
| `top10_of_supply` | sum(owners[0:10])/10^decimals / totalSupply | 0.02% | helius-004, helius-005, helius-006, helius-007 |
| `owners_for_half` | count of top owners until cumulative >= 50% | 2 | helius-004, helius-005, helius-006 |

## What this memo does not say

It does not forecast. Nothing here is a price target.
It does not audit the contract source; it reads the mint account and the market data the API returns.
Where a figure is missing, the endpoint did not return it for this token. The memo reports the gap rather than filling it.
