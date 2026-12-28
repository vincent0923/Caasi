# Sync guide: several devices, one family

Read this before changing anything that saves, loads or merges data, or that moves coins.
How the code is built is in `docs/architecture.md` section 4. This file says **why**, and what must stay true.

> 中文摘要：多台设备同时使用时，时钟会不准、网络会断、两个人会同时修改。下面的规则保证金币不丢、不重复发，家长的修改不会互相盖掉。改同步代码之前先读，改完必须跑"混乱测试"。

## What must always be true
1. No coins are lost and none are paid twice, whatever the order, delay or repetition of saves.
2. When all devices are online and quiet, they all show the same data, and nobody writes any more.
3. Two parents who change different things both keep their change.
4. What was done offline arrives later without anybody doing anything.

## Rules
| Rule | Why | In the code |
| --- | --- | --- |
| Never use `Date.now()` or `new Date()` for data | Device clocks are wrong by seconds, minutes or a day | `familyNow()`, `familyDate()`, `stamp()`, `nextTime()` |
| Compare versions with "different", never "newer" | A slow device writes "older" times that are the latest truth | `nextVersion(...seen)`, `cloudAt`, `configUpdatedAt` |
| Same action, same id | Two devices, or a retry, must produce one record | `L-<submission>`, `L-THM-<theme>`, `L-UFO-<day>`; otherwise `uid()` |
| Every balance change has a ledger entry | The merge rebuilds the balance from entries the other side lacks | `state.ledger` |
| Write only on the copy you read | Otherwise the last writer erases the others | `readTagged()`, `writeTagged()`: ETag, `if-match`, on 412 read, merge, write again |
| One failed request proves nothing | A dropped connection looks like a refused header; giving up tags after it let a phone write over the other parent (fixed in v65) | `readTagged()`, `sendTagged()`, `NO_TAGS` |
| Merge, do not replace | Each side may hold something the other has not seen | `mergeKidBuckets()`, `merge3()` with `configBase` |
| Statuses only move forward | An old copy must not reopen a claimed reward | `SUB_RANK`, `RED_RANK` |
| Deleting needs a trace | Otherwise a device with an old copy brings it back | `deletedTaskIds`, `…-OFF` entries with `ownedPrizes()`, `configBase`, `forceResetAt` |
| Keep a "still to send" mark | The network fails in the middle of things | `dirty`, `configDirty`, `online` listener, next poll |
| Never write after a failed read | An unreadable copy is not an empty one | `writeKidBucket()`, `writeConfig()` |
| Reads and writes of one path take turns on a device | A slow old answer arrives after a newer save | `inConfigQueue()`, `kidPushes` |
| Merged data reaches `state` in the same step | A tap in between would save the old balance over the new one | `loadActiveKidIntoState()` right after `keepKidBucket()` |
| A device that never read the kid brings no balance | A freshly paired phone starts with 0 coins | `blind` in `mergeKidBuckets()` |
| Defaults filled in locally are not changes | They would beat the other parent's real change | `ensureDefaultTasksAndCaps()`, `loadState()`, `configOf()` |
| Missing and 0/empty are the same | Firebase drops `null`, `{}` and `[]` | `canon()`, `configOf()` |

## Adding something new
- **A new field in the family config**: add it to `getDefaultState()`, `configNow()`, `applyConfig()` and `BACKUP_FIELDS`. Lists need items with an `id`, or plain values.
- **A new field in a kid's profile**: decide how two copies merge in `mergeKidBuckets()`. Without a rule, the field of the base copy wins. Marks that only grow use `Math.max`, sets use a union.
- **A new reward or cost**: a fixed ledger id made from *what* is paid, `stamp()` as time, `saveState(true)`. The button needs a long press (`HOLD` in `src/kid/caasi-kid.js`).
- **A one-time upgrade of families**: raise a version such as `CATEGORIES_VERSION`, run it only on a parent device and only on top of a config just pulled. It must be safe to run twice.
- **A plan all devices must share** (like the UFO days): compute it from the family and the kid instead of saving it. Save only what somebody changed (`ufoChanges`).

## Testing
How to run the tests, and the chaos test after every change to sync: `docs/runbooks/testing.md`.

## Not proven yet
- The ETag and clock requests have not been tried against the real Firebase from a browser. Parents see the state under Settings > Connect the kid's iPad ("防撞车保存 / Protected saving"). Without ETag the app falls back to plain writes and repairs lost changes afterwards (`writers`, `configPrev`).
- Devices older than v63 write without these checks. Open every device once after an update.
- Days and weeks start by the time zone set on each device.

## Background
- Conditional writes: [Firebase blog](https://firebase.blog/posts/2017/07/introducing-conditional-rest-requests), [Firebase REST docs](https://firebase.google.com/docs/database/rest/save-data)
- Offline queues, repeated sends, merging: [offline-first conflict resolution](https://dzone.com/articles/offline-first-sync-conflict-resolution), [idempotency and retries](https://dev.to/salazarismo/the-hidden-problems-of-offline-first-sync-idempotency-retry-storms-and-dead-letters-1no8)
- Why clocks cannot order events: [Hybrid Logical Clocks](https://www.cse.buffalo.edu//~demirbas/publications/hlc.pdf)
