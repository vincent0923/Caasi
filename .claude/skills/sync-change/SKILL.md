---
name: sync-change
description: Safely change anything in Caasi that saves, loads, merges or moves coins (state, Firebase sync, ledger, prices, rewards, UFO prizes, daily coins). Use before editing such code and for bugs such as lost coins, double payments or devices that disagree.
---
# Change sync or coins

1. Read `docs/sync-guide.md` (what must stay true, and why), `docs/architecture.md` sections 3 and 4, and `docs/known-issues.md`.
2. For a bug, first write a failing case in `tools/smoke.cjs` with the mock database. Never use the production database.
3. Change the code. A new field needs a rule for merging; see "Adding something new" in the guide.
4. `SUITES=clock,plain,blip,sync node tools/smoke.cjs`, then `chaos` and `chaosplain` with 20 seeds each (`docs/runbooks/testing.md`).
5. A test that fails only sometimes is a bug until proven otherwise.
