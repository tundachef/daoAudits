# Grape DAO — Is council veto approval required to pass?

**DAO:** **Grape**  
**Realm:** `By2sVGZXwfQq6rAiAM3rNPJ9iQfb5e2QhnF4YjJ4Bip`  
**Realms UI:** https://app.realms.today/dao/By2sVGZXwfQq6rAiAM3rNPJ9iQfb5e2QhnF4YjJ4Bip  

---

## Short answer

**Veto approval is not required.**

A **Grape** community proposal can **Succeed on community Yes alone**.  
Council does **not** need to “approve” it.

Veto is the opposite: council can **kill** the proposal if they cast enough **Veto** votes. If they do nothing, veto does nothing.

---

## How it works (Grape)

| Actor | Role | Required for pass? |
|--------|------|--------------------|
| **Community (GRAPE)** | Cast **Yes** until weight ≥ **4%** of max community weight | **Yes** — this is what passes the vote |
| **Council (5 seats)** | Optional **Veto** | **No** — only matters if they actually veto |

```text
Community Yes ≥ 4%  AND  veto weight < threshold  →  Succeeded  →  execute (hold-up 0)
Community Yes ≥ 4%  AND  veto weight ≥ 3 (of max 5) →  Vetoed    →  no execute
Community Yes < 4%                                    →  Defeated  →  no execute
```

So while you wait the ~5 days on the main funded governance:

- You are waiting for the **community vote window** to finish (community tipping is **Disabled**).  
- You are **not** waiting for council to approve.  
- Council only matters if someone with deposited seats **casts Veto** during voting / cool-off.

---

## With what we measured on Grape

- **3 of 5** council seats are **deposited** (they *can* veto).  
- Threshold to tip **Vetoed** is **3** veto weight (50% of supply 5, with the program’s ceil math).  
- If those 3 **never cast Veto**, the proposal is **not** vetoed just because seats exist.  
- If those 3 **do cast Veto**, the proposal can go **Vetoed** even if community Yes is fine.

**Inactive deposited seats ≠ automatic veto.**  
**Veto requires casting a Veto vote.**

---

## One line

**On Grape: pass = community Yes threshold met and not vetoed. Council approval is not part of the pass condition.**