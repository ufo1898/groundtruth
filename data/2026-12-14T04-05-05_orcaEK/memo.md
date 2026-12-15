# Orca (ORCA)

Run `2026-12-14T04-05-05_orcaEK` · 8 sourced responses · written 2026-12-14T04:06:40.192Z

Every figure below carries a bracketed id. Id `[n]` resolves in `provenance.json` to one HTTP call: its URL, its parameters, the moment it was made, the response status and a sha256 of the exact bytes used. Nothing in this memo was written from memory.

**Risk read: LOW (25/100)** [mint_authority_live]

## Identity

- **Token:** Orca (ORCA)[coingecko-001]
- **Chain:** solana[coingecko-001]
- **Contract:** orcaEKTdK7LKz57vaAYr9QeNsVEPfiu6QeMU1kektZE[coingecko-001]
- **Categories:** Decentralized Exchange (DEX), Exchange-based Tokens, Decentralized Finance (DeFi), Yield Farming[coingecko-001]
- **Decimals:** 6[helius-003]

## Market

- **Price:** $1.00[coingecko-001]
- **Market cap:** $60.88M[coingecko-001]
- **Fully diluted valuation:** $75.10M[coingecko-001]
- **24h volume:** $7.77M[coingecko-001]
- **Turnover (volume / market cap):** 12.76%[coingecko-001]
- **24h change:** -2.05%[coingecko-001]
- **7d change:** -7.90%[coingecko-001]
- **30d change:** -16.91%[coingecko-001]
- **All-time high:** $20.33[coingecko-001]
- **Drawdown from ATH:** -95.08%[coingecko-001]
- **Circulating supply:** 60.80M[coingecko-001]
- **Total supply:** 75.00M[coingecko-001]
- **Float:** 81.07%[coingecko-001]

## On chain

- **On-chain supply:** 75.00M[helius-003]
- **Mint authority:** GwH3Hiv5mACLX3ufTw1pFsrhSPon5tdw252DBs4Rx4PV[helius-003]
- **Freeze authority:** revoked[helius-003]
- **Largest account share:** 31.82%[helius-004][helius-005][helius-006]
- **Top 10 share of sampled balances:** 82.75%[helius-004][helius-005][helius-006]
- **Top 10 share of total supply:** 0.58%[helius-004][helius-005][helius-006][helius-007]

Holder figures come from 3000 token accounts returned by DAS `getTokenAccounts`, aggregated by owner. That endpoint returns accounts in address order, not balance order, so the shares below describe the sample; `top 10 share of total supply` is the figure to read for concentration, and `share of supply covered by sample` tells you how much of the ledger the sample actually saw.

## Price behaviour

- **Observations in window:** 31[coingecko-002]
- **First close in window:** $1.14[coingecko-002]
- **Last close in window:** $1.00[coingecko-002]
- **Return over window:** -11.96%[coingecko-002]
- **Daily volatility:** 4.52%[coingecko-002]
- **Annualised volatility:** 86.4%[coingecko-002]
- **Up days:** 46.7%[coingecko-002]
- **Max drawdown:** -20.87%[coingecko-002]
- **Volume trend (last third vs first third):** -35.9%[coingecko-002]

## Why the risk score is what it is

- **+25** `mint_authority_live` — Mint authority is still held by a wallet, so supply can be inflated. GwH3Hiv5mACLX3ufTw1pFsrhSPon5tdw252DBs4Rx4PV[helius-003]

## Comparable movers

| coin | 24h | 7d | vs subject 7d |
|---|---|---|---|
| Bitcoin (BTC) | -1.21% | 0.41% | 12.36pp [coingecko-008] |
| Solana (SOL) | 0.15% | -6.40% | 5.56pp [coingecko-008] |

## How each derived figure was computed

| fact | formula | value | record |
|---|---|---|---|
| `turnover` | total_volume.usd / market_cap.usd | 12.76% | coingecko-001 |
| `chg_24h` | price_change_percentage_24h | -2.05% | coingecko-001 |
| `chg_7d` | price_change_percentage_7d | -7.90% | coingecko-001 |
| `chg_30d` | price_change_percentage_30d | -16.91% | coingecko-001 |
| `from_ath` | current_price.usd / ath.usd - 1 | -95.08% | coingecko-001 |
| `float` | circulating_supply / total_supply | 81.07% | coingecko-001 |
| `chart_points` | length(prices) | 31 | coingecko-002 |
| `chart_first` | prices[0][1] | $1.14 | coingecko-002 |
| `chart_last` | prices[n-1][1] | $1.00 | coingecko-002 |
| `chart_ret` | prices[n-1][1] / prices[0][1] - 1 | -11.96% | coingecko-002 |
| `volatility` | stdev(ln(P_t/P_t-1)) | 4.52% | coingecko-002 |
| `ann_vol` | stdev * sqrt(365) | 86.4% | coingecko-002 |
| `up_days` | count(r>0) / count(r) | 46.7% | coingecko-002 |
| `mdd` | min(P_t / max(P_0..P_t) - 1) | -20.87% | coingecko-002 |
| `vol_trend` | mean(vol[-k:]) / mean(vol[:k]) - 1 | -35.9% | coingecko-002 |
| `mint_authority` | data.parsed.info.mintAuthority | GwH3Hiv5mACLX3ufTw1pFsrhSPon5tdw252DBs4Rx4PV | helius-003 |
| `freeze_authority` | data.parsed.info.freezeAuthority | revoked | helius-003 |
| `chain_supply` | supply / 10^decimals | 75.00M | helius-003 |
| `sampled_accounts` | sum(len(getTokenAccounts.result.token_accounts)) | 3000 | helius-004, helius-005, helius-006 |
| `sampled_owners` | count(distinct owner) | 2994 | helius-004, helius-005, helius-006 |
| `sampled_cover` | sum(amount)/10^decimals / getTokenSupply.uiAmount | 0.7% | helius-004, helius-005, helius-006, helius-007 |
| `top1_share` | owners[0].amt / sum(owners) | 31.82% | helius-004, helius-005, helius-006 |
| `top10_share` | sum(owners[0:10]) / sum(owners) | 82.75% | helius-004, helius-005, helius-006 |
| `top10_of_supply` | sum(owners[0:10])/10^decimals / totalSupply | 0.58% | helius-004, helius-005, helius-006, helius-007 |
| `owners_for_half` | count of top owners until cumulative >= 50% | 3 | helius-004, helius-005, helius-006 |

## What this memo does not say

It does not forecast. Nothing here is a price target.
It does not audit the contract source; it reads the mint account and the market data the API returns.
Where a figure is missing, the endpoint did not return it for this token. The memo reports the gap rather than filling it.
