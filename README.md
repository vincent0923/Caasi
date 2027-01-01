# Caasi 🐔

家里自用的任务和奖励 App：孩子做任务赚 **C Coin**，家长审批，再兑换屏幕时间或零花钱。主角是孩子自己画的小鸡 Chad，他会随等级长大。

A family chores and rewards PWA with a Kid and a Parent Edition. Plain HTML, CSS and JavaScript on GitHub Pages, no build step. Data is shared through your own Firebase Realtime Database.

## 📱 安装

用相机扫码，在 Safari 或 Chrome 里打开，然后「分享 → 添加到主屏幕」。

<table>
  <tr>
    <td align="center" width="50%">
      <a href="https://vincent0923.github.io/Caasi/"><img src="./docs/qr-kid.svg" alt="Kid Edition QR code" width="240" /></a><br />
      <strong>小孩版 · Kid Edition</strong>（黄底小鸡）<br />
      <a href="https://vincent0923.github.io/Caasi/">vincent0923.github.io/Caasi</a>
    </td>
    <td align="center" width="50%">
      <a href="https://vincent0923.github.io/Caasi/parent.html"><img src="./docs/qr-parent.svg" alt="Parent Edition QR code" width="240" /></a><br />
      <strong>大人版 · Parent Edition</strong>（蓝底小鸡）<br />
      <a href="https://vincent0923.github.io/Caasi/parent.html">vincent0923.github.io/Caasi/parent.html</a>
    </td>
  </tr>
</table>

### 第一次连接
1. 大人版「设置 → 连接孩子的 iPad」：填家庭代码，保存。
2. 点「配对链接」复制，发到孩子的设备。
3. 在孩子的小孩版里点「🔗 连接家庭」，把整条链接贴进去。iPhone 和 iPad 上要在主屏幕的 App 里贴：直接点开链接只会连上 Safari。

> ⚠️ 家庭代码就是钥匙，配对链接里也有它。请用难猜的代码，不要公开链接，并在 Firebase 里设置[规则](./docs/firebase-rules.json)。

## 🎮 小孩版
- **任务**：图片格子，点一下提交，有的要拍照。「今天」页可以一次勾选多项。家长批准后，奖励在宝箱里等孩子打开。
- **等级**：只随完成任务增长，花掉 C Coin 不会掉级。
- **农场**：Chad、母鸡和农场主会对点击做出反应。天气、日出日落和月相跟当地一致，晚上 10 点大家睡觉。有原创背景音乐，没有对话。
- **会说话的 Chad**：点农场上方的 🐔🎤（适合坐车时玩）。他会用小鸡嗓音学孩子说话，接电话时随机回答 yes、no 或怪声，还能喂玉米、喂汽水、戳他。不用联网，不涉及分数。录音只在设备内存里留几秒，不保存也不上传；🎤 可以关掉麦克风。
- **Chad 跳一跳**：街机式小游戏。投币 10 C 开局，按住蓄力，松手跳到下一格，头上有金币的格子随机给 2–100 C，1% 是惊喜道具（进宝箱）。掉下去后倒数 9 秒，再投 10 C 可以接着玩。单局有输有赢，玩 30 局左右大致打平。家长可以在「设置 → 主题和道具」里关掉。
- **重点任务**：长期不做，农场主会慢慢变成厨师，约三周后抓住 Chad；补做任务就放出来。
- **UFO**：每 2 到 5 天的晚上 7 点后飞来，点中 3 次就能打跑，得到 1/3 颗能量宝石。三片合成一颗，变成宝箱里的装扮。没打跑，它会带走一样东西，最多扣 50 C。被带走的关在农场的牢笼里：孩子选一样、选一个重点任务，家长批准后，下次打开 App 时 UFO 会送回来，分也还。

## 🛡️ 大人版
| 页面 | 可以做什么 |
| --- | --- |
| 审批 | 批准、改分、拒绝；领取前还能修改；历史记录 |
| 加分 | 随时加分、扣分；每周奖励 |
| 任务 | 列表（排序、筛选、分区、AI 改任务）；经济（汇率、智能调分）；农场（重点任务、UFO 日历） |
| 兑换 | 长按 1 秒兑换，立即扣分并记账 |
| 设置 | 孩子和设备、连接、外观和语言、主题和道具（也选叔叔或阿姨、开关音乐）、提醒、备份、修正和重置 |

默认汇率：`10 C = 1 分钟` 屏幕时间，`100 C = $1` 零花钱，可以改。

几条固定规则：
- 每个任务可以设每天、每几天或每周的次数上限。连续做没有额外奖励。
- 饮食类任务当天重复做会递减：第 2 次半价，第 3 次起 1/4。
- 智能调分默认要家长审核，也可以设成自动。

## ☁️ 同步
提交、审批、兑换会立即上传，每台设备每 5 秒查看一次有没有新内容。断网时照常使用，联网后自动补传。点图标上的 `vXX` 可以强制刷新。

## 🛠️ 开发
```bash
python3 -m http.server 8000     # 小孩版 / ，大人版 /parent.html
node tools/release.mjs check    # 检查版本号、语法和文件清单
node tools/smoke.cjs            # 浏览器测试（模拟 Firebase，需要 Playwright）
```
推送到 `main` 就会发布到家里的设备。

```
index.html  parent.html  sw.js   两个入口和离线缓存（地址不能改）
src/    core 数据、同步、积分 · farm 农场、天气、声音 · kid 小孩版 · parent 大人版
themes/ 主题    chad/ 图标、3D Chad 和他的声音    archive/ 旧主题
tools/  发布、测试和画图脚本    docs/ 文档    .claude/ 给 Claude 的流程和守卫
```

| 文档 | 内容 |
| --- | --- |
| [CLAUDE.md](./CLAUDE.md) | 接手必读：总规则和目录；各文件夹另有自己的 `CLAUDE.md` |
| [.claude/skills/](./.claude/skills/) | 固定流程：发布、改主题、改同步 |
| [docs/architecture.md](./docs/architecture.md) | 代码结构和各部分的做法 |
| [docs/sync-guide.md](./docs/sync-guide.md) | 多设备同步的规则 |
| [docs/runbooks/testing.md](./docs/runbooks/testing.md) | 怎么跑测试 |
| [docs/decisions/](./docs/decisions/) | 为什么这样做 |
| [docs/known-issues.md](./docs/known-issues.md) | 已知风险 |
| [themes/README.md](./themes/README.md) · [archive/README.md](./archive/README.md) | 主题格式 · 收起来的旧主题 |
| [CHANGELOG.md](./CHANGELOG.md) | 版本记录 |
