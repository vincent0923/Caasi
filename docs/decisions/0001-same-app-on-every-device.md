# 0001: The app ignores Reduce Motion (v77, v78)

**Decided:** `prefers-reduced-motion` changes nothing.
**Why:** the family wants the same app on every device. With Reduce Motion on, the farm stood still on some of them.
**So:** `release.mjs check` refuses the word in the app and in the themes.
