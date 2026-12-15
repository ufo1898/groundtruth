# Drift Protocol (DRIFT)

Run `2026-12-14T04-08-12_DriFtu` · 7 sourced responses · written 2026-12-14T04:11:54.985Z

Every figure below carries a bracketed id. Id `[n]` resolves in `provenance.json` to one HTTP call: its URL, its parameters, the moment it was made, the response status and a sha256 of the exact bytes used. Nothing in this memo was written from memory.

**Risk read: LOW (0/100)** 

## Identity

- **Token:** Drift Protocol (DRIFT)[coingecko-001]
- **Chain:** solana[coingecko-001]
- **Contract:** DriFtupJYLTosbwoN8koMbEYSx54aFAVLddWsbksjwg7[coingecko-001]
- **Categories:** Decentralized Finance (DeFi), Derivatives, Prediction Markets, Perpetuals[coingecko-001]
- **Decimals:** 6[helius-002]

## Market

- **Price:** $0.006937[coingecko-001]
- **Market cap:** $5.10M[coingecko-001]
- **Fully diluted valuation:** $6.94M[coingecko-001]
- **24h volume:** $1.57M[coingecko-001]
- **Turnover (volume / market cap):** 30.87%[coingecko-001]
- **24h change:** -3.83%[coingecko-001]
- **7d change:** -5.88%[coingecko-001]
- **30d change:** -36.60%[coingecko-001]
- **All-time high:** $2.60[coingecko-001]
- **Drawdown from ATH:** -99.73%[coingecko-001]
- **Circulating supply:** 734.09M[coingecko-001]
- **Total supply:** 1.00B[coingecko-001]
- **Float:** 73.41%[coingecko-001]

## On chain

- **On-chain supply:** 1000.00M[helius-002]
- **Mint authority:** revoked[helius-002]
- **Freeze authority:** revoked[helius-002]
- **Largest account share:** 21.87%[helius-003][helius-004][helius-005]
- **Top 10 share of sampled balances:** 79.03%[helius-003][helius-004][helius-005]
- **Top 10 share of total supply:** 9.56%[helius-003][helius-004][helius-005][helius-006]

Holder figures come from 3000 token accounts returned by DAS `getTokenAccounts`, aggregated by owner. That endpoint returns accounts in address order, not balance order, so the shares below describe the sample; `top 10 share of total supply` is the figure to read for concentration, and `share of supply covered by sample` tells you how much of the ledger the sample actually saw.

## Price behaviour



## Why the risk score is what it is

- No rule fired. That is not a clean bill of health: it means the data this run collected did not trigger one.

## Comparable movers

| coin | 24h | 7d | vs subject 7d |
|---|---|---|---|
| Bitcoin (BTC) | -1.18% | 0.41% | n/a [coingecko-007] |
| Solana (SOL) | 0.16% | -6.40% | n/a [coingecko-007] |

## How each derived figure was computed

| fact | formula | value | record |
|---|---|---|---|
| `turnover` | total_volume.usd / market_cap.usd | 30.87% | coingecko-001 |
| `chg_24h` | price_change_percentage_24h | -3.83% | coingecko-001 |
| `chg_7d` | price_change_percentage_7d | -5.88% | coingecko-001 |
| `chg_30d` | price_change_percentage_30d | -36.60% | coingecko-001 |
| `from_ath` | current_price.usd / ath.usd - 1 | -99.73% | coingecko-001 |
| `float` | circulating_supply / total_supply | 73.41% | coingecko-001 |
| `mint_authority` | data.parsed.info.mintAuthority | revoked | helius-002 |
| `freeze_authority` | data.parsed.info.freezeAuthority | revoked | helius-002 |
| `chain_supply` | supply / 10^decimals | 1000.00M | helius-002 |
| `sampled_accounts` | sum(len(getTokenAccounts.result.token_accounts)) | 3000 | helius-003, helius-004, helius-005 |
| `sampled_owners` | count(distinct owner) | 2996 | helius-003, helius-004, helius-005 |
| `sampled_cover` | sum(amount)/10^decimals / getTokenSupply.uiAmount | 12.1% | helius-003, helius-004, helius-005, helius-006 |
| `top1_share` | owners[0].amt / sum(owners) | 21.87% | helius-003, helius-004, helius-005 |
| `top10_share` | sum(owners[0:10]) / sum(owners) | 79.03% | helius-003, helius-004, helius-005 |
| `top10_of_supply` | sum(owners[0:10])/10^decimals / totalSupply | 9.56% | helius-003, helius-004, helius-005, helius-006 |
| `owners_for_half` | count of top owners until cumulative >= 50% | 4 | helius-003, helius-004, helius-005 |

## What this memo does not say

It does not forecast. Nothing here is a price target.
It does not audit the contract source; it reads the mint account and the market data the API returns.
Where a figure is missing, the endpoint did not return it for this token. The memo reports the gap rather than filling it.
