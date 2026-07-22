# Tipping lists — Bonk-style community path

**Generated from:** `governances.json` + `confirm-all` + `exploitable.json`  
**Scope:** Community can propose + Yes threshold set + tipping **not Disabled**.  
**Sort:** shortest `baseVotingTime` → cool-off → Yes%.  
**Bags:** native-treasury SOL/USDC/other tokens (names/amounts when known). No addresses.  

> Tip reminder: **Early** = can pass as soon as Yes hits bar. **Strict** = can pass early only when outcome is locked. **Disabled** excluded.

---

## List 1 — Early tipping (funded NT bags)

Material NT (liquid ≥ $50 or other ≥ $50) from confirm-all. **Only 3** in the funded set.

| # | Vote | Cool | Full | DAO | Yes% | Veto | Treasury / tokens | Gov token market |
|--:|-----:|-----:|-----:|-----|-----:|------|-------------------|------------------|
| 1 | **24h** | 0h | 24h | **DagoDAO** | 2% | 2% | 1.31 SOL; other tokens ~$3,948 | gov market unknown/thin |
| 2 | **24h** | 0h | 24h | **Bitmon World** | 10% | off | 1.44 SOL | gov market unknown/thin |
| 3 | **66h** | 6h | 72h | **DED-DAO** | 50% | 50% | 15.37 SOL | DED mcap~$33,529 pool~$12,147 |

### Early notes

- **DagoDAO:** NFT plugin DAO; “other tokens” on NT; Early + 2% Yes; easy 2% council veto. Not a normal SPL buy.
- **Bitmon World:** ~1.4 SOL; 10% Yes; veto off; 24h max (can tip sooner).
- **DED-DAO:** ~15 SOL; **50% Yes** (hard); Early with 66h vote + 6h cool.

### Early — also in CRITICAL/HIGH scan but empty/dust NT

Config has Early + community propose, but no material treasury in confirm-all (still path-shaped):

| Vote | DAO | Yes% | Veto | Bag |
|-----:|-----|-----:|------|-----|
| 12h | CTO | 15% | off | 0.02 SOL |
| 24h | COCOMAX DAO | 1% | 1% | 0.11 SOL; $1 USDC |
| 24h | Papaya dao | 1% | 60% | 0.05 SOL |
| 24h | Test Dao for Dogs | 1% | 100% | 0.06 SOL |
| 24h | creative club | 60% | 60% | $2 USDC |
| 48h | Realms Consensus HK | 7% | 65% | 0.05 SOL |
| 60h | Noahs Ark DAO | 20% | off | 0.04 SOL |
| 71h | Pawn DAO | 15% | off | 0.18 SOL |
| 108h | Thugz Life NFT | 5% | 91% | 0.41 SOL; $5 USDC |
| 120h | MEAN DAO | 10% | 0% | dust/small liq~$0 other~$1 |
| 168h | TrueSight DAO - governance | 1% | off | dust/small liq~$21 other~$0 |
| 168h | Grind SZN | 33% | 60% | 0.50 SOL |

Config-wide (all 4485 DAOs): **68** realms have Early + community propose; most unscanned or empty.

---

## List 2 — Strict tipping (not Early, not Disabled) — funded NT bags

Same inclusion: community path + material NT.

| # | Vote | Cool | Full | DAO | Yes% | Veto | Treasury / tokens | Gov token market |
|--:|-----:|-----:|-----:|-----|-----:|------|-------------------|------------------|
| 1 | **48h** | 0h | 48h | **DarkDAO** | 10% | 60% | 7.43 SOL; $19 USDC; tokens: DARK~$9,428, Bonk~$61, ?~$19, MEW~$8 | DARK mcap~$68,387 pool~$6,349 |
| 2 | **72h** | 0h | 72h | **Bears Reloaded** | 1% | 0% | 2.70 SOL |  mcap~$0 pool~$0 |
| 3 | **72h** | 0h | 72h | **Epics DAO** | 1% | 0% | 1.44 SOL | gov market unknown/thin |
| 4 | **72h** | 0h | 72h | **Bonke DAO** | 2% | off | 3.68 SOL | gov market unknown/thin |
| 5 | **72h** | 0h | 72h | **Mango** | 2% | off | 0.44 SOL; other tokens ~$55 | MNGO mcap~$25,639,557 pool~$33,068 |
| 6 | **72h** | 0h | 72h | **Grape** | 5% | 5% | 502.32 SOL; $239,604 USDC; tokens: ?~$237,604, GRAPE~$39,000, mSOL~$3,201, ?~$2,000 | GRAPE mcap~$72,230 pool~$3,629 |
| 7 | **72h** | 0h | 72h | **GnomieDAO** | 20% | off | 1.00 SOL | gov market unknown/thin |
| 8 | **72h** | 0h | 72h | **Dual DAO** | 51% | 0% | 0.03 SOL; other tokens ~$175 | DUAL mcap~$0 pool~$13 |
| 9 | **72h** | 0h | 72h | **Psy Finance** | 51% | 51% | 373.56 SOL; $538,533 USDC; other tokens ~$42,819 | gov market unknown/thin |
| 10 | **72h** | 0h | 72h | **Metaplex DAO** | 60% | 60% | 132.01 SOL; tokens: MPLX~$4,165,005, MPLX~$3,402,198 | MPLX mcap~$12,155,528 pool~$839,956 |
| 11 | **168h** | 0h | 168h | **Pyth Governance** | 50% | off | 309.63 SOL; $115,703 USDC; tokens: ?~$115,656, ?~$46, ? | PYTH mcap~$380,682,441 pool~$275,692 |

### Strict notes

- **DarkDAO:** 10% Yes (best Strict path in list may vary by gov), DARK bag + SOL/USDC; pool thin vs 7–10% Yes.
- **Grape:** large SOL+USDC; if a gov is Strict in config, path can tip when locked — re-check which gov holds the big NT (multi-gov).
- **Metaplex / Pyth:** large bags mostly own gov token or high Yes%; expensive capture.
- **Psy Finance:** big stables; often council-gated on soft community — verify propose path live.
- **Bonke / Gnomie / Bears / Epics:** small SOL; markets thin or high Yes%.

---

## Quick compare

| List | Meaning | Funded count |
|------|---------|-------------:|
| **Early** | Can finish as soon as Yes hits threshold | **3** |
| **Strict** | Can finish early only when win is locked | **11** |
| Disabled (not listed) | Must wait full vote clock | most of anchor |

## Shortest clocks first (funded only)

**Early:** DagoDAO & Bitmon (24h) → DED-DAO (66h+6h cool).  
**Strict:** DarkDAO (48h) → cluster at 72h → Pyth (168h).

---

*Related: `BONK_PATH_ANCHOR.md`, `BONK_STYLE_REASSESSMENT.md`*