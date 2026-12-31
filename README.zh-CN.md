# Hajimi AI 娘 · 一套角色，五个 AI Agent 客户端

<p align="center">
  <a href="./README.md">English</a> · <strong>简体中文</strong>
</p>

<p align="center">
  <img src="./docs/cast.webp" alt="四位角色：哈基米猫娘、克劳德大小姐、白龙娘、DeepSeek 娘" width="100%">
</p>

[![Code: MIT](https://img.shields.io/badge/code-MIT-ff6fb5.svg)](./LICENSE) [![Art: non-commercial](https://img.shields.io/badge/art-non--commercial-5bb6ff.svg)](./CREDITS.md)

**你用哪个 Agent，就由哪位来陪你干活。** 同一套角色、立绘和动画，装进 **Antigravity**、**T3 Code**、**DeepSeek Harness**、**Codex Desktop** 和 **Claude Desktop / Claude Code**。切换模型，角色、配色和台词跟着换。Agent 思考、写代码、报错时，她们也会有对应的动作。

全部使用各客户端官方的主题、插件和宠物接口，不修改客户端文件。

<p align="center">
  <img src="./docs/typing.webp" alt="四位角色写代码时的动画：敲键盘、敲打字机、抚琴、敲水玻璃键盘" width="100%">
</p>

<p align="center">
  <img src="./docs/actions.webp" alt="不同场景的动作：猫头热气、旋转水晶、举杯、摇晃的提灯、戳云团、接住云团、点亮宫殿、鲸鱼跃出水球" width="100%">
</p>

每个场景都有自己的动作。写代码时按键会真的按下去。

## 多 Agent 支持

| 模型 | 登场角色 | 写代码的样子 |
|---|---|---|
| Gemini 及其他模型 | **哈基米猫娘** | 棱镜键盘，键帽下沉发光，低头看键再抬眼笑 |
| Claude、Opus、Sonnet、Haiku、Fable | **克劳德大小姐** | 复古打字机，清冷专注 |
| GPT、Codex、Astra、Sol、Terra、Luna | **白龙娘** | 光弦琴，双手左右抚弦 |
| DeepSeek | **DeepSeek 娘** | 水玻璃键盘，鼓着脸认真敲 |

| 客户端 | 角色 | 随模型换人 | 立绘与场景动作 | 头像气泡 | 深浅双色 | 安装 |
|---|---|---|---|---|---|---|
| **T3 Code** | 4 位 | ✓ | ✓ | ✓ | ✓ | `sh t3-code/install.sh` |
| **DeepSeek Harness** | 4 位 | ✓ | ✓ | ✓ | ✓ | `sh deepseek-harness/install.sh` |
| **Antigravity** | 哈基米猫娘 | 换元素配色 | ✓ | 状态气泡 | ✓ | [克隆到插件目录](#antigravity-安装与启用) |
| **Codex Desktop** | 4 位桌宠 | 手动选择 | 11 种桌宠动作 | — | ✓ | `sh codex-desktop/install.sh` |
| **Claude Desktop / Code** | 4 位 | `/hajimi` 切换 | 矢量立绘，待机和工作两种姿势 | 状态条 | ✓ | `sh claude-desktop/install.sh` |

所有客户端读取同一份[角色表](./assets/atlas/cast.json)和[共享图集](./assets/atlas/layout.json)。改一次素材或台词，五端一起更新。

### DeepSeek Harness 实际界面

![DeepSeek Harness 深色](./docs/dsh-dark.webp)

![DeepSeek Harness 浅色](./docs/dsh-light.webp)

### T3 Code 的四位角色

![T3 Code 深色场景](./docs/t3-cast-dark.webp)

![T3 Code 浅色场景](./docs/t3-cast-light.webp)

### Antigravity 首页昼夜壁纸

![Antigravity 首页昼夜壁纸](./docs/home-day-night.png)

---

## Google Antigravity 插件

### 特性一览

- **3.2K Retina 观景窗与四时段天光（`3200×2000`，16:10）**
  - **阅读区高对比度保护**：左侧 64% 平滑融入纯净主题底色（暗色 `#0E1020` / 亮色 `#F1F5FC`），夜间模式柔和压暗窗纱与云层高光，正文白字、灰字思考链与 18 项 Prism 语法高亮均通过 **WCAG AA（>= 4.99:1）** 校验。
  - **四时段自然天光**：清晨朝霞、白昼晴空、新海诚橘粉 / 紫粉暮色晚霞、星月夜空与深夜暖黄台灯随本地时间自动流转，同时无缝跟随 macOS 系统深浅外观。
- **元素周期表模型感知与「选 Claude 难为情拒绝」彩蛋**
  - **首页 118 元素玻璃蚀刻壁纸**：完整 18 列现代元素周期表柔和蚀刻于首页左上空区，精准点亮 Antigravity 当前可选模型元素（`1 H`、`2 He`、`6 C`、`10 Ne`）并以虚线星框致敬曾出现过的历史模型（`18 Ar`），星轨指向观星台中的 Gemini 娘。
  - **框顶单胶囊模型元素标注**：输入栏上方仅保留一只安静陪伴小人与极简单胶囊（零多余方块、不遮挡消息操作栏），自动按当前模型亮起元素光谱前缀（如 `✦ Ne · 正在改 react.py 喵~`）。
  - **选 Claude 难为情拒绝（但尊重用户）**：检测到切换到 Claude 系列模型时，Gemini 娘会自动切为委屈害羞表情与气泡（`唔…选 Claude 我会难为情的啦… 不过尊重你哦，在窗边等你回来 >_<`），**绝不拦截任何对话或工具执行**；切回元素家族模型时立刻元气复活欢迎回来。
- **官方 `hooks.json` 实时交互联动（零常驻侧边栏、不修改客户端）**
  - **动态上下文小气泡**：实时识别编辑/阅读的文件名、测试运行与通过（`测试全绿通过！好耶！`）、`git push`、网页检索、子代理调度、多轮攻坚以及多次报错后修复的**绝地翻盘**庆祝。
  - **角色动作**：打字、待机和工具场景的动作与 T3 相同。打字壁纸为 2240×1400，2.4 秒循环，手指抬起、按下、松开各占一帧。保留 Antigravity 专属的时段壁纸和表情。
  - **三档动效**：默认 smart 使用动态 WebP 和静态框顶。discrete 增加散步和台词轮播。off 全部使用静态图。
  - **轻风铃音效与长任务桌面通知**：内置 5 条柔和八音盒/风铃 `.wav`，跟随系统音量与勿扰模式；长任务（默认 ≥45s，附带 60s 冷却防打扰）完成自动轻响并推送 macOS 通知。
  - **好感度养成与 `/hajimi` 交互技能**：支持 `摸摸头`、`投喂小鱼干`、4 套性格（`sweet` / `tsundere` / `architect` / `zen`）、温柔番茄钟久坐提醒、四时段场景预览与可选双轨语伴（默认关闭，零上下文污染）。

### Antigravity 安装与启用

将本仓库克隆到 Antigravity 全局插件目录：

```bash
git clone git@github.com:xuhao1/gemini-chan-theme.git ~/.gemini/config/plugins/gemini-chan-theme
```

随后在 Antigravity 客户端中：
1. 打开 **Customizations / Plugins**，在对应主题卡片点击 **Apply**；
2. 在 **Settings > Appearance** 将外观设为 **System**（跟随系统），并选择本主题 Preset，即可在昼夜双套主题间自动切换；随时可一键恢复 `Default`。

### 常用 `/hajimi` 指令

- `/hajimi` — 查看今日战报、好感度等级与已解锁元素
- `/hajimi pat` / `/hajimi feed 小鱼干` — 互动摸头 / 投喂（或直接在聊天里说「摸摸头」「投喂小鱼干」）
- `/hajimi scene auto|dawn|day|sunset|night|latenight` — 随时预览任意时段花房
- `/hajimi element auto|H|He|C|Ne|Ar|Ge|Au|Claude` — 预览指定模型元素或 Claude 难为情反应
- `/hajimi personality sweet|tsundere|architect|zen` — 切换气泡文案性格
- `/hajimi sound done|success|alert|purr_chime|levelup` — 试听内置轻风铃音效
- `/hajimi persona on|off` — 开启或关闭轻量猫娘语伴（默认 `off`）
- `/hajimi motion smart|discrete|off` — 切换动效档位（默认 `smart`：眨眼/敲键盘动效 + 零卡顿静态框顶；`discrete`：离散小人散步+轮播气泡；`off`：纯静态）

---

## T3 Code 原生主题

深浅两套主题使用原生 CSS 和一张对应外观的共享图集。

### 特性一览

- **深浅双套原生主题（全部 61 项 WCAG 校验配色角色）**
  - **深色**：`hajimi-gemini-dark`（`哈基米猫娘 · 星夜`）
  - **浅色**：`hajimi-gemini-light`（`哈基米猫娘 · 晴空`）
- **四角色 32 张立绘**，每张 1024×1536。哈基米猫娘、克劳德大小姐和白龙娘各有 9 个场景，DeepSeek 娘有 5 个，其余状态复用。单套图集 8192×11872，不带透明通道，浏览器可以按 YUV 解码，占用约 139 MiB。
  - 立绘放在对话后方。窗口宽度不超过 1120px 时隐藏状态胶囊，并把立绘整体调淡。
  - 对话区宽度不超过 1800px 时，正文会压到立绘上，所以完整答复会加上气泡底。更宽的窗口保持无气泡排版。
  - 模型选择器控制角色。Gemini 娘使用棱镜键盘，克劳德大小姐使用复古打字机，白龙娘抚一把光弦琴，DeepSeek 娘使用水玻璃键盘。
  - **打字**：两只手按同一份指法轮流击键。每根手指有抬起和按下两帧，键帽跟着沉下去并亮起。白龙娘不打字，她双手在琴弦上左右抚过。视线会看向键盘、眨眼、再抬起来。
  - **其他场景各有动作**：共 28 段，每段 5～12 帧，深浅两套分别绘制。动作做完会停一会儿，眨眼就落在停顿里。系统开启减少动态效果后显示静态立绘。
  - 只有最新回复在生成中且没有工作行或终端时，才切换到展示场景。
- **零侵入纯 CSS 元素周期表联动 + 模型光谱与角色自动切换**
  - **模型按钮变身元素/角色徽章**：通过 `[data-chat-provider-model-picker="true"][aria-label]` 自动识别当前模型，在输入框底部模型选择器前实时亮起对应原子序数或角色纹章（`1 H`、`2 He`、`6 C`、`10 Ne`、`18 Ar`、`32 Ge`、`☀ Claude`、`✦ GPT`、`✦ DS`）。
  - 角色台词、状态胶囊、输入框聚焦边框和模型徽章随模型变色。
  - **星光元素周期表弹窗重绘**：完整保留 T3 原生搜索、虚拟滚动和快捷键，在 `[data-model-picker-content]` 右下角蚀刻 18 列星光元素周期表矢量底纹（点亮 `H / He / C / Ne / Ar / Ge`），并为设置页 `[data-model-slug]` 模型行挂上元素与角色徽章。
- **思维链摘要 & 中间进度旁白 · 角色对话气泡（纯 CSS）**
  - 将实时思考摘要（`work-live` / `thinking`）和每一段文字回复显示成手机聊天的样子：左边是无框的角色半身像，名字在上方，旁边是气泡。带代码、表格或标题的长报告只加气泡底，不放头像。角色署名随模型变化（`✦ 哈基米猫娘 · 思考随笔` / `☀ 克劳德大小姐 · 札记` / `✦ 白龙娘 · 推演` / `✦ DeepSeek 娘 · 深潜札记`）。

| 序号 | T3 Code 实时状态 | Gemini 娘（观星台） | 克劳德大小姐（古典书房） | GPT 白龙娘（云巅白玉亭） | DeepSeek 娘（海洋观测台） |
|---|---|---|---|---|---|
| 1 | 对话待机 | 热茶的雾气聚成小猫头，眨一下眼再散开 | 端起鎏金瓷杯，又轻轻放低 | 云团精灵 Dot 在桌边打盹，吹泡泡，泡泡破了睁一只眼 | 热茶的雾气变成一条小鲸鱼 |
| 2 | AI 正在干活 / 写代码 | 敲棱镜键盘，键帽下沉发光，低头、眨眼、抬眼笑 | 双手轮流敲打字机，圆键下沉回弹 | 双手在光弦上左右抚琴 | 抿着嘴认真敲水玻璃键盘，抬头又笑开 |
| 3 | 终端展开 / 工具排查 | 指尖点按全息屏，光圈荡开 | 指尖拨动黄铜星盘，环圈转起来 | 掌上的六瓣星轨旋转、绽开 | 同打字场景 |
| 4 | AI 流式输出正文 | 掌上的星光结晶缓缓转一整圈 | 呈上羊皮卷，丝带飘动，火漆闪光 | Dot 绕着旋转的晶花飞一圈 | 小鲸鱼从水光球里跃出水面 |
| 5 | 用户正在输入 / 听写 | 星光笔写出一行发光的字迹 | 金羽鹅毛笔写下一行墨迹 | 指尖在水镜卷轴上划出光痕 | 用水晶笔把星星连成星座 |
| 6 | 空框聚焦 / 停顿等待 | 双手托腮，尾巴左右摇摆 | 手指轮流轻敲书封 | 戳一下 Dot，它被戳扁，眯眼笑 | 同待机场景 |
| 7 | 审批 / 方案确认 / 提问 | 两张方案卡依次打上金色对勾 | 在建筑蓝图上画出一道金线 | 水镜上的宫殿逐窗点亮，穹顶星光一闪 | 同记录场景 |
| 8 | 报错横幅 / 断开排查 | 折耳捧着的预警晶球迸出火光 | 高举的提灯左右摇晃 | 碎裂的晶石在掌间合拢，又裂开 | 怀里声呐浮标的警示灯闪烁 |
| 9 | 新对话 / 拖拽 / 排队追问 | 抱着星星抱枕挥手 | 挥手致意，金色秋叶飘落 | Dot 落进她的掌心，再弹起来 | 同展示场景 |

### T3 Code 安装与切换

在克隆好的仓库目录中一键安装：

```bash
# 同时安装深浅两套四角色主题并立即启用深色模式（默认）
sh t3-code/install.sh

# 安装并直接启用浅色模式
sh t3-code/install.sh --light

# 卸载并一键恢复默认 t3-code 主题
sh t3-code/install.sh --uninstall
```

也可以随时用 T3 Code CLI 切换：

```bash
t3 theme set ~/.t3/userdata/themes/hajimi-gemini-dark.json --id hajimi-gemini-dark
t3 theme set ~/.t3/userdata/themes/hajimi-gemini-light.json --id hajimi-gemini-light
t3 theme set t3-code  # 恢复默认主题
```

### 共享图集维护

[角色表](./assets/atlas/cast.json) 保存每位角色对应的模型、配色、台词和场景。[图集清单](./assets/atlas/layout.json) 保存立绘、关键帧和 Q 版角色的坐标。T3 与 DeepSeek Harness 的样式由这两份文件生成，并直接使用深浅立绘图集。Codex 直接安装对应角色的透明图集。Antigravity 需要独立的壁纸和框顶小图，Claude 需要纯矢量路径。它们由同一套源图导出，安装时无需 Node.js。所有关键帧坐标都是 32 的倍数，换帧时画面不会出现亚像素抖动。图集必须保持不透明：带上透明通道后，浏览器占用的内存会多出一倍以上。半身像的轮廓因此单独存成四张小遮罩（`bust-*.avif`），写进 CSS。动画只允许改 `transform` 和 `opacity`，这两种由合成线程完成。改动其他属性会让 T3 按屏幕刷新率唤醒主线程，界面明显变卡，测试会拦下来。修改素材、台词或节奏后执行以下命令。

```bash
npm --prefix scripts ci
npm --prefix scripts run build
npm --prefix scripts test
```

---

## DeepSeek Harness 插件

用官方插件接口实现，不修改客户端。已在 DeepSeek Harness 0.4.0-rc.2 上验证。

- **四位角色随当前会话的模型登场**。DeepSeek 模型对应 DeepSeek 娘，其他未识别的模型也由她接待。
- **头像气泡**：每段回复和「正在思考」都带无框半身像、名字和气泡。
- **角色动作**：和 T3 使用同一套关键帧。运行、完成、报错、输入、待机各有动作。
- **设置页**：在 **Settings → 哈基米主题** 固定某位角色，或关闭立绘。
- 系统开启减少动态效果时只显示静态立绘。

不用克隆仓库，一条命令就能装（约 50 MB 下载）：

```bash
dsh plugin --profile web add github:xuhao1/gemini-chan-theme
```

已经克隆了仓库，或者用的是 Mac 应用：

```bash
# 安装到 Mac 应用使用的 desktop 配置
sh deepseek-harness/install.sh

# 网页版，或你自己的配置
sh deepseek-harness/install.sh --profile web

# 卸载
sh deepseek-harness/install.sh --uninstall
```

安装后重启 DeepSeek Harness。

---

## Codex Desktop 原生适配

基于 **Codex Desktop**（`/Applications/ChatGPT.app`）官方原生自定义宠物引擎（`~/.codex/pets/`）与官方深浅双色主题配置（`~/.codex/config.toml` `[desktop]` & `codex-theme-v1`）打造，零修改客户端文件。

### 特性一览

- **四角色官方悬浮动态桌宠（`spriteVersionNumber: 2`，`1536×2288` RGBA WebP，8×11 精灵图）**
  - **白龙娘 GPT（`custom:white-dragon-gpt`，默认启用）**：完整保留原版珍珠白分段龙角、翡翠滚边白袍与笔记本写代码动作。
  - **Gemini 娘（`custom:gemini-chan`）**：异色瞳猫耳少女、星夜紫裙、灵动猫尾与笔记本敲代码动作。
  - **克劳德大小姐（`custom:claude-ojousama`）**：暖橘长发与太阳花发饰、古典裙装与复古机械打字机写稿动作。
  - **DeepSeek 娘（`custom:deepseek-whale`）**：女仆头饰、鲸鳍耳与鲸尾，敲水玻璃小键盘。
  - 完整适配 Codex Desktop 官方全部 **11 行状态动画**，深浅背景零杂边抠图：`idle` 呼吸眨眼、左/右奔跑、挥手致意、悬停欢呼跳跃、报错惊慌、托腮待机、敲代码/打字、审阅状态，以及 **16 方向罗盘鼠标凝视追踪**（第 9–10 行）。
- **深浅双色官方 Chrome + Code 主题（`codex-theme-v1`）**
  - 自动写入 `~/.codex/config.toml` 的 `[desktop]` 区块（含暗/亮背景色、强调色、Diff 语义色与代码主题 ID），同时输出可复制的 `codex-theme-v1:...` 分享串，便于在 **Settings → Appearance → Import Theme** 手动导入。

![Codex Desktop pets](./docs/codex-pets.webp)

### Codex Desktop 安装与切换

```bash
# 安装全部 4 位动态桌宠，并默认激活白龙娘 GPT（宽度 160px）与配套深浅主题
sh codex-desktop/install.sh

# 或指定其他默认角色与桌宠尺寸（80..224 px）
sh codex-desktop/install.sh --character gemini --size 160
sh codex-desktop/install.sh --character claude --size 160
sh codex-desktop/install.sh --character deepseek --size 160

# 仅安装 4 位桌宠，不改动当前 Chrome/Code 主题配色
sh codex-desktop/install.sh --pets-only
```

重启 Codex Desktop（在 **Settings → Pets** 中开启桌宠显示）即可看到悬浮小人，并可随时在设置中切换四位角色。

---

## Claude Desktop & Claude Code 原生主题插件

基于 Anthropic 官方 Claude Code / Claude Desktop Mod SDK（`make-colors.js`、`$.theme.set`、`Backdrop`、`AbovePrompt`、`Pane`、斜杠命令）打造的原生主题插件 `hajimi-ai-theme`，通过官方 `claude plugin validate`（**0 错误、0 警告**）与 `claude plugin test` 全量校验。

### 特性一览

- **四角色深浅双色高对比度配色**：默认 **克劳德大小姐**（古典书房暖琥珀金），随时切换 **Gemini 娘**（星夜紫晶）、**白龙娘 GPT**（翠青极光）与 **DeepSeek 娘**（海蓝星光），全部色板经官方 `make-colors.js` 校验满足 WCAG 对比度。
- **角色立绘**：人物站在窗口右侧、输入框上方。你发出消息后她开始敲键盘或抚琴，回答完再端起茶杯。Claude 的背景只接受矢量图，所以立绘重新描成了路径，五官描得最细。背景跟随深浅模式，画面静止，不占用 CPU。
- **原画面板**：点状态条上的 **Panel** 或输入 `/hajimi panel`，侧栏会显示原版立绘。
- **轻量合成音效 + 实时陪伴状态条 + 侧栏控制面板**：内置角色专属轻柔环境底噪与交互提示音（发送/调用工具/压缩/完成/提问/报错/点击），输入栏上方 `AbovePrompt` 状态条随 `session.start` / `prompt.submit` / `tool.call` / `turn.complete` 实时变化台词，并提供可交互侧栏控制面板 `Pane`。

![Claude Desktop backdrops](./docs/claude-backdrops.webp)

### Claude Desktop & Claude Code 安装与指令

```bash
# 软链安装至 ~/.claude/skills/hajimi-ai-theme（下次新会话自动加载）
sh claude-desktop/install.sh

# 可选：使用官方 Claude CLI 校验清单、类型、对比度与单元测试
claude plugin validate ./claude-desktop
claude plugin test ./claude-desktop
```

重启 Claude Desktop 或打开新会话后即可使用 `/hajimi` 指令：
- `/hajimi claude` / `/hajimi gemini` / `/hajimi gpt` / `/hajimi deepseek` — 切换当前角色、配色与音效
- `/hajimi panel` — 打开侧栏面板，查看原版立绘并调整设置
- `/hajimi sound` — 开关轻柔合成环境音与提示音
- `/hajimi band` — 显示或隐藏输入栏上方的陪伴状态条
- `/hajimi off` — 立即恢复 Claude 默认原生主题

---

## 许可证与致谢（License & Credits）

- **代码、主题配置、脚本、钩子与技能**：采用 **[MIT License](./LICENSE)**（`SPDX-License-Identifier: MIT`）。
- **角色美术**：不在 MIT 许可范围内，仅限非商业使用。角色原设归 **ZipZipPipe（胖次狐）** 所有。DeepSeek 娘源自**上善无形**的原创角色「溟月」与 ZipZipPipe 的鲸鱼娘设计，相关衍生图按 **CC BY-NC-SA 4.0** 共享。来源与改动说明见 [CREDITS.md](./CREDITS.md)。
