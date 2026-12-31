# Testing

`tools/smoke.cjs` runs both editions in a browser against a mock Firebase. It needs Playwright on `NODE_PATH`. Without `SUITES` it runs everything, which takes long; run groups side by side instead, but not more than three (a crowded machine makes the 3D tests time out):
```
SUITES=sync,clock,plain,blip,chaos,chaosplain,hold,week,deadline,zone node tools/smoke.cjs
SUITES=evening,list,tool,adaptive,egg,taken,weather,repeat,talk,jump,theme node tools/smoke.cjs
SUITES=chad,keeper,scene node tools/smoke.cjs
SUITES=visit node tools/smoke.cjs               # the UFO, several minutes
```
`SHOT_DIR=<folder>` saves screenshots. No test replaces a look at the real iPad: sound, microphone and speed.

## Sync
Never use the production database. `tools/smoke.cjs` has a mock that behaves like Firebase, including tags and 412.

| Suite | What it does |
| --- | --- |
| `clock` | wrong clocks, saves in the same moment, offline, a slow answer, one chest on two devices |
| `plain` | the same on a database without ETag support |
| `blip` | one failed read or save must not switch the protected saves off |
| `chaos` | four devices with wrong clocks do 70 random things on a slow network that drops out; then coins, ledger and prices must be exact on all of them |
| `chaosplain` | the same without ETag; prices may rarely fall back there, coins never |

```
SUITES=clock,plain,blip node tools/smoke.cjs
SUITES=chaos node tools/smoke.cjs               # new random choices each time
CHAOS=109 SUITES=chaos node tools/smoke.cjs     # the choices of seed 109
```
- **After every change to sync, run `chaos` and `chaosplain` with at least 20 seeds each** (four or five at a time). The bug that set a balance to 0 showed up in about 1 of 50 runs; one green run proves little.
- A failure prints its seed. The seed repeats the choices, not the exact network timing, so run it several times.
- **A test that fails only sometimes is a bug until proven otherwise.** Three real bugs of v63 first looked like flaky tests. Log every write (`name`, version, the changed field) and read the order.
- Add a new kind of action to the list `act` in `chaosTests()`, and extend the expected result.
- `cloudCtl.hold` delays a request, `cloudCtl.late` delays the answer (the way to test stale reads), `offline` cuts a device off, the last argument of `device()` shifts its clock.
