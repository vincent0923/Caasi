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
| **设置项权限** | **仅保留 ☁️ Firebase 云端同步弹窗** | 完整后台（任务增删改、审批、兑现、惊喜加分、一键复制小孩端配对链接） |
| **版本更新** | 每次打开自动检测更新；点击 App 图标右下角 `vXX` 可强制刷新 PWA + 云端数据 | 同左 |

---

## 🪙 单货币 C Coin 经济与防纠纷托管机制

<p align="center">
  <img src="./docs/ccoin-economy-flow.svg" alt="Single-Currency C Coin Economy Flow" width="100%" />
</p>

Caasi 取消了复杂的中间货币转换与双商人广场，小孩所有积分统一为 **C Coin**，规则一目了然：

### 官方固定汇率表

| 兑换类别 | 固定档位 | 所需 C Coin | 说明 |
| --- | --- | --- | --- |
| **🎮 Screen Time**（严格对应 iPad 三档） | **15 分钟** | `150 C` | 点一下直接申请并扣分 |
| | **1 小时** | `400 C` | 点一下直接申请并扣分 |
| | **一整天** | `2,500 C` | 点一下直接申请并扣分 |
| **💵 零花钱**（`100 C = $1 AUD`，无自定义输入） | **$1 AUD** | `100 C` | 固定按钮；想换更多可多次点击 `$10` |
| | **$2 AUD** | `200 C` | |
| | **$5 AUD** | `500 C` | |
| | **$10 AUD** | `1,000 C` | |
| **🎨 游戏主题皮肤** | **7 大世界** | `500 C / 套` | Nintendo / Minecraft / Rivals / Pacific Rim / Godzilla / Metroid / Gundam |

### 申请与退分闭环
1. **申请即扣分**：小孩点击兑换按钮后，系统立即扣除对应 C Coin 并进入「等待家长审批」队列。
2. **未批可收回**：家长还没审批前，小孩可随时点 **`↩ 收回 / Cancel`**，积分**立即全额退还**。
3. **拒绝自动退**：家长点 **`✕ 不同意并退分`**，积分**立即全额退还**，并在账本记录退分原因。
4. **同意即完成**：家长点 **`✓ 同意兑现`**，保持扣分并标记已完成。
5. **双语账本自动跟随**：即使家长用中文版操作审批/拒绝，小孩的英文版 App 也会自动以英文显示对应账本记录。

---

## 🎮 核心玩法与设计亮点

- **等级与积分彻底解耦（`LV.0–LV.99`）**：花掉 C Coin 兑换屏幕时间或零花钱**绝不会掉级**；英雄等级仅随完成任务获得的 Mastery XP 永久增长，并在 **LV.5（二阶）** 与 **LV.15（三阶）** 解锁进化形态。
- **每周双宝箱激励**：每周累计达到 `1,500 C` 开启 **🥈 银宝箱（+100 C）**，达到 `2,400 C` 开启 **👑 金宝箱（+200 C）**。
- **三属性任务筛选**：每个任务带有 **星级（1–4⭐）**、**类别（学习/家务/健康/课外）**、**区域（房间/客厅/厨房/花园等）** 三个标签，一键组合过滤；任务卡片保持极简，点开弹窗即可查看完整要求与拍照打卡。
- **iPad 竖屏/横屏 & iOS 状态栏深度适配**：针对 iPadOS/iOS 独立 PWA 顶部半透明状态栏加入防遮挡保护层与安全区留白，横屏使用极简图标侧边栏，竖屏自动切换双列任务卡片。

---

## ☁️ Firebase 云端多端同步说明

### 同步频率与机制
- **写入（Push）**：**实时立即上传**（小孩提交任务、申请/收回兑换，或家长审批/改分/改任务后瞬间同步至 Firebase）。
- **拉取（Pull）**：
  - **自动后台轮询**：每 **5 秒** 自动拉取一次最新云端数据。
  - **打开 / 切回前台**：每次打开 App 或从后台切回前台**立即拉取**一次。
  - **手动强刷**：点击 App 图标右下角 **`vXX` 版本号**，可一键强制拉取 Firebase 最新数据并刷新 PWA 缓存。
- **防空设备覆盖保护**：新设备首次联机时优先拉取云端已有数据，绝不会用本地 `0` 分覆盖家庭云端进度。

### 首次联机步骤（30 秒搞定）
1. 在 **🔵 大人版** 打开 `⚙️ 设置` → Firebase 网址已默认预填，只需填入你的 **家庭代码（Family Code）** 并点保存同步。
2. 点击 **🔗 复制家庭配对链接**（该链接会自动指向小孩版地址）。
3. 把链接发到小孩 iPad 并用 Safari 打开 → 自动写入云端配置并拉取数据 → 「添加到主屏幕」安装红色小孩版即可。

---

## 📂 仓库结构

| 文件 | 作用 |
| --- | --- |
| `index.html` | 🔴 小孩版 PWA 入口（红色图标、`manifest.webmanifest`、`CAASI_APP_EDITION = 'kid'`） |
| `parent.html` | 🔵 大人版 PWA 入口（蓝色图标、`manifest-parent.webmanifest`、`CAASI_APP_EDITION = 'parent'`，复用 `index.html` DOM 实现单一真相源） |
| `caasi-edition.js` | 双端差异控制器、免密切换、小孩端纯 Firebase 同步弹窗、iPad 竖屏与 iOS 安全区适配、App 图标版本号强刷、双语账本翻译、打开自动版本检测 |
| `caasi-core.js` | 状态管理、Firebase 实时同步适配器、等级/进化计算、小孩端核心视图 |
| `caasi-ui.js` | 家长后台审批/任务/兑现视图、互动弹窗、单货币兑换与退分逻辑 |
| `caasi-data.js` | 中英双语词典、7 大主题配置、预设任务库、Web Audio 音效与动效引擎 |
| `caasi-assets.js` | 32 套游戏角色/场景 WebP 资源缓存加载器 |
| `sw.js` | Service Worker（Network-First 策略，自动清理旧版本缓存并保留 `caasi-assets-v1` 图片缓存） |
| `docs/` | 扫码安装二维码（`qr-kid.svg`、`qr-parent.svg`）与架构/经济流程图 |

更多技术架构细节见 [ARCHITECTURE.md](./ARCHITECTURE.md)，版本演进记录见 [CHANGELOG.md](./CHANGELOG.md)。
