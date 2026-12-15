# Marinade (MNDE)

Run `2026-12-14T04-06-40_MNDEFz` · 8 sourced responses · written 2026-12-14T04:08:11.216Z

Every figure below carries a bracketed id. Id `[n]` resolves in `provenance.json` to one HTTP call: its URL, its parameters, the moment it was made, the response status and a sha256 of the exact bytes used. Nothing in this memo was written from memory.

**Risk read: LOW (10/100)** [illiquid]

## Identity

- **Token:** Marinade (MNDE)[coingecko-001]
- **Chain:** solana[coingecko-001]
- **Contract:** MNDEFzGvMt87ueuHvVU9VcTqsAP5b3fTGPsHuuPA5ey[coingecko-001]
- **Categories:** Decentralized Finance (DeFi), Solana Ecosystem, Liquid Staking Governance Tokens, Liquid Staking[coingecko-001]
- **Decimals:** 9[helius-003]

## Market

- **Price:** $0.02[coingecko-001]
- **Market cap:** $9.52M[coingecko-001]
- **Fully diluted valuation:** $12.20M[coingecko-001]
- **24h volume:** $12.02K[coingecko-001]
- **Turnover (volume / market cap):** 0.13%[coingecko-001]
- **24h change:** 0.78%[coingecko-001]
- **7d change:** 1.35%[coingecko-001]
- **30d change:** -15.41%[coingecko-001]
- **All-time high:** $1.64[coingecko-001]
- **Drawdown from ATH:** -98.94%[coingecko-001]
- **Circulating supply:** 546.40M[coingecko-001]
- **Total supply:** 700.00M[coingecko-001]
- **Float:** 78.06%[coingecko-001]

## On chain

- **On-chain supply:** 700.00M[helius-003]
- **Mint authority:** revoked[helius-003]
- **Freeze authority:** revoked[helius-003]
- **Largest account share:** 39.71%[helius-004][helius-005][helius-006]
- **Top 10 share of sampled balances:** 98.10%[helius-004][helius-005][helius-006]
- **Top 10 share of total supply:** 6.41%[helius-004][helius-005][helius-006][helius-007]

Holder figures come from 3000 token accounts returned by DAS `getTokenAccounts`, aggregated by owner. That endpoint returns accounts in address order, not balance order, so the shares below describe the sample; `top 10 share of total supply` is the figure to read for concentration, and `share of supply covered by sample` tells you how much of the ledger the sample actually saw.

## Price behaviour

- **Observations in window:** 31[coingecko-002]
- **First close in window:** $0.02[coingecko-002]
- **Last close in window:** $0.02[coingecko-002]
- **Return over window:** -10.21%[coingecko-002]
- **Daily volatility:** 3.37%[coingecko-002]
- **Annualised volatility:** 64.4%[coingecko-002]
- **Up days:** 60.0%[coingecko-002]
- **Max drawdown:** -18.89%[coingecko-002]
- **Volume trend (last third vs first third):** -23.5%[coingecko-002]

## Why the risk score is what it is

- **+10** `illiquid` — 24h volume is under 0.5% of market cap. 0.13%[coingecko-001]

## Comparable movers

| coin | 24h | 7d | vs subject 7d |
|---|---|---|---|
| Bitcoin (BTC) | -1.19% | 0.41% | 10.62pp [coingecko-008] |
| Solana (SOL) | 0.16% | -6.40% | 3.82pp [coingecko-008] |

## How each derived figure was computed

| fact | formula | value | record |
|---|---|---|---|
| `turnover` | total_volume.usd / market_cap.usd | 0.13% | coingecko-001 |
| `chg_24h` | price_change_percentage_24h | 0.78% | coingecko-001 |
| `chg_7d` | price_change_percentage_7d | 1.35% | coingecko-001 |
| `chg_30d` | price_change_percentage_30d | -15.41% | coingecko-001 |
| `from_ath` | current_price.usd / ath.usd - 1 | -98.94% | coingecko-001 |
| `float` | circulating_supply / total_supply | 78.06% | coingecko-001 |
| `chart_points` | length(prices) | 31 | coingecko-002 |
| `chart_first` | prices[0][1] | $0.02 | coingecko-002 |
| `chart_last` | prices[n-1][1] | $0.02 | coingecko-002 |
| `chart_ret` | prices[n-1][1] / prices[0][1] - 1 | -10.21% | coingecko-002 |
| `volatility` | stdev(ln(P_t/P_t-1)) | 3.37% | coingecko-002 |
| `ann_vol` | stdev * sqrt(365) | 64.4% | coingecko-002 |
| `up_days` | count(r>0) / count(r) | 60.0% | coingecko-002 |
| `mdd` | min(P_t / max(P_0..P_t) - 1) | -18.89% | coingecko-002 |
| `vol_trend` | mean(vol[-k:]) / mean(vol[:k]) - 1 | -23.5% | coingecko-002 |
| `mint_authority` | data.parsed.info.mintAuthority | revoked | helius-003 |
| `freeze_authority` | data.parsed.info.freezeAuthority | revoked | helius-003 |
| `chain_supply` | supply / 10^decimals | 700.00M | helius-003 |
| `sampled_accounts` | sum(len(getTokenAccounts.result.token_accounts)) | 3000 | helius-004, helius-005, helius-006 |
| `sampled_owners` | count(distinct owner) | 2995 | helius-004, helius-005, helius-006 |
| `sampled_cover` | sum(amount)/10^decimals / getTokenSupply.uiAmount | 6.5% | helius-004, helius-005, helius-006, helius-007 |
| `top1_share` | owners[0].amt / sum(owners) | 39.71% | helius-004, helius-005, helius-006 |
| `top10_share` | sum(owners[0:10]) / sum(owners) | 98.10% | helius-004, helius-005, helius-006 |
| `top10_of_supply` | sum(owners[0:10])/10^decimals / totalSupply | 6.41% | helius-004, helius-005, helius-006, helius-007 |
| `owners_for_half` | count of top owners until cumulative >= 50% | 2 | helius-004, helius-005, helius-006 |

## What this memo does not say

It does not forecast. Nothing here is a price target.
It does not audit the contract source; it reads the mint account and the market data the API returns.
Where a figure is missing, the endpoint did not return it for this token. The memo reports the gap rather than filling it.
