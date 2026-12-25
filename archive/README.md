# 归档 / Archive

## themes/
v63 起收起来的旧主题：Nintendo、Minecraft、Rivals、Pacific、Godzilla、Gundam、Metroid。孩子端看不到，也不会下载。

- **放给孩子**：大人版「设置 → 主题和道具」点「上架 500C」，孩子就能在商店买；「下架」收回。不用改代码。
- **永久搬回 App**：`git mv archive/themes/<id> themes/<id>`，再运行 `node tools/themes.mjs build`。
- **改了归档里的文件**：也要运行 `node tools/themes.mjs build`。

The app does list them: `themes/index.json` has them under `archived`. A family's choice is `releasedThemes` in its config.
