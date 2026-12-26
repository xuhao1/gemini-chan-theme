# Gemini 娘主题 · Antigravity & T3 Code

<p align="center">
  <a href="./README.md">English</a> · <strong>简体中文</strong>
</p>

[![License: MITNC-1.0](https://img.shields.io/badge/License-MITNC--1.0-ff6fb5.svg)](./LICENSE)

一套为 **Google Antigravity** 与 **T3 Code** 打造的 **Gemini 娘（哈基米猫娘）** 深浅双色动态交互主题套件：3.2K Retina 观星台昼夜 / 四时段场景、星光元素周期表模型彩蛋、零卡顿低占用动效架构、Antigravity 官方生命周期钩子情绪联动、T3 Code 原生深浅主题与左侧趴框张望小人，以及遵循 MITNC-1.0 的「选 Claude 难为情拒绝但尊重你」专属彩蛋。

## 效果预览

### 浅色模式 · 晴空观景窗（Antigravity · Light Mode）
![Light Mode Demo](./docs/demo-light.gif)

### 深色模式 · 星夜观景窗（Antigravity · Dark Mode）
![Dark Mode Demo](./docs/demo-dark.gif)

### 首页昼夜联动壁纸 · 星光元素周期表观星台（Antigravity · Home）
![Home Day and Night Preview](./docs/home-day-night.png)

### T3 Code · 左侧趴框张望小猫娘（4 姿态 · 深浅双色）
![T3 Code Peeking Preview](./docs/t3-peek-preview.png)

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

基于 T3 Code 原生主题系统（`~/.t3/userdata/themes/` 与 `t3 theme set`）深度定制，针对 macOS 120Hz ProMotion 屏幕做了零空转 GPU 优化。

### 特性一览

- **深浅双套原生主题（全部 61 项 WCAG 校验配色角色）**
  - **深色**：`hajimi-gemini-dark`（`哈基米猫娘 · 星夜`）
  - **浅色**：`hajimi-gemini-light`（`哈基米猫娘 · 晴空`）
- **3.2K Retina 自然眨眼壁纸**
  - 复用 `3200×2000` 2 帧眨眼 WebP 壁纸（待机实测 Renderer `~0.4%` / GPU `~0.6%`），搭配左侧柔和阅读渐变蒙层确保对话与代码块清晰锐利；亦可通过 `--static` 切换 1 帧纯静态壁纸。
- **左侧趴输入框张望小猫娘（零无限 `@keyframes` 循环）**
  - 专属 2× Retina 4 姿态透明精灵带（`880×152` → `110×76` CSS px），锚定在输入框**左上沿**（`left: 24px`），所有移动严格限定在左半边，绝不遮挡右侧 3.2K 大立绘或排队 / 直接发送按钮：
    - **空闲未聚焦**：停在左侧边沿乖巧微笑探头（`0px`）。
    - **聚焦等待输入**：探身向前朝左下张望你落笔（`+8px`）。
    - **输入正文与多段换行**：顺着左半边轻柔滑移（`+32px → +74px → +116px → +155px`），交替朝左下 / 右下张望你写到哪里。
    - **停顿思考 > 15s**：切回安心微笑等你（`data-idle-caret`）。
    - **AI 生成回复中**：稳稳停在左沿（`+10px`），切换星星眼托腮专注围观。
  - **100% 纯 CSS 事件驱动**：仅使用 `transition: transform` 与 `:has()` 状态选择器，无任何后台 120Hz 空转重绘，并完整响应 `prefers-reduced-motion`。

### T3 Code 安装与切换

在克隆好的仓库目录中一键安装：

```bash
# 同时安装深浅两套主题并立即启用深色模式（默认）
sh t3-code/install.sh

# 安装并直接启用浅色模式
sh t3-code/install.sh --light

# 使用 1 帧纯静态 3.2K 壁纸替代 2 帧眨眼壁纸
sh t3-code/install.sh --static

# 卸载并一键恢复默认 t3-code 主题
sh t3-code/install.sh --uninstall
```

也可以随时用 T3 Code CLI 切换：

```bash
t3 theme set ~/.t3/userdata/themes/hajimi-gemini-dark.json --id hajimi-gemini-dark
t3 theme set ~/.t3/userdata/themes/hajimi-gemini-light.json --id hajimi-gemini-light
t3 theme set t3-code  # 恢复默认主题
```

如需自定义趴框小人尺寸、左边距，或替换自己的 2×2 RGBA 精灵图，可直接重新构建：

```bash
python3 t3-code/build_peek_theme.py t3-code/assets/gemini-chan-peek-2x2.webp --left 24 --width 110 --height 76 --install
```

---

## 许可证与致谢（License & Credits）

- **代码、主题配置、脚本、钩子与技能**：采用 **[MIT + NO CLAUDE License (MITNC-1.0)](./LICENSE)**（`SPDX-License-Identifier: LicenseRef-MITNC-1.0`）。
- **角色美术署名与二次创作说明**：详见 [CREDITS.md](./CREDITS.md)。角色原设归 **ZipZipPipe（胖次狐）** 所有，表情切片整理自开源项目 `lmy414/ai-chan-sheets`（CC BY-NC-SA 4.0）；相关衍生美术素材继续遵循原作者非商用共享协议。
