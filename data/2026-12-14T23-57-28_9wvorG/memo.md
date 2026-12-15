# Artificial Liquid Intelligence (ALI)

Run `2026-12-14T23-57-28_9wvorG` · 7 sourced responses · written 2026-12-14T23:59:36.352Z

Every figure below carries a bracketed id. Id `[n]` resolves in `provenance.json` to one HTTP call: its URL, its parameters, the moment it was made, the response status and a sha256 of the exact bytes used. Nothing in this memo was written from memory.

**Risk read: ELEVATED (45/100)** [mint_authority_live][holder_concentration]

## Identity

- **Token:** Artificial Liquid Intelligence (ALI)[coingecko-001]
- **Chain:** solana[coingecko-001]
- **Contract:** 9wvorGtBJ8gyLorFTmwXWcymPoGVUBn6MRzHwFpCdCeC[coingecko-001]
- **Categories:** Artificial Intelligence (AI), NFT, Metaverse, Solana Ecosystem[coingecko-001]
- **Decimals:** 8[helius-002]

## Market

- **Price:** $0.0009075[coingecko-001]
- **Market cap:** $8.96M[coingecko-001]
- **Fully diluted valuation:** $8.96M[coingecko-001]
- **24h volume:** $85.34K[coingecko-001]
- **Turnover (volume / market cap):** 0.95%[coingecko-001]
- **24h change:** 4.32%[coingecko-001]
- **7d change:** -24.88%[coingecko-001]
- **30d change:** 3.69%[coingecko-001]
- **All-time high:** $0.20[coingecko-001]
- **Drawdown from ATH:** -99.55%[coingecko-001]
- **Circulating supply:** 9.87B[coingecko-001]
- **Total supply:** 9.87B[coingecko-001]
- **Float:** 100.00%[coingecko-001]

## On chain

- **On-chain supply:** 6.52M[helius-002]
- **Mint authority:** BCD75RNBHrJJpW4dXVagL5mPjzRLnVZq4YirJdjEYMV7[helius-002]
- **Freeze authority:** revoked[helius-002]
- **Largest account share:** 26.54%[helius-003][helius-004][helius-005]
- **Top 10 share of sampled balances:** 51.96%[helius-003][helius-004][helius-005]
- **Top 10 share of total supply:** 51.96%[helius-003][helius-004][helius-005][helius-006]

Holder figures come from 2147 token accounts returned by DAS `getTokenAccounts`, aggregated by owner. That endpoint returns accounts in address order, not balance order, so the shares below describe the sample; `top 10 share of total supply` is the figure to read for concentration, and `share of supply covered by sample` tells you how much of the ledger the sample actually saw.

## Price behaviour



## Why the risk score is what it is

- **+25** `mint_authority_live` — Mint authority is still held by a wallet, so supply can be inflated. BCD75RNBHrJJpW4dXVagL5mPjzRLnVZq4YirJdjEYMV7[helius-002]
- **+20** `holder_concentration` — Top 10 accounts hold more than half of supply. 51.96%[helius-003][helius-004][helius-005][helius-006]

## Comparable movers

| coin | 24h | 7d | vs subject 7d |
|---|---|---|---|
| Bitcoin (BTC) | -4.00% | -5.09% | n/a [coingecko-007] |
| Solana (SOL) | -2.87% | -7.13% | n/a [coingecko-007] |

## How each derived figure was computed

| fact | formula | value | record |
|---|---|---|---|
| `turnover` | total_volume.usd / market_cap.usd | 0.95% | coingecko-001 |
| `chg_24h` | price_change_percentage_24h | 4.32% | coingecko-001 |
| `chg_7d` | price_change_percentage_7d | -24.88% | coingecko-001 |
| `chg_30d` | price_change_percentage_30d | 3.69% | coingecko-001 |
| `from_ath` | current_price.usd / ath.usd - 1 | -99.55% | coingecko-001 |
| `float` | circulating_supply / total_supply | 100.00% | coingecko-001 |
| `mint_authority` | data.parsed.info.mintAuthority | BCD75RNBHrJJpW4dXVagL5mPjzRLnVZq4YirJdjEYMV7 | helius-002 |
| `freeze_authority` | data.parsed.info.freezeAuthority | revoked | helius-002 |
| `chain_supply` | supply / 10^decimals | 6.52M | helius-002 |
| `sampled_accounts` | sum(len(getTokenAccounts.result.token_accounts)) | 2147 | helius-003, helius-004, helius-005 |
| `sampled_owners` | count(distinct owner) | 2091 | helius-003, helius-004, helius-005 |
| `sampled_cover` | sum(amount)/10^decimals / getTokenSupply.uiAmount | 100.0% | helius-003, helius-004, helius-005, helius-006 |
| `top1_share` | owners[0].amt / sum(owners) | 26.54% | helius-003, helius-004, helius-005 |
| `top10_share` | sum(owners[0:10]) / sum(owners) | 51.96% | helius-003, helius-004, helius-005 |
| `top10_of_supply` | sum(owners[0:10])/10^decimals / totalSupply | 51.96% | helius-003, helius-004, helius-005, helius-006 |
| `owners_for_half` | count of top owners until cumulative >= 50% | 9 | helius-003, helius-004, helius-005 |

## What this memo does not say

It does not forecast. Nothing here is a price target.
It does not audit the contract source; it reads the mint account and the market data the API returns.
Where a figure is missing, the endpoint did not return it for this token. The memo reports the gap rather than filling it.
