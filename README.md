# Caasi — Family Quest & C Coin Reward PWA

> **双端独立安装 · 单货币 C Coin 积分体系 · 零构建静态部署 · 中英独立双语 · 自动版本更新**  
> A gamified family chores, habits, and C Coin reward Progressive Web App split into **Kid Edition (Red Icon)** and **Parent Edition (Blue Icon)** from a single GitHub Pages repository.

---

## 📱 扫码直达安装（iPad / iPhone 相机直接扫）

> 打开相机扫码 → 点击弹出的链接 → 在 Safari / Chrome 点击「分享 → **添加到主屏幕**」即可作为独立 App 安装。

<table>
  <tr>
    <td align="center" width="50%">
      <a href="https://vincent0923.github.io/Caasi/">
        <img src="./docs/qr-kid.svg" alt="Kid Edition QR Code" width="270" />
      </a>
      <br />
      <strong>🔴 小孩版 · Kid Edition（红色图标）</strong><br />
      <a href="https://vincent0923.github.io/Caasi/"><code>https://vincent0923.github.io/Caasi/</code></a><br />
      <sub>被管理阉割版 · 默认进任务页 · 无管理入口 · 仅保留 Firebase 同步</sub>
    </td>
    <td align="center" width="50%">
      <a href="https://vincent0923.github.io/Caasi/parent.html">
        <img src="./docs/qr-parent.svg" alt="Parent Edition QR Code" width="270" />
      </a>
      <br />
      <strong>🔵 大人版 · Parent Edition（蓝色图标）</strong><br />
      <a href="https://vincent0923.github.io/Caasi/parent.html"><code>https://vincent0923.github.io/Caasi/parent.html</code></a><br />
      <sub>完整管理版 · 默认进家长后台 · 免密码一键切换小孩页</sub>
    </td>
  </tr>
</table>

---

## 🏗️ 双端独立 PWA 架构图

<p align="center">
  <img src="./docs/dual-edition-overview.svg" alt="Caasi Dual-Edition Architecture" width="100%" />
</p>

### 为什么拆成两个 PWA？

| 特性 | 🔴 小孩版（`index.html`） | 🔵 大人版（`parent.html`） |
| --- | --- | --- |
| **桌面图标与配色** | 红色 C Coin 图标 | 蓝色 C Coin 图标 |
| **适用设备** | 小孩的 iPad（横屏 & 竖屏均适配） | 爸爸/妈妈的手机或平板 |
| **打开默认页面** | 直接进入 **📋 任务列表**（默认英文） | 直接进入 **✅ 家长审批后台**（默认简体中文） |
| **模式切换 / 密码** | **彻底移除家长入口**（无法进入后台） | **免密码一键秒切**小孩页面，顶部 `🛡️ 家长` 一键切回 |
| **设置项权限** | **仅保留 ☁️ Firebase 云端同步弹窗** | 完整后台（任务新增/编辑/停用、审批、兑现、惊喜加分、孩子与设备管理、一键复制小孩端配对链接） |
| **版本更新** | 每次打开自动检测更新；点击 App 图标右下角 `vXX` 可强制刷新 PWA + 云端数据 | 同左 |

---

## 🪙 单货币 C Coin 经济

<p align="center">
  <img src="./docs/ccoin-economy-flow.svg" alt="Single-Currency C Coin Economy Flow" width="100%" />
</p>

小孩所有积分统一为 **C Coin**。从 v40 起，**小孩端只显示余额值多少奖励，兑换由家长在家长端直接完成**：

1. 家长打开 `🎟️ 兑现`，点快捷数量（可连点累加）或手动输入。
2. **长按 1 秒**确认，立即扣分并写入账本。

| 奖励（默认） | 默认汇率 | 快捷数量 |
| --- | --- | --- |
| 🎮 屏幕时间 | `10 C = 1 分钟` | 15 / 30 / 60 分钟 |
| 💵 零花钱 | `100 C = $1 AUD` | $1 / $2 / $5 / $10 |
| 🎁 第三种奖励（默认关闭） | `100 C = $1` | 玩具基金等 |

汇率和奖励设置存在 Firebase，全家设备共用；上表只是首次使用时的默认值。可在家长端「任务 → 经济」修改，三个奖励位可选玩具、零食、书、电影、乐高、特权，或完全自定义。

主题皮肤共 9 个世界。**立体 Chad**（低多边形 3D，改编自孩子自己的画，会跑会动）放在宝箱里免费领取，像素 Chad 是默认主题，其余由小孩自己购买，`500 C / 套`。Chad 会随等级长大，共 9 个形态：LV.0、3、6、10、15、20、30、40、50。

> v30–v39 的「小孩申请 → 扣分托管 → 家长审批/退分」流程已停用；家长端仍能处理遗留的旧申请。

---

## 🎮 核心玩法与设计亮点

- **等级与积分彻底解耦（`LV.0–LV.99`）**：花掉 C Coin 兑换屏幕时间或零花钱**绝不会掉级**；英雄等级仅随完成任务获得的 Mastery XP 永久增长，并在 **LV.5（二阶）** 与 **LV.15（三阶）** 解锁进化形态。
- **多孩子支持**：每个孩子有独立的积分、等级、任务记录和账本；家长端在「设置」里添加孩子，并把每台设备绑定到对应孩子。
- **任务领取上限（Cap）**：每个任务可设每天、每 N 天或每周最多领取几次，也可不限。
- **分区小任务**：每个房间和车子每天各一项「今天没有留下我的杂物」，默认 `100 C`、每天限 1 次，可在家长端任务页改分值或停用。
- **🤖 AI 改任务**：家长端「任务 → AI 改任务」复制说明和现有任务给任何 AI，用口语说出想法，再把回复贴回来，预览后导入，可撤销。
- **💾 备份与恢复**：家长端「设置 → 备份与恢复」把全部资料存成文件，也能从文件恢复。备份不含家庭代码，但含 PIN 和照片，请勿公开。
- **✅ 今日打卡**：小孩勾选当天完成的日常任务，一次性发给家长审批。
- **🔁 健康任务递减**：同一个健康任务当天第 2 次半价，第 3 次起 1/4；最近 6 天每做过一天再少 5%，最多少 30%。自动生效，不用审核。
- **⚡ Adaptive Engine（智能调分，默认关闭）**：按最近 50 次申请，给少人做的任务加分、常做的任务减分。家长审核后才生效，关闭即恢复原分值。
- **每晚按时睡觉**：每晚单独得分，没有连续奖励（v63 起）。
- **UFO 彩蛋**：每 2 到 5 天来一次，晚上 7 点后带着灯光在远处天上飞。点中它 3 次（每中一次它快 30%，农场主头上多一个感叹号），农场主就用跟踪弹把它打跑，每次掉 1/3 颗能量宝石（不给金币），三片拼成一颗，变成宝箱里的惊喜，由孩子自己打开。家长在「设置 › 主题和道具」里可以随时放进宝箱或收回。日历在家长端「任务 → 农场」。
- **农场主**：家长在「设置 › 主题和道具」选叔叔或阿姨。点他（她）会哼一声，语气跟着心情变；没有对话。同一页可以开关背景音乐（白天、晚上各一首原创曲子）。
- **UFO 会抓东西**：找 45 秒、吸 15 秒、逃 20 秒，这 80 秒都能打。没打跑就带走一只鸡、一棵树、南瓜等，扣 50 分（不够就有多少扣多少，没有就不扣）。以后每打跑一次还回一样，分数原数归还。
- **任务列表**：点 ≡ 可以按分数、区域、类型、做得最多、最久没做等排序，也可以按状态、类型、次数、重点等筛选；长按区域可改名或删除，行尾 ＋ 可加区域；「经济」一页放着调分和汇率。
- **iPad 竖屏/横屏 & iOS 状态栏深度适配**：针对 iPadOS/iOS 独立 PWA 顶部半透明状态栏加入防遮挡保护层与安全区留白，横屏使用极简图标侧边栏，竖屏自动切换双列任务卡片。

---

## ☁️ Firebase 云端多端同步说明

### 同步频率与机制
- **写入（Push）**：**实时立即上传**（小孩提交任务、领奖，或家长审批/兑换/改任务后立即同步至 Firebase）。
- **拉取（Pull）**：
  - **自动后台轮询**：每 **5 秒** 自动拉取一次最新云端数据。
  - **打开 / 切回前台**：每次打开 App 或从后台切回前台**立即拉取**一次。
  - **手动强刷**：点击 App 图标右下角 **`vXX` 版本号**，可一键强制拉取 Firebase 最新数据并刷新 PWA 缓存。
- **调分配置实时推送**：Adaptive Engine 配置通过 Firebase SSE 推送，5 秒轮询作为后备。
- **编辑时不打断**：正在输入或打开弹窗时，暂停轮询和自动刷新。
- **防空设备覆盖保护**：新设备首次联机时优先拉取云端已有数据，绝不会用本地 `0` 分覆盖家庭云端进度。

> ⚠️ **隐私**：数据库访问只靠家庭代码，配对链接里也包含它，请使用难猜的代码、不要公开链接，并按 [规则模板](./docs/firebase-rules.json) 设置 Firebase Rules。

### 首次联机步骤（30 秒搞定）
1. 在 **🔵 大人版** 打开 `⚙️ 设置` → Firebase 网址已默认预填，只需填入你的 **家庭代码（Family Code）** 并点保存同步。
2. 点击 **🔗 复制家庭配对链接**（该链接会自动指向小孩版地址）。
3. 把链接发到小孩 iPad 并用 Safari 打开 → 自动写入云端配置并拉取数据 → 「添加到主屏幕」安装红色小孩版即可。

---

## 📂 仓库结构

| 文件 | 作用 |
| --- | --- |
| `index.html` | 🔴 小孩版 PWA 入口（黄底小鸡图标、`manifest.webmanifest`、`CAASI_APP_EDITION = 'kid'`） |
| `parent.html` | 🔵 大人版 PWA 入口（蓝底小鸡图标、`manifest-parent.webmanifest`、`CAASI_APP_EDITION = 'parent'`，复用 `index.html` DOM 实现单一真相源） |
| `caasi-edition.js` | 双端差异控制器、免密切换、小孩端纯 Firebase 同步弹窗、iPad 竖屏与 iOS 安全区适配、App 图标版本号强刷、双语账本翻译、打开自动版本检测 |
| `caasi-core.js` | 状态管理、Firebase 实时同步适配器、等级/进化计算、小孩端核心视图 |
| `caasi-ui.js` | 家长后台审批/任务/兑现视图、互动弹窗、单货币兑换与退分逻辑 |
| `caasi-kid.js` | 小孩端图片化页面：任务、今天、成就；庆祝动画；晚上 8:30 打卡提醒 |
| `caasi-redeem.js` | 家长直接兑换（长按确认）、小孩端等值展示、汇率与奖励位设置 |
| `caasi-parent-tools.js` | 家长端：AI 改任务的导出/导入、本地备份与恢复 |
| `caasi-parent-oura.js` | 家长端扁平界面、深色/浅色模式、审批历史、分区/孩子/设备管理 |
| `caasi-adaptive.js` | Adaptive Engine：分值建议算法、审核弹窗、配置同步 |
| `caasi-data.js` | 中英双语词典、8 大主题配置、预设任务库、Web Audio 音效与动效引擎 |
| `caasi-assets.js` | 32 套游戏角色/场景 WebP 资源缓存加载器 |
| `sw.js` | Service Worker（Network-First 策略，自动清理旧版本缓存并保留 `caasi-assets-v1` 图片缓存） |
| `styles.css` | 全局样式与 8 套主题变量 |
| `chad/` | App 图标（小鸡头） |
| `themes/` | 所有主题的文字、颜色、声音和图片。改主题不用更新 App，做法见 `themes/README.md` |
| `tools/themes.mjs` | 主题发布前的检查和版本登记 |
| `tools/theme-art/` | 重新生成 Chad 的像素图（`pixel/`）、3D 图和 App 图标（`icon.py`）（App 不加载） |
| `tools/release.mjs` | 发版工具：统一升级版本号并检查一致性（App 不加载） |
| `tools/smoke.cjs` | 浏览器回归测试：同步、时钟、分值、每周重置、长按 |
| `docs/` | 二维码、Firebase 规则模板、架构/经济流程图、[已知问题](./docs/KNOWN_ISSUES.md)、[多设备同步规范](./docs/SYNC_GUIDE.md) |

---

## 🛠️ 本地开发与发版

无需构建，也没有依赖包，用任意静态服务器即可（直接双击 HTML 不行，`parent.html` 需要 fetch `index.html`）：

```bash
python3 -m http.server 8000     # 小孩版 http://localhost:8000/  家长版 /parent.html
node tools/release.mjs check    # 检查版本号、语法、缓存清单
node tools/release.mjs bump 57  # 把所有版本号升到 v57
node tools/smoke.cjs            # 浏览器回归测试（模拟 Firebase，需要 Playwright）
```

推送到 `main` 即由 GitHub Pages 发布，已安装的 App 会在打开或切回前台时自动更新。

技术架构见 [ARCHITECTURE.md](./ARCHITECTURE.md)，版本记录见 [CHANGELOG.md](./CHANGELOG.md)，AI/开发者接手须知见 [CLAUDE.md](./CLAUDE.md)。
