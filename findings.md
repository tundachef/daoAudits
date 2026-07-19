# DAO Governance Exploit Findings

**Generated:** 2026-07-18  
**Scope:** Solana Realms CRITICAL + HIGH configs → deep treasury verification on 160 realms  
**Patterns in scope:** Bonk-style vote buy, dead-DAO residual authority, council capture, mint-authority inflation  
**Data:** `exploitable.json`, Jupiter holders/mcap, DexScreener pools, on-chain native-treasury PDAs  

> **Disclaimer:** Research / defensive audit only. Figures are approximate (spot mcap × yes%, no full slippage sim). Council veto, voter-weight plugins, and max-vote-weight sources can invalidate a path. Always re-verify on-chain before conclusions.

---

## Executive summary

| Outcome | Count | Meaning |
|---------|------:|---------|
| EXPLOITABLE (automated) | 17 | Gov-owned value + open path + rough ROI ≥ ~1.3× or mint-authority path |
| CONDITIONAL | 4 | Value + path, but illiquid / veto / needs manual checks |
| UNECONOMIC | 7 | Path open but capture cost ≥ treasury |
| NOT_EXPLOITABLE | 132 | Empty vault or no workable path |

**Most CRITICAL/HIGH configs are not profitable.** Soft Realms settings are common; **governance-owned assets are not.**

### Alarm legend

| Level | Meaning |
|-------|---------|
| 🔴 | Real external $ under governance + open path |
| 🟠 | Serious config / custody / mint-authority risk; public +EV weak |
| 🟡 | Soft config; own-token bag, veto, or thin liquidity |
| ⚪ | Noise / test / empty |

---

## Timing & transaction model (Solana Realms)

Times assume **mainnet, competent operator, no defender response**. Voting duration is dominated by `baseVotingTime` (often **1–5 days**). Many of these realms have **`minInstructionHoldUpTime = 0`** (no post-pass timelock).

### Path A — Bonk-style buy → drain

| Phase | What happens | Rough txs | Wall-clock |
|-------|----------------|----------:|------------|
| 1. Accumulate | DEX/CEX buys to build yes% of vote weight | **5–500+** (size / liquidity) | **Minutes → days** (Bonk historical: multi-day quiet accumulation) |
| 2. Wallet prep | ATAs, wrap SOL if needed | **1–5** | Minutes |
| 3. Join realm | Create token-owner record + deposit community tokens | **1–3** | Minutes |
| 4. Propose | Create proposal + attach transfer instruction(s) | **1–5** | Minutes |
| 5. Vote | Cast YES (may tip early if tipping enabled) | **1** | Immediate after deposit |
| 6. Wait voting period | `baseVotingTime` (if no early tip / full period) | 0 | **Typically 1–5 days** (realm-specific; often 86400–432000s) |
| 7. Finalize / queue | Finalize vote if needed; execute each instruction (0 hold-up) | **1–N** (N = # assets/instructions) | Minutes after vote succeeds |
| 8. Exit | Sell loot / bridge | **5–100+** | Hours–days |

**Governance-only subtotal (after tokens in hand):** ~**5–15 txs**, **~1–5 days** wall-clock (voting wait).  
**End-to-end with buy:** ~**20–500+ txs**, **~1 day (small/liquid) → 1–2 weeks (large/illiquid)**.

### Path B — Mint-authority community inflation → drain

| Phase | txs | Wall-clock |
|-------|----:|------------|
| Mint votes (authority key) | **1–10** | Minutes |
| Deposit + propose + vote + execute | **5–12** | **Same as Path A voting wait** (1–5 days) unless tipping ends early |
| **Total** | **~10–25** | **Hours → ~5 days** |

Only the **mint authority holder** (or compromised key) can do this — not a random user.

### Path C — Mintable / capturable council → drain

| Phase | txs | Wall-clock |
|-------|----:|------------|
| Mint council seat(s) or obtain seat | **1–5** | Minutes–days (if secondary market) |
| Deposit council + propose + vote | **3–8** | Often **shorter** than community (depends on council voting time) |
| Execute drain | **1–N** | Minutes if hold-up = 0 |
| **Total** | **~8–20** | **Hours → ~3 days** typical |

### Path D — Dead residual / first proposal on abandoned realm

Same as Path A or C, but defender attention is low.  
**Time risk is low** after voting starts; **total still gated by voting period**.

### Path E — Historical reference: BarnBridge (EVM, not Solana)

Buy token → stake → propose → wait timelock → upgrade proxy → drain approvals.  
**Wall-clock:** ~**days to ~1–2 weeks** (vote + timelock).  
**txs:** dozens (deploy proxy, vote, upgrade, many `_takeUnderlying` pulls).  
Listed for pattern comparison only.

---

## Quick reference table

| Priority | DAO | Alarm | Path | Gov treasury (paper) | Est. capture cost | Rough ROI | ~Time end-to-end | ~Txs total |
|----------|-----|-------|------|---------------------:|------------------:|----------:|-----------------:|-----------:|
| 1 | **Grape** | 🔴 | Bonk buy-drain | ~$319k (~$280k ext.) | ~$2.9k | ~110× paper | **2–7 days** | **30–150** |
| 2 | **BASIS DAO** | 🔴 | Bonk buy-drain | ~$8.0k | ~$30 | ~260× paper | **1–4 days** | **15–40** |
| 3 | **Jito** | 🟠 | Bonk buy-drain | ~$115M (mostly JTO) | ~$2.7M | 42× paper / bad on external-only | **1–3 weeks** | **200–2000+** |
| 4 | **Metaplex DAO** | 🟠 | Bonk / mint-auth | ~$7.6M (mostly MPLX) | ~$122k buy | 62× paper | **1–2 weeks** | **50–300** |
| 5 | **Marinade DAO** | 🟠 | Bonk buy-drain | ~$5.7M (mostly MNDE) | ~$264k | 22× paper; liq fails | **Likely infeasible cleanly** | **N/A / 500+** |
| 6 | **Xandeum DAO** | 🟠 | Bonk (illiquid) | ~$106k paper | ~$3.1k | Cond. | **3–14 days** | **50–200** |
| 7 | **SolBlaze DAO** | 🟡 | Bonk | ~$37k | ~$13k | ~2.8× | **2–7 days** | **40–150** |
| 8 | **Curetopia** | 🟠 | Mint community | ~$30k CURES | Auth only | Insider | **1–5 days** | **10–25** |
| 9 | **CyreneAI** | 🟠 | Mint council | ~$16k | Auth only | Insider | **1–3 days** | **8–20** |
| 10 | **DarkDAO** | 🟡 | Bonk | ~$10k | ~$4.8k | ~2.1× | **2–7 days** | **30–100** |
| 11 | **Batbrigade…** | 🟡 | Bonk | ~$4.6k | ~$1.1k | ~4× | **2–5 days** | **25–80** |
| 12 | **Jungle DeFi Comm.** | 🟠 | Mint community | ~$3.3k | Auth only | Insider | **1–5 days** | **10–25** |
| — | Bonk DAO (post) | 🟡 | Bonk | ~$248k left | ~$2.6M | **0.1× UNECONOMIC** | — | — |
| — | Raydium / Pyth / SnackCloset | 🟡/⚪ | Soft config | Low / empty / noise | High or N/A | No | — | — |

---

## Detailed findings

### 1. Grape — 🔴 best public mid-tier money case

| Field | Value |
|-------|--------|
| Realm | `By2sVGZXwfQq6rAiAM3rNPJ9iQfb5e2QhnF4YjJ4Bip` |
| Realms UI | https://app.realms.today/dao/By2sVGZXwfQq6rAiAM3rNPJ9iQfb5e2QhnF4YjJ4Bip |
| Community mint | GRAPE · ~11.7k holders · mcap ~$72k · liq ~$3.6k |
| Threshold | **4% Yes** · community can propose · **0 hold-up** · council **veto ON** |
| Gov treasury | ~**$319k** paper; ~**$238k USDC** + ~**496 SOL** + mSOL/JUP dust on native treasuries |
| Est. cost | ~**$2.9k** spot (4% mcap); real cost higher (thin book) |
| Paper ROI | ~**110×** |

**Exploit path**
1. Accumulate ~4% GRAPE vote weight (DEX; expect heavy slippage).  
2. Deposit into Realms.  
3. Create proposal: transfer USDC + SOL (+ other SPL) from native treasury PDAs to attacker.  
4. Vote YES; wait voting period (or tip if enabled).  
5. Execute immediately if hold-up remains 0.  
6. **If council veto is live and used → fail.**

| Metric | Estimate |
|--------|----------|
| **Time (best case, liquid enough OTC)** | **~2–4 days** (1 vote period + exec) |
| **Time (realistic, thin DEX only)** | **~5–14 days** (slow accumulation + vote) |
| **Txs — accumulate** | **20–100** (many small swaps) |
| **Txs — governance** | **6–15** (deposit, propose multi-ix, vote, finalize, execute × assets) |
| **Txs — total** | **~30–150** |
| **Txs — execute phase only** | **2–8** (one per major transfer instruction) |

---

### 2. BASIS DAO — 🔴 small vault, extreme paper ROI

| Field | Value |
|-------|--------|
| Realm | `4egfZcetidvkusXsKEbKaERncRL7RvqvDRSCHrgGoqEn` |
| Token | BASIS · ~113 holders · mcap ~$3k · liq ~$2.7k |
| Threshold | **1% Yes** · propose open · **0 hold-up** · **no council veto flag** |
| Gov treasury | ~**$8.0k** (SOL/USDT/USDC-style holdings in scan) |
| Est. cost | ~**$30** spot |
| Paper ROI | ~**260×** |

**Exploit path:** buy ~1% BASIS → deposit → propose drain → vote → execute.

| Metric | Estimate |
|--------|----------|
| **Time** | **~1–4 days** (mostly voting wait) |
| **Txs — buy** | **3–15** |
| **Txs — governance** | **5–12** |
| **Txs — total** | **~15–40** |

**Caveats:** Tiny token market; re-verify vault balances and that governed accounts still hold those assets. Low holder count can mean concentration risk (someone else already has 1%).

---

### 3. Jito — 🟠 critical custody design, weak public +EV

| Field | Value |
|-------|--------|
| Realm | `jjCAwuuNpJCNMLAanpwgJZ6cdXzLPXe2GfD6TaDQBXt` |
| Token | JTO · ~84k holders · mcap ~$273M · liq ~$257k |
| Threshold | **1% Yes** · propose open · **0 hold-up** · **council veto ON** |
| Native treasury | ~**12,000 SOL** + **~209M JTO** + LST dust (~**$115M** paper) |
| External (non-JTO) | ~**$1.0M** |
| Est. cost | ~**$2.7M** (1% mcap) |
| Paper ROI | ~42× on full bag; **&lt;1× on external-only** |

**Exploit path:** same Bonk buy-drain; optional note that **council mint is mintable** (authority footgun, not public mint).

| Metric | Estimate |
|--------|----------|
| **Time — accumulate 1% JTO** | **~3–14 days** (must avoid blowing market; liq thin vs size) |
| **Time — vote + exec** | **+1–5 days** |
| **Time — total** | **~1–3 weeks** |
| **Txs — accumulate** | **200–2000+** (split orders / multi-venue) |
| **Txs — governance** | **8–20** |
| **Txs — execute multi-asset** | **5–15** |
| **Txs — total** | **~200–2000+** |

**Blockers:** council veto; dumping JTO treasury crushes price; major-protocol response.

---

### 4. Metaplex DAO — 🟠 large MPLX vault + mint authority

| Field | Value |
|-------|--------|
| Realm | `DA5G7QQbFioZ6K33wQcH8fVdgFcnaDjLD7DLQkapZg5X` |
| Token | MPLX · mcap ~$12M · liq ~$845k · holders ~24k |
| Threshold | **1% Yes** · veto ON · 0 hold-up |
| Treasury | ~**$7.6M** mostly MPLX (~$10k external) |
| Est. buy cost | ~**$122k** |
| Extra path | **Community mint still has mintAuthority** |

**Path A (public buy):** Bonk-style — same structure as Jito, smaller size.  
**Path B (authority):** mint MPLX votes → deposit → drain (if you control mint authority).

| Metric | Path A (buy) | Path B (mint auth) |
|--------|--------------|--------------------|
| **Time** | **~5–14 days** | **~1–5 days** |
| **Txs** | **~50–300** | **~10–25** |

---

### 5. Marinade DAO — 🟠 config alarm, market path broken

| Field | Value |
|-------|--------|
| Realm | `899YG3yk4F66ZgbNWLHriZHTXSKk9e1kvsKEquW7L6Mo` |
| Token | MNDE · 2% Yes · mcap ~$13M · **liq ~$7k** |
| Treasury | ~**$5.7M** mostly MNDE |
| Est. cost | ~**$264k** spot — **cannot buy cleanly** at that liq |

| Metric | Estimate |
|--------|----------|
| **Time** | **Infeasible via DEX**; OTC weeks? |
| **Txs** | **N/A** for clean market path; **500+** if forced through thin books |

---

### 6. Xandeum DAO — 🟠 conditional

| Field | Value |
|-------|--------|
| Realm | `5JpYydB2VFcxbPGr8xmpefmJw86GQELCk7cB132wRXCa` |
| Yes | **1%** · veto ON · paper treasury ~$106k · cost ~$3.1k · **very thin liq (~$640)** |

| Metric | Estimate |
|--------|----------|
| **Time** | **3–14 days** if accumulation possible |
| **Txs** | **~50–200** |

---

### 7. SolBlaze DAO — 🟡 marginal

| Field | Value |
|-------|--------|
| Treasury ~$37k · Yes **2%** · cost ~$13k · ROI ~2.8× · veto ON · mostly own token |

| Metric | Estimate |
|--------|----------|
| **Time** | **2–7 days** |
| **Txs** | **~40–150** |

---

### 8. Curetopia — 🟠 mint-authority path

| Field | Value |
|-------|--------|
| Realm | `…` (see `exploitable.json`) |
| Path | **MINT_COMMUNITY_THEN_DRAIN** |
| Treasury | ~**$30k** CURES in native treasury |
| Public mint? | **No** — only mint authority |

| Metric | Estimate |
|--------|----------|
| **Time** | **1–5 days** (mint minutes + vote wait) |
| **Txs** | **~10–25** |

---

### 9. CyreneAI — 🟠 mintable council

| Field | Value |
|-------|--------|
| Path | **MINT_COUNCIL_THEN_DRAIN** |
| Treasury | ~**$16k** (mostly CYAI) + ~9 SOL |

| Metric | Estimate |
|--------|----------|
| **Time** | **1–3 days** |
| **Txs** | **~8–20** |

---

### 10. DarkDAO — 🟡

| Field | Value |
|-------|--------|
| Yes **7%** · treasury ~$10k · cost ~$4.8k · ROI ~2.1× · veto ON · mostly DARK |

| Metric | Estimate |
|--------|----------|
| **Time** | **2–7 days** |
| **Txs** | **~30–100** |

---

### 11. Batbrigade Community DAO v1 7 — 🟡

| Field | Value |
|-------|--------|
| Yes **2%** GUANO · ~$4.6k treasury · cost ~$1.1k · veto ON |

| Metric | Estimate |
|--------|----------|
| **Time** | **2–5 days** |
| **Txs** | **~25–80** |

---

### 12. Jungle DeFi Community DAO — 🟠 mint community

| Metric | Estimate |
|--------|----------|
| **Time** | **1–5 days** |
| **Txs** | **~10–25** (authority path) |

---

## Paths that failed the profit test (still document)

### Bonk DAO (canonical, post-incident) — UNECONOMIC now

| Field | Value |
|-------|--------|
| Realm | `84pGFuy1Y27ApK67ApethaPvexeDWA66zNV8gm38TVeQ` |
| Config | Still **1% Yes**, 0 hold-up style surface |
| Remaining gov assets | ~**$248k** paper |
| Cost to 1% | ~**$2.6M** |
| ROI | **~0.1×** |

Historical attack: multi-day accumulation + ~6 day proposal window; **~$4M → ~$20M**.  
**Today:** same path shape, **not +EV**.

| Metric | Historical (approx) | Today |
|--------|---------------------|--------|
| **Time** | **~5–10 days** | Same shape, no profit |
| **Txs** | **Hundreds** (buys) + **~10–20** gov | Same |

### Raydium DAO / Pyth / Play DAO — UNECONOMIC or noise

Soft thresholds; remaining gov-owned value ≪ cost of yes%. Some SOL was **mint account** accounting, not free treasury.

### SnackClosetDAO (ISLAND) — ⚪ not exploitable for $

| Signal | Reality |
|--------|---------|
| Config | 1% Yes, 0 hold-up, can propose — **alarming** |
| “100 SOL treasury” | **Personal system wallet**, not native treasury |
| Governed vault | **Empty / missing** |
| Mint ISLAND | **mintAuthority = null** (users cannot mint) |
| **Time / txs to profit** | **N/A — no prize** |

---

## Transaction cookbook (Realms Bonk-style)

Concrete instruction-level sketch (counts are per successful run):

```
# Setup (once)
1  create ATA(s) for community mint
2  create TokenOwnerRecord (if first time in realm)
3  deposit governing tokens

# Attack proposal
4  create proposal
5  insert transaction / add instructions (SOL transfer, SPL transfers…)  // 1 tx per ix batch
6  sign off / finalize proposal for voting          // sometimes combined

# Vote
7  cast vote (Yes)

# After voting succeeds (holdUp = 0)
8  finalize vote (if required by client)
9  execute transaction (may be 1 execute per instruction account set)
10 execute remaining ix…
```

| Bundle | Typical count |
|--------|--------------:|
| First-time realm user setup | 2–4 |
| Proposal with 1 SOL + 3 SPL drains | 4–8 |
| Vote + finalize + execute all | 3–10 |
| **Governance core** | **~8–15** |
| Plus market buys | **+N** |

**Time critical path after proposal is live:**

```
t=0          proposal created (public)
t=0…T_vote   voting (baseVotingTime; often 24h–5d; tip may shorten)
t=T_vote     vote succeeds
t=T_vote+ε   execute (if holdUp=0)  → minutes
t=T_vote+H   execute (if holdUp=H) → +H seconds
```

BarnBridge-style EVM residual: extra **timelock hours–days** + **upgrade tx** + **per-victim drain txs** (92 wallets ≈ 92+ pulls).

---

## Methodology notes

1. **Treasury** = balances on **native-treasury PDA** (`["native-treasury", governance]`) and **governedAccount** only.  
2. **Personal wallets** next to a realm (e.g. SnackCloset 100 SOL) are **not** counted as loot.  
3. **Capture cost** ≈ `yesPct% × community mcap` (spot). Slippage, CEX, and vote-weight plugins not fully modeled.  
4. **Council veto** flips many “EXPLOITABLE” rows to practical fail if seats are active.  
5. **Own-token treasuries** (JTO/MPLX/MNDE) inflate paper USD; selling them is not face-value cash.  
6. **Mintable** = mint authority key exists — **not** open minting for users.

### Commands to regenerate

```bash
npm run audit            # structural + market enrich
npm run prioritize       # rank + SOL probes
npm run exploit-screen   # gov-owned treasury + paths
```

Artifacts: `output/exploitable.json`, `output/EXPLOITABLE.md`, `output/PRIORITIZED.md`, this file.

---

## Recommended next verifications (per top target)

For **Grape**, **BASIS**, **Jito** before treating as confirmed:

1. Live `baseVotingTime` / tipping / cool-off on each governance.  
2. Whether **council token-owner records** have deposits (veto live?).  
3. `communityMintMaxVoteWeightSource` (full supply vs deposited-only).  
4. Voter-weight **addin/plugin** (can block raw token deposits).  
5. Proposal instruction allowlist / what the governance can actually sign.  
6. Fresh token account balances on native treasuries.

---

## One-line takeaways

- **Exploitable for public profit (best candidates):** **Grape**, **BASIS** — days of work, tens to low hundreds of txs, veto/liquidity caveats.  
- **Exploitable only with keys / authority:** Curetopia, CyreneAI, Jungle DeFi, other mintable council/community.  
- **Alarming but not clean public +EV:** Jito, Metaplex, Marinade (huge custody, veto, own-token, or illiquid).  
- **Most CRITICAL/HIGH:** empty vaults — **not worth exploit time**.  
- **Typical successful Realms drain clock:** **~1–5 days** after tokens are ready (voting), plus buy time; **~8–15 governance txs** + **N buy txs**.