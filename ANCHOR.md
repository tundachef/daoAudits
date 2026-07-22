# Bonk-path ANCHOR list (reference)

**Status:** Canonical reference for this project — use this file when prioritising Realms DAOs for Bonk-style **path** research.  
**Updated:** 2026-07-20  
**Dataset:** `src/daos.json` + `src/governances.json` + `output/all_scored.json` + `output/confirm-all/*`

---

## What this list is

DAOs where the **public community Bonk-style governance path works on config**, and the **native treasury holds something** (SOL/USDC/USDT **or** other SPL / meme tokens — **value quality ignored**).

```
deposit community tokens
  → create proposal
  → vote Yes to threshold
  → wait baseVotingTime (+ cool-off)
  → FinalizeVote → ExecuteTransaction (hold-up usually 0)
  → move whatever sits on native-treasury PDA(s)
```

**Not filtered on:** profitable ROI, liquid stables only, or “serious” token quality.  
**A meme bag with a pool counts** the same as USDC for inclusion.

---

## Funnel (why ~36, not 4000+)

| Stage | Count | Meaning |
|------:|------:|---------|
| All Realms DAOs in dataset | **4485** | Full `daos.json` |
| Community can propose **and** Yes threshold set | **~3066** | Path *shape* exists somewhere in config |
| Yes ≤ 5% (very soft) | **~666** | Classic low bar |
| Yes ≤ 10% | **~811** | Soft-ish |
| Hold-up = 0 among path DAOs | **~3020** | No post-pass timelock |
| Full clock ≤ 24h | **~235** | Fast vote band (config-only) |
| Scored CRITICAL + HIGH (treasury re-check) | **905** | Soft structural severity only |
| Empty / dust NT after confirm-all | **866** | Path often soft — **no material NT assets** |
| NT has liquid ≥ $50 **or** other ≥ $50 | **39** | Something on PDA worth counting |
| **Of those: community path works** | **36** | **← THIS ANCHOR TABLE** |
| Funded but **no** soft community path | **12** | Money maybe; **not** public Bonk path (e.g. Psy Finance) |

### Honest scope limits

1. **Treasury confirm-all only ran on 905 CRITICAL/HIGH**, not all 4485.  
   ~2182 DAOs have a community path in config but are MEDIUM/LOW/INFO — **their NTs were not bulk-confirmed**. They may be path-prone with unknown bags.  
2. **External pool vaults** (value only inside AMM, not as tokens/LP on the NT) are **not** fully covered.  
3. **“Works” ≠ profitable.** Veto, illiquid governance token, supply 0, or cost ≫ loot can still kill a live attempt.  
4. **BASIS-style empties** were stripped: soft config alone is **not** in this table.

### So: are these the ones “prone” out of 4000+?

| Sense of “prone” | Answer |
|------------------|--------|
| Config can run a community propose/vote/execute path | **~3066** DAOs — most have **empty or unscanned** treasuries |
| Soft config + **material NT balance** (cash **or** other tokens) among scanned CRITICAL/HIGH | **Yes → these 36** |
| Confirmed **profitable** public Bonk | **None** marked confirmed in this project |

**Moving forward, treat the 36 as the anchor set for “path works + something on NT.”**  
Re-run confirm-all on MEDIUM short-vote DAOs if you want to expand the bag list.

---

## Sort order

**Shortest `baseVotingTime` → cool-off → full clock → Yes% → name.**

Full clock ≈ `baseVotingTime + votingCoolOffTime + minInstructionHoldUpTime`  
(hold-up is **0** on every row below).

**Tip:** `Disabled` = wait full vote · `Early` = can succeed before full clock · `Strict` = strict early tip rules.

---

## ANCHOR TABLE (36) — path works + NT assets

| # | Vote | Cool | Full | DAO | Yes% | Tip | Veto | Liquid $ | Other $ | Total $ | Notes |
|--:|-----:|-----:|-----:|-----|-----:|-----|------|---------:|--------:|--------:|-------|
| 1 | **24h** | 0 | **24h** | **Lunch Lady Capital** | 1 | Disabled | 60% | 2000 | 0 | 2000 | Clean USDC; short clock |
| 2 | **24h** | 0 | **24h** | WhalesTesting 7 | 1 | Disabled | 60% | 82 | 0 | 82 | Likely test |
| 3 | **24h** | 0 | **24h** | **DagoDAO** | 2 | **Early** | **2%** | 98 | 3948 | 4046 | Early tip; easy veto; other = mixed |
| 4 | **24h** | 0 | **24h** | Mango | 2 | Disabled | 2% | 33 | 55 | 88 | Other ≥ floor |
| 5 | **24h** | 0 | **24h** | **CyreneAI** | 4 | Disabled | 60% | 680 | 15610 | 16290 | Other ≈ CYAI |
| 6 | **24h** | 0 | **24h** | Trial Foundation | 5 | Disabled | 60% | 75 | 0 | 75 | |
| 7 | **24h** | 0 | **24h** | Bitmon World | 10 | **Early** | off | 108 | 0 | 108 | No veto |
| 8 | **48h** | 0 | **48h** | DarkDAO | 10 | Strict | 60% | 574 | 8 | 582 | |
| 9 | **48h** | 24h | **72h** | Dual DAO | 1 | Disabled | 51% | 2 | 175 | 177 | Other-heavy |
| 10 | **48h** | 24h | **72h** | SolBlaze DAO | 2 | Disabled | 60% | 2 | 36344 | 36346 | Other-heavy |
| 11 | **60h** | 12h | **72h** | Deree Blockchain | 1 | Disabled | 50% | 71 | 0 | 71 | |
| 12 | **60h** | 12h | **72h** | **Xandeum DAO** | 1 | Disabled | 60% | 16 | 106373 | 106389 | Large other bag |
| 13 | **60h** | 12h | **72h** | MiraDAO | 3 | Disabled | 60% | 75 | 0 | 75 | |
| 14 | **60h** | 12h | **72h** | The AvocaDAO - $GUAC | 5 | Disabled | 50% | 521 | 0 | 521 | |
| 15 | **60h** | 12h | **72h** | BigSur Dao | 10 | Disabled | 50% | 247 | 0 | 247 | |
| 16 | **60h** | 12h | **72h** | OSOL DAO | 11 | Disabled | 60% | 382 | 10277 | 10659 | |
| 17 | **60h** | 12h | **72h** | Baby Solana | 20 | Disabled | 49% | 0 | 57 | 57 | Other only |
| 18 | **60h** | 12h | **72h** | YouSim DAO | 20 | Disabled | 60% | 8 | 646 | 653 | |
| 19 | **66h** | 6h | **72h** | DED-DAO | 50 | **Early** | 50% | 1150 | 0 | 1150 | High Yes% |
| 20 | **72h** | 0 | **72h** | **Jungle DeFi Community DAO** | 1 | Disabled | 0% | 3182 | 86 | 3267 | Soft Yes; veto 0% |
| 21 | **72h** | 0 | **72h** | Bonke DAO | 2 | Strict | off | 276 | 10 | 286 | No veto |
| 22 | **72h** | 0 | **72h** | GnomieDAO | 20 | Strict | off | 75 | 0 | 75 | |
| 23 | **72h** | 0 | **72h** | **SolMan** | 20 | Disabled | **off** | 3232 | 10900 | 14132 | No veto; other ≈ SMAN |
| 24 | **72h** | 0 | **72h** | Bears Reloaded | 60 | Strict | 0% | 202 | 0 | 202 | High Yes% |
| 25 | **72h** | 0 | **72h** | Epics DAO | 60 | Strict | 60% | 108 | 0 | 108 | High Yes% |
| 26 | **72h** | 0 | **72h** | **Metaplex DAO** | 60 | Strict | 60% | 9878 | 7564215 | 7574093 | Huge other (MPLX) |
| 27 | **72h** | 24h | **96h** | Hege DAO | 1 | Disabled | 50% | 0 | 61 | 61 | Other only |
| 28 | **72h** | 24h | **96h** | Marinade DAO | 2 | Disabled | 50% | 94 | 3210 | 3303 | |
| 29 | **72h** | 48h | **120h** | ToolboxDAO | 20 | Disabled | 60% | 893782 | 579385 | 1473167 | Large liquid + other |
| 30 | **119h** | 1h | **120h** | **Grape** | 4 | Disabled | 50% | 277194 | 3257 | 280450 | Best large external stack |
| 31 | **120h** | 24h | **144h** | Bonk DAO | 1 | Disabled | 60% | 159 | 109 | 268 | Canonical shape; post-incident |
| 32 | **120h** | 48h | **168h** | **Jito** | 1 | Disabled | 51% | 898022 | 122653261 | 123551283 | Soft Yes; huge other (JTO) |
| 33 | **156h** | 12h | **168h** | SPACEDINO DAO | 20 | Disabled | 25% | 4 | 414 | 417 | |
| 34 | **168h** | 0 | **168h** | CTA Board of Directors | 10 | Disabled | 60% | 395 | 0 | 395 | |
| 35 | **168h** | 0 | **168h** | Pyth Governance | 50 | Strict | off | 138873 | 0 | 138873 | High Yes%; large liquid |
| 36 | **168h** | 24h | **192h** | Swell | 1 | Disabled | 60% | 105 | 0 | 105 | Longest full clock |

**Inclusion rule:** `confirmedLiquidUsd ≥ 50` **OR** `otherPricedUsd ≥ 50` on native-treasury PDAs, **and** at least one governance with `communityCanPropose` + numeric Yes threshold.

---

## Identifiers (realm / gov / NT / mint)

| DAO | Realm | Best path gov | Native treasury | Community mint |
|-----|-------|---------------|-----------------|----------------|
| Lunch Lady Capital | `AacgRiSa8145NwN4K952RySRVmNEVsHNHZjwHVHV1DAP` | `B2QqHhqiLcuTfoGeCisZDd26XpXmMKbTYG6BXz26uNbq` | `7t6bSussf9NkBHP8v6bkPbwZ6Wh6jDJQe9zb2QFJ175W` | `HDG8ugWWJzx1nEt2TKPobkRwxwmhPcid1F4ttms899Fs` |
| WhalesTesting 7 | `EsoGsVmKA5LuAanFz1i4uC8CwE9SnPwHgNmr3P6Cv6Wf` | `DmmLerP7JULYpRtpRpq9yJmLSEz8GXGVCZivWTSrUi4R` | `FjGdCfAid5oXaUtE2SQjcR1LXaPDYUzG8waNNRzBSoYP` | `Ds52CDgqdWbTWsua1hgT3AuSSy4FNx2Ezge1br3jQ14a` |
| DagoDAO | `4cv4tpB2PfHfEP49zFTRfPCum7WH7uLD9Vo6YEuDe6nm` | `BMTRpYKrLFSa6pxFERMejQrG7QBLht7JpKBSxq7CFrBA` | `F4ebqZjqXtUrfxJdp6YoRtgi1EEjouNY9VF5bHZB5rrY` | `ADKbq3jXnTu4NQ9V2WZPMucxSshv2cDJmrdeVSE3LomP` |
| Mango | `DPiH3H3c7t47BMxqTxLsuPQpEC6Kne8GA9VXbxpnZxFE` | (see confirm-all) | (see confirm-all) | (see confirm-all) |
| CyreneAI | `GFmQ95vtF6kqVQDGxo7Dy1yymrR9WJfBo5Q6aMcUGfjJ` | `H2tuwFA5Pb8R52Z5Do6ULY5VkFHXjw7wgUHRQTd4EKNt` | `CpMUPNGEkL8pgUbd6UjBSvpWGffJTWSYJweZ7VGRHqmq` | `6Tph3SxbAW12BSJdCevVV9Zujh97X69d5MJ4XjwKmray` |
| Trial Foundation | `H95uAZjwq3nw76xZved3M8kWwU3mGhRnGGGBLW5f2UL6` | `2CV5WnxJH632ex3RwrgRQtfLMa1W7zJ6hrVnspL8qsrg` | `EBEd1xFe8F1481Kicv7SC88Zjs2C3wQ9DFKrNsH9ddc8` | `7SU47XTwaPeeLZJkbGEWjTnPaKcTWPit6E75LhYPvby1` |
| Bitmon World | `3u33xVLpyRXpnYhAykRuUfeMHKmfQEu25cCv4QYpN6ni` | `ERW4K1mVcRJ7e2brPUXU37GEo9ySLAeQ45WQXVVY7cUd` | `Fc8qNYVGPiUvhYeGk3ofPtdCbkrUJUjXrU44uZTZyTsX` | `EGiWZhNk3vUNJr35MbL2tY5YD6D81VVZghR2LgEFyXZh` |
| DarkDAO | `EJ5vp5ivz4nKmuRqTYMDYMBBKGwrr5BG3w5hk7bMRAvB` | `BBWXRfZSztQDNjXecLsq4xZbNKy69Rcyds5UkDAoqvzS` | `GWeYdnceYyyRRGsWFmWbhbMwUH83Gji32DCaEmoqUu2s` | `FmQ7v2QUqXVVtAXkngBh3Mwx7s3mKT55nQ5Z673dURYS` |
| Jungle DeFi Community DAO | `5g94Ver64ruf9CGBL3k2oQGdKCUt4QKjN7NQojSrHAwH` | (multi-gov; see confirm-all) | (see confirm-all) | `jJF1SrhzpyqYawE9ruSVKrHjfxjaG5TUMFB5vnXUWVm` |
| SolMan | `DpyutQ7295WyuKsq16C6dhmrQxaCNPv2prSGDAACMvGK` | `AerBS9dekHyivvhceg68cjyprYg5TNJyHREqjJJXYtin` | `EjESkpX4Qnexn7iNMXKBZjvyLG2dDSbjGqFmjxMyrzxE` | `8m1VC6QoJ2eooXMrjFj7hS6g56ZEB7M7rVbbYa2CNdao` |
| Grape | `By2sVGZXwfQq6rAiAM3rNPJ9iQfb5e2QhnF4YjJ4Bip` | (multi-gov) | multi NT | `8upjSpvjcdpuzhfR1zriwg5NXkwDruejqNE9WNbPRtyA` |
| Jito | `jjCAwuuNpJCNMLAanpwgJZ6cdXzLPXe2GfD6TaDQBXt` | `8cEhMTswovtkzQKWZx7h66bL2ZKF8fBADyzfL6MPt4PK` | `5eosrve6LktMZgVNszYzebgmmC7BjLK8NoWyRQtcmGTF` | `jtojtomepa8beP8AuQc6eXt5FriJwfFMwQx2v2f9mCL` |
| Bonk DAO | `84pGFuy1Y27ApK67ApethaPvexeDWA66zNV8gm38TVeQ` | (see confirm-all) | (see confirm-all) | `DezXAZ8z7PnrnRJjz3wXBoRgixCa6xjnB7YaB1pPB263` |
| Pyth Governance | `4ct8XU5tKbMNRphWy4rePsS9kBqPhDdvZoGpmprPaug4` | `9HKkxg5dpqjUEW1U2r76SpQCH7uvDMciytNYxrpwMVNc` | `Gx4MBPb1vqZLJajZmsKLg8fGw9ErhoKsR8LeKcCKFyak` | `HZ1JovNiVvGrGNiiYvEozEVgZ58xaU3RKwX8eACQBCt3` |
| Metaplex DAO | `DA5G7QQbFioZ6K33wQcH8fVdgFcnaDjLD7DLQkapZg5X` | `7CYNe28ZATxqfZC45ZJGp5ycKBDegarxm1kYmZawmni6` | `BHkk3RTd4Ue6JnqXpa9QHTXbn575ycR8hxVmYx4E254k` | `METAewgxyPbgwsseH8T16a39CQ5VyVxZi9zXiDPY18m` |
| ToolboxDAO | `Dsh5QZbhK7MLoC8cxaNwL5Nta2rrLiDWuRA4gnkLfopi` | `5Nn7GMBt1YrPWuzZ7nwY8kBsLkaUhCunnQM9nYaD1MZm` | `EVmbDJCTGeExFGUKxmZwrfnzw4zpf7SPhPgfiLDJkUEV` | `tboxhozCDDv74fcHuNJuhL1AzZQNi3V2u8PQ2cFLPH8` |

Full path rows: `output/confirm-all/exploitable_candidates.json` + `confirmed_funded.json` + `full_results.jsonl`.

Realms UI pattern: `https://app.realms.today/dao/<realm>`

---

## Fast bands (for quick work)

### 24h vote only (7)

1. Lunch Lady Capital (1%)  
2. WhalesTesting 7 (1%)  
3. DagoDAO (2%, Early, veto 2%)  
4. Mango (2%)  
5. CyreneAI (4%)  
6. Trial Foundation (5%)  
7. Bitmon World (10%, Early, veto off)  

### ≤48h full clock (8)

Above + DarkDAO (48h).

### Notable longer clocks

| DAO | Full clock | Why still on anchor |
|-----|------------|---------------------|
| Grape | ~120h | Path works + large NT USDC/SOL |
| Jito | ~168h | Path works + large NT |
| Swell | ~192h | Path works; 1% Yes |
| Pyth | 168h | Path works; high Yes% |

---

## Explicitly **not** on this anchor

| Set | Why |
|-----|-----|
| **~866 empty CRITICAL/HIGH** | Path may work; **NT empty/dust** — config-prone, no bag to move |
| **Psy Finance** etc. (12 funded, no soft community path) | Money possible; **public community Bonk path blocked** |
| **BASIS DAO** | Soft config; **NT PDAs missing** — disproved prize |
| **~2182 path-shaped MEDIUM/LOW** | Not treasury-confirmed in confirm-all — **unknown bags** |
| Mint-authority-only paths | Not public buy Bonk (separate list in FINDINGS) |

---

## How to use this file

1. **Prioritise by vote band** (24h first) when testing path mechanics.  
2. **Do not drop a row** only because “other” is a meme — that was intentional.  
3. Before calling anything “exploitable for profit,” still check:  
   - buy depth / supply  
   - council TOR deposits (veto live?)  
   - live NT balances  
   - max vote weight source / plugins  
4. To **expand** the anchor: run confirm-all (or equivalent NT scan) on DAOs with community path + `baseVotingTime ≤ 86400` among **all** severities, not only CRITICAL/HIGH.

### Related docs

| File | Role |
|------|------|
| `output/BONK_STYLE_REASSESSMENT.md` | Profit / Bonk economics re-score |
| `output/FINDINGS.md` | Original exploit-screen narrative |
| `output/confirm-all/SUMMARY.md` | Liquid-ranked confirmation |
| `output/EXPLOIT_CONFIRMATION.md` | BASIS empty + Grape partial |
| `output/LUNCH_LADY_EVAL.json` | LLC deep config |

### Regenerate inputs

```bash
npm run audit
npm run prioritize
# then confirm-all against CRITICAL+HIGH (or widen severity filter first)
node src/confirm-all.js   # or: npm run confirm-all
```

---

## One-line anchor

> Out of **4485** Realms DAOs, **~3066** have a community vote path shape; after scanning **905** soft-severity realms for native-treasury assets, **36** have **both** a working public community path **and** material NT balances (stables **or** other tokens). **That set of 36 is the project anchor**, sorted shortest vote → longest.