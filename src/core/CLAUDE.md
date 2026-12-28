# core: state, sync, coins

Read `docs/sync-guide.md` and use the skill `sync-change` before touching anything that saves, loads, merges or moves coins.

- Never use `Date.now()` for data: `familyNow()`, `stamp()`, `nextVersion()`.
- Config changes (tasks, caps, zones, kids): `saveState(true, false, 'config')`. Kid data: `saveState(true)`.
- Every balance change needs a ledger entry with `id`, `type`, `points` and `time`.
- Never write weekly progress directly; it is derived from history.
- Every day or task is paid once. No bonus on top for doing it several days in a row.
- Show and record task prices with `getLiveTaskPoints(task)`, not `basePoints`.
- The family's tasks and points live in Firebase. `DEFAULT_TASKS` is only a seed, so changing it is not how to change their prices.
