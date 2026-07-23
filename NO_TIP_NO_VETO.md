# DAOs: community tipping **Disabled** + council veto **off**

**Source:** `src/governances.json`, `output/confirm-all/*`, `exploitable.json`  

### Inclusion rules

For at least one governance on the realm:

1. Community **can propose** (min ≠ max u64)
2. Community **Yes threshold** set (YesVotePercentage / quorum, not disabled)
3. Community vote tipping = **Disabled** → no early tip; full `baseVotingTime` (+ cool-off)
4. Council **veto disabled**

**Sort:** least voting period → longest (`baseVotingTime`, then cool-off, then Yes%).  
If several govs match, the **shortest-clock** matching gov is used (not always the richest vault).

---

## Counts

| Set | Count |
|-----|------:|
| Matching filter (all severities) | **673** |
| + material NT in confirm-all | **4** |

---

## A. Funded bags (main list) — short → long

| # | Vote | Cool | Full clock | DAO | Yes% | Treasury / tokens | Gov market |
|--:|-----:|-----:|-----------:|-----|-----:|-------------------|------------|
| 1 | **12h** | 12h | **24h** | **Mango** | 1% | 0.44 SOL; other tokens ~$55 | MNGO mcap~$25,639,557 pool~$33,068 |
| 2 | **72h** | 0h | **72h** | **SolMan** | 20% | 28.72 SOL; $1,083 USDC; other tokens ~$10,900 | SMAN mcap~$41,802 pool~$5,224 |
| 3 | **72h** | 24h | **96h** | **Marinade DAO** | 2% | 1.24 SOL; tokens: MNDE~$2,889,120, MNDE~$2,127,418, MNDE~$679,323, mSOL~$3,100 | MNDE mcap~$13,177,361 pool~$7,234 |
| 4 | **168h** | 0h | **168h** | **Pyth Governance** | 1% | 309.63 SOL; $115,703 USDC; tokens: ?~$115,656, ?~$46, ? | PYTH mcap~$380,682,441 pool~$275,692 |

### Funded detail

#### Mango

- Realm: `DPiH3H3c7t47BMxqTxLsuPQpEC6Kne8GA9VXbxpnZxFE`
- Matching gov: `7D6tGmaMyC8i73Q8X2Fec2S1Zb5rkyai6pctdMqHpHWT`
- Yes **1%** · tip **Disabled** · veto **off** · hold-up **0s**
- Clock: vote **12.0h** + cool **12.0h** = full **24.0h**
- Bag: 0.44 SOL; other tokens ~$55
- Market: MNGO mcap~$25,639,557 pool~$33,068

#### SolMan

- Realm: `DpyutQ7295WyuKsq16C6dhmrQxaCNPv2prSGDAACMvGK`
- Matching gov: `AerBS9dekHyivvhceg68cjyprYg5TNJyHREqjJJXYtin`
- Yes **20%** · tip **Disabled** · veto **off** · hold-up **0s**
- Clock: vote **72.0h** + cool **0.0h** = full **72.0h**
- Bag: 28.72 SOL; $1,083 USDC; other tokens ~$10,900
- Market: SMAN mcap~$41,802 pool~$5,224

#### Marinade DAO

- Realm: `899YG3yk4F66ZgbNWLHriZHTXSKk9e1kvsKEquW7L6Mo`
- Matching gov: `23xVZXQrHAZ4rm4nWKAM5eTLeUFmstbs42KF21PA4Ayo`
- Yes **2%** · tip **Disabled** · veto **off** · hold-up **0s**
- Clock: vote **72.0h** + cool **24.0h** = full **96.0h**
- Bag: 1.24 SOL; tokens: MNDE~$2,889,120, MNDE~$2,127,418, MNDE~$679,323, mSOL~$3,100
- Market: MNDE mcap~$13,177,361 pool~$7,234

#### Pyth Governance

- Realm: `4ct8XU5tKbMNRphWy4rePsS9kBqPhDdvZoGpmprPaug4`
- Matching gov: `6Rt2XJpJBzEpvX7xhjWGJ5pY8GcUjJJdFeUywZqP1U6B`
- Yes **1%** · tip **Disabled** · veto **off** · hold-up **0s**
- Clock: vote **168.0h** + cool **0.0h** = full **168.0h**
- Bag: 309.63 SOL; $115,703 USDC; tokens: ?~$115,656, ?~$46, ?
- Market: PYTH mcap~$380,682,441 pool~$275,692

---

## B. Full matching set (673) — by vote band

| Vote band | Count |
|----------:|------:|
| <1h | 5 |
| 1–24h | 60 |
| 24–72h | 596 |
| 72–168h | 12 |
| >168h | 0 |

Most are empty tests / dust / unscanned MEDIUM-LOW. Below: **Yes ≤ 5%** and **vote ≤ 72h**, empty or unscanned (path shape only).

| Vote | Cool | DAO | Yes% | Bag status |
|-----:|-----:|-----|-----:|------------|
| 1.0h | 0.0h | BASIS DAO | 1% | empty/dust (liq~$0) |
| 1.0h | 0.0h | Test coin dao | 1% | empty/dust (liq~$0) |
| 1.0h | 0.0h | oktest | 1% | empty/dust (liq~$0) |
| 1.0h | 0.0h | tester coins | 1% | empty/dust (liq~$0) |
| 1.0h | 0.0h | testers | 1% | empty/dust (liq~$0) |
| 1.0h | 0.0h | testest | 1% | empty/dust (liq~$0) |
| 1.0h | 0.0h | tstercoindao | 1% | empty/dust (liq~$0) |
| 2.4h | 0.0h | COPE | 1% | empty/dust (liq~$1) |
| 2.4h | 0.0h | JUST DAO IT | 1% | empty/dust (liq~$1) |
| 2.4h | 0.0h | OG GAMES | 1% | empty/dust (liq~$2) |
| 2.4h | 0.0h | PoopCoin | 1% | empty/dust (liq~$0) |
| 2.4h | 0.0h | Poopcoin | 1% | empty/dust (liq~$1) |
| 2.4h | 0.0h | SupraRay | 1% | empty/dust (liq~$0) |
| 2.4h | 0.0h | TGDAO | 1% | empty/dust (liq~$2) |
| 2.4h | 1.0h | Liquid Coin | 1% | empty/dust (liq~$0) |
| 2.4h | 24.0h | skibidisonic | 1% | empty/dust (liq~$0) |
| 3.6h | 0.0h | Apex Coin | 1% | empty/dust (liq~$0) |
| 3.6h | 0.0h | In the Trenches '01 | 1% | empty/dust (liq~$0) |
| 4.8h | 0.0h | PoopC | 1% | empty/dust (liq~$1) |
| 6.0h | 0.0h | Daddy Dean | 1% | empty/dust (liq~$1) |
| 7.2h | 0.0h | DAOSZN | 1% | empty/dust (liq~$1) |
| 7.2h | 0.0h | RealmsDAOs | 1% | empty/dust (liq~$1) |
| 7.2h | 0.0h | RetarDAO | 1% | empty/dust (liq~$1) |
| 8.4h | 0.0h | Don't Buy | 1% | empty/dust (liq~$1) |
| 8.4h | 0.0h | cmon bruh | 1% | empty/dust (liq~$1) |
| 24.0h | 0.0h | FactBrah | 1% | empty/dust (liq~$5) |
| 24.0h | 0.0h | FiveM | 1% | empty/dust (liq~$1) |
| 24.0h | 0.0h | Get The NFT | 1% | empty/dust (liq~$0) |
| 24.0h | 0.0h | Memecoin | 1% | empty/dust (liq~$8) |
| 24.0h | 0.0h | PIIGDAO | 1% | empty/dust (liq~$1) |
| 24.0h | 0.0h | TRUMPTRUMP | 1% | empty/dust (liq~$4) |
| 24.0h | 0.0h | Vaultoria | 1% | empty/dust (liq~$3) |
| 24.0h | 0.0h | WDEX | 1% | empty/dust (liq~$0) |
| 24.0h | 0.0h | WhaleSong | 1% | empty/dust (liq~$2) |
| 24.0h | 0.0h | OG GAMES | 4% | empty/dust (liq~$8) |
| 24.0h | 0.0h | Dean's List Grape | 5% | empty/dust (liq~$0) |
| 48.0h | 24.0h | BRUCE DAO TEST | 1% | empty/dust (liq~$0) |
| 48.0h | 24.0h | Cage man | 1% | empty/dust (liq~$0) |
| 48.0h | 24.0h | Lake DAO | 1% | empty/dust (liq~$0) |
| 48.0h | 24.0h | Lena | 1% | empty/dust (liq~$0) |
| 48.0h | 24.0h | PEEK DAO | 1% | empty/dust (liq~$0) |
| 48.0h | 24.0h | Test Council #1 | 1% | empty/dust (liq~$0) |
| 48.0h | 24.0h | Test484884 | 1% | empty/dust (liq~$0) |
| 48.0h | 24.0h | test1234324324 | 1% | empty/dust (liq~$0) |
| 48.0h | 24.0h | testfdgdfgfd | 1% | empty/dust (liq~$0) |
| 60.0h | 12.0h | 69test569 | 1% | empty/dust (liq~$0) |
| 60.0h | 12.0h | BEEMX | 1% | empty/dust (liq~$0) |
| 60.0h | 12.0h | BONK TEST | 1% | empty/dust (liq~$0) |
| 60.0h | 12.0h | BiteClubDAO | 1% | empty/dust (liq~$0) |
| 60.0h | 12.0h | BurnDAO (BurnSOL) | 1% | empty/dust (liq~$0) |
| 60.0h | 12.0h | Caffeinated | 1% | empty/dust (liq~$0) |
| 60.0h | 12.0h | Cargobike | 1% | empty/dust (liq~$0) |
| 60.0h | 12.0h | Curious Ones DAO | 1% | empty/dust (liq~$0) |
| 60.0h | 12.0h | DAO | 1% | empty/dust (liq~$0) |
| 60.0h | 12.0h | Deep Pockets DAO | 1% | empty/dust (liq~$1) |
| 60.0h | 12.0h | Dev Cat - CTO | 1% | empty/dust (liq~$0) |
| 60.0h | 12.0h | HampterCage DAO | 1% | empty/dust (liq~$0) |
| 60.0h | 12.0h | HarambeDAO | 1% | empty/dust (liq~$0) |
| 60.0h | 12.0h | INV DAO | 1% | empty/dust (liq~$0) |
| 60.0h | 12.0h | Labubians | 1% | empty/dust (liq~$0) |
| 60.0h | 12.0h | Legends DAO | 1% | empty/dust (liq~$0) |
| 60.0h | 12.0h | PROFITLAND | 1% | empty/dust (liq~$0) |
| 60.0h | 12.0h | Paul's Treasury | 1% | empty/dust (liq~$0) |
| 60.0h | 12.0h | STOG DAO | 1% | empty/dust (liq~$0) |
| 60.0h | 12.0h | Sun Bright Gov | 1% | empty/dust (liq~$0) |
| 60.0h | 12.0h | SuperExchange | 1% | empty/dust (liq~$0) |
| 60.0h | 12.0h | TestBioDAO | 1% | empty/dust (liq~$0) |
| 60.0h | 12.0h | Treasury final test | 1% | empty/dust (liq~$1) |
| 60.0h | 12.0h | Triple Red on Sol | 1% | empty/dust (liq~$0) |
| 60.0h | 12.0h | URO | 1% | empty/dust (liq~$0) |
| 60.0h | 12.0h | Urolithin A (pump.science) DAO | 1% | empty/dust (liq~$0) |
| 60.0h | 12.0h | UrolithinA DAO | 1% | empty/dust (liq~$0) |
| 60.0h | 12.0h | Whale's Tales | 1% | empty/dust (liq~$0) |
| 60.0h | 12.0h | You Are Beautiful Gov | 1% | empty/dust (liq~$1) |
| 60.0h | 12.0h | aldrin labs | 1% | empty/dust (liq~$0) |
| 60.0h | 12.0h | daoffff | 1% | empty/dust (liq~$0) |
| 60.0h | 12.0h | erly | 1% | empty/dust (liq~$0) |
| 60.0h | 12.0h | gov_svr | 1% | empty/dust (liq~$0) |
| 60.0h | 12.0h | sinDAO | 1% | empty/dust (liq~$1) |
| 60.0h | 12.0h | test1111111111 | 1% | empty/dust (liq~$0) |
| … | | *truncated; 234 more* | | |

---

## Notes

- **Disabled tip** = always wait full voting period (no Early/Strict shortcut).
- **Veto off** = council cannot veto this path (community No can still defeat if Yes fails the %).
- **Grape / LLC / Cyrene / Jito** etc. usually have **veto on** or different tip → **not** on this list.
- **SolMan** is the cleanest funded hit: Disabled tip, no veto, real SOL+USDC (Yes 20% still hard).
- **Pyth** may have other govs with Strict tip; this row is the matching **Disabled + no veto** gov only.

*Related: `TIPPING_LISTS.md`, `BONK_PATH_ANCHOR.md`*