# Gemini 娘主题 · Antigravity & T3 Code

<p align="center">
  <a href="./README.md">English</a> · <strong>简体中文</strong>
</p>

[![License: MITNC-1.0](https://img.shields.io/badge/License-MITNC--1.0-ff6fb5.svg)](./LICENSE)

一套为 **Google Antigravity** 与 **T3 Code** 打造的 **Gemini 娘（哈基米猫娘）** 深浅双色动态交互主题套件：3.2K Retina 观星台昼夜 / 四时段场景、星光元素周期表模型彩蛋、零卡顿低占用动效架构、Antigravity 官方生命周期钩子情绪联动、T3 Code 原生深浅 9 场景全动作观星台陪伴主题，以及遵循 MITNC-1.0 的「选 Claude 难为情拒绝但尊重你」专属彩蛋。

## 效果预览

### 浅色模式 · 晴空观景窗（Antigravity · Light Mode）
![Light Mode Demo](./docs/demo-light.gif)

### 深色模式 · 星夜观景窗（Antigravity · Dark Mode）
![Dark Mode Demo](./docs/demo-dark.gif)

### 首页昼夜联动壁纸 · 星光元素周期表观星台（Antigravity · Home）
![Home Day and Night Preview](./docs/home-day-night.png)

### T3 Code · 9 场景全动作星夜观星台（Dark）
![T3 Code Dark 9-Scene Gallery](./docs/t3-scenes-dark.jpg)

### T3 Code · 9 场景全动作晴空花房（Light）
![T3 Code Light 9-Scene Gallery](./docs/t3-scenes-light.jpg)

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
  - **右侧大立绘多状态反应**：4 帧低占用动态敲发光键盘（严控 128 MiB 解码预算内）、认真查阅、害羞脸红、鼓腮卖萌、惊讶、委屈猫、Claude 难为情躲窗边与 2 帧自然眨眼待机。
  - **三档零卡顿动效引擎（`/hajimi motion`）**：默认 `smart` 模式采用「3.2K 局部脏矩形 WebP 动效 + 零计时器静态矢量框顶气泡」，绕过 Chromium 60Hz SVG 全屏重绘；亦可选 `discrete`（纯 SMIL 离散帧散步与 4 句台词轮播）或 `off`（全静态零开销）。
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
- `/hajimi motion smart|discrete|off` — 切换动效档位（默认 `smart`：3.2K 眨眼/敲键盘动效 + 零卡顿静态框顶；`discrete`：离散小人散步+轮播气泡；`off`：纯静态）

---

## T3 Code 原生主题

基于 T3 Code 原生主题系统（`~/.t3/userdata/themes/` 与 `t3 theme set`）深度定制，**零遮挡视野**且在 macOS 120Hz ProMotion 屏幕上实现 **0% 空转 GPU 占用**。

### 特性一览

- **深浅双套原生主题（全部 61 项 WCAG 校验配色角色）**
  - **深色**：`hajimi-gemini-dark`（`哈基米猫娘 · 星夜`）
  - **浅色**：`hajimi-gemini-light`（`哈基米猫娘 · 晴空`）
- **单一主角色 · 全原画动态 9 场景图集（`3×3` `3072×4608` × 2 帧原画级高清动画）**
  - 不再在输入框上方放置遮挡对话文字的趴框小人，只保留右侧**一位**自然融入观星台窗景的主角色（通过 `isolation: isolate` + `z-index: -1` + 左侧平滑羽化蒙层渲染在正文底层，绝不遮挡任何消息或按钮），并搭配右上角极简状态胶囊（窄分屏 `<= 1120px` 自动隐藏）。
  - 每套主题单文件 `<themeId>.webp` 零降采样内置 **9 组 `1024×1536` 原生高清动作 × 2 帧手绘级动态关键帧**（`cwebp -q 90 -m 6 -sharp_yuv` + `webpmux` 合成，约 `5.0 MB`，解码 `108 MiB` 严控于 Chromium `128 MiB` GPU 缓存内），发丝数毛级锐利且 9 个场景全部鲜活动起来（左右手交替敲键盘、挥手撒星尘、划动全息图、悬浮晶板眨眼、落笔星光记录、闭眼微笑品茶、蓝图扫描线、预警晶球脉冲与窗外星光闪烁），并叠加仅在工作态启用的纯 GPU 透明度流光特效（输入框星光呼吸光晕 + 顶栏极光条，实测待机 GPU `~1.5%` / 工作态 GPU `~4.6%`）。
- **零侵入纯 CSS 元素周期表联动 + 模型光谱自动变色**
  - **模型按钮变身元素方格徽章**：通过 `[data-chat-provider-model-picker="true"][aria-label]` 自动识别当前模型，在输入框底部模型选择器前实时亮起对应原子序数与符号方格（`1 H`、`2 He`、`6 C`、`10 Ne`、`18 Ar`、`32 Ge`、`✦ GPT`、`✦ DS`、`♡`）。
  - **全界面光谱自动跟随**：右上角状态胶囊前缀（如 `✦ 10 Ne · 正在帮你敲代码...`）、输入框聚焦/工作光晕、顶栏 2px 极光条与悬浮边框均自动随元素光谱变色（`Ne` 霓虹紫粉、`C` 宝石青蓝、`He` 暖金、`H` 冰青、`Ar` 星紫、`GPT` 翠青、`Claude` 害羞粉），零手动配置。
  - **星光元素周期表弹窗重绘 & 选 Claude 彩蛋**：完整保留 T3 原生搜索、虚拟滚动和快捷键，在 `[data-model-picker-content]` 右下角蚀刻 18 列星光元素周期表矢量底纹（点亮 `H / He / C / Ne / Ar / Ge`），为设置页 `[data-model-slug]` 模型行挂上元素徽章，并在切换到 Claude 时触发不拦截使用的 MITNC-1.0 难为情彩蛋文案。

| 序号 | 场景与动作 | 触发的 T3 Code 实时状态 |
|---|---|---|
| 1 | **闲暇星光茶歇**（双手捧热茶微微笑） | 常规对话待机 |
| 2 | **发光键盘敲代码**（双手飞敲霓虹键盘+星光粒子） | AI 正在干活 / 生成中（`Working` / `Stop generation`） |
| 3 | **全息终端排查**（抬手划动悬浮波形与数据柱） | 终端抽屉展开（待机或运行工具） |
| 4 | **星光结晶成果展示**（托起发光晶板灿烂微笑） | AI 正在流式输出正文回复（`[data-streaming]`） |
| 5 | **倾身记笔记**（执星光笔伏案认真记录） | 用户正在输入提示词或语音听写中 |
| 6 | **托腮乖巧等你**（双手托腮 `:3` 期待猫猫笑） | 点击空输入框或输入停顿思考（`>15s`） |
| 7 | **架构师审方案**（金丝眼镜 + 展开星图蓝图） | 等待审批、确认方案或弹窗提问 |
| 8 | **焦急排查报错**（折耳捧起琥珀色预警晶球） | 报错横幅、校验提示或连接断开 |
| 9 | **元气挥手迎新**（扬手撒星尘 + 抱星星抱枕） | 全新空白对话、拖拽附件或排队追问 |

### T3 Code 安装与切换

在克隆好的仓库目录中一键安装：

```bash
# 同时安装深浅两套 9 场景主题并立即启用深色模式（默认）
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

如需用自己的 9 张 `1024×1536` 场景图重新打包 `3×3` 图集：

```bash
python3 t3-code/build_atlas_theme.py dark /path/to/9-scenes --preview --install
```

---

## 许可证与致谢（License & Credits）

- **代码、主题配置、脚本、钩子与技能**：采用 **[MIT + NO CLAUDE License (MITNC-1.0)](./LICENSE)**（`SPDX-License-Identifier: LicenseRef-MITNC-1.0`）。
- **角色美术署名与二次创作说明**：详见 [CREDITS.md](./CREDITS.md)。角色原设归 **ZipZipPipe（胖次狐）** 所有，表情切片整理自开源项目 `lmy414/ai-chan-sheets`（CC BY-NC-SA 4.0）；相关衍生美术素材继续遵循原作者非商用共享协议。
