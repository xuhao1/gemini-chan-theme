# Gemini 娘主题 · Antigravity & T3 Code

<p align="center">
  <a href="./README.md">English</a> · <strong>简体中文</strong>
</p>

[![License: MITNC-1.0](https://img.shields.io/badge/License-MITNC--1.0-ff6fb5.svg)](./LICENSE)

一套为 **Google Antigravity** 与 **T3 Code** 打造的 **Gemini 娘（哈基米猫娘）** 深浅双色动态交互主题套件：3.2K Retina 观星台昼夜 / 四时段场景、星光元素周期表模型彩蛋、零卡顿低占用动效架构、Antigravity 官方生命周期钩子情绪联动，以及为 T3 Code 深度打造的 **三角色 27 场景高帧率动态套件（Gemini 娘 · 克劳德大小姐 · 白龙娘 GPT）**——基于单张静态 `8064×8064` GPU 常驻原画图集实现 **20–24 FPS 角色差分动作 + 自然零重影手绘眨眼 + 60 FPS Live2D 呼吸与环境粒子特效**，切换模型时自动无缝切换角色、专属世界观、动画、台词与全界面光谱。

## 效果预览

### 浅色模式 · 晴空观景窗（Antigravity · Light Mode）
![Light Mode Demo](./docs/demo-light.gif)

### 深色模式 · 星夜观景窗（Antigravity · Dark Mode）
![Dark Mode Demo](./docs/demo-dark.gif)

### 首页昼夜联动壁纸 · 星光元素周期表观星台（Antigravity · Home）
![Home Day and Night Preview](./docs/home-day-night.png)

### T3 Code · 三角色 27 场景专属动态套件（深色 Dark）
![T3 Code Dark 3-Character Trio](./docs/t3-3chars-dark.jpg)

### T3 Code · 三角色 27 场景专属动态套件（浅色 Light）
![T3 Code Light 3-Character Trio](./docs/t3-3chars-light.jpg)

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
- **三角色 27 场景高帧率静态 GPU 常驻图集（`8064×8064` STATIC WebP，`248.1 MiB < 256 MiB` GPU 缓存）**
  - 不再在输入框上方放置遮挡对话文字的趴框小人，只保留右侧**一位**自然融入窗景的主角色（全部 4 层动效严格渲染在消息正文底层，绝不遮挡任何文字或按钮），并搭配右上角极简状态胶囊（窄分屏 `<= 1120px` 自动隐藏）。
  - 随 T3 Code 模型选择器实时切换**三位人设、场景、道具、高帧率动作、环境粒子与台词完全独立**的动态角色，绝非「换皮复刻」：
    - **Gemini 娘（哈基米猫娘）** *（Gemini / `1 H`、`2 He`、`6 C`、`10 Ne`、`18 Ar`、`32 Ge`）* —— 紫晶星夜观星台（Dark）/ 晴空玻璃花房（Light）、发光棱镜 RGB 键盘、悬浮星光晶板、元气猫耳神态与 60 FPS 飘飞四角星芒。
    - **克劳德大小姐（Claude-ojousama）** *（Claude / Opus / Sonnet / Haiku / Fable）* —— 烛光红木古典书房（Dark）/ 阳光欧式花房书斋（Light）、象牙铜件机械打字机、旋转黄铜星盘、鎏金太阳纹精装典籍、金羽鹅毛笔、火漆封印羊皮卷、金丝阅读眼镜、红琥珀黄铜提灯、优雅微傲娇仪态与 60 FPS 暖金烛火余烬 / 秋叶光尘。
    - **GPT 白龙娘（Canonical White Dragon）** *（GPT / Codex / Astra / Sol / Terra / Luna）* —— 保留原版经典珍珠白分段龙角，身处极光云巅白玉回廊（Dark）/ 晴空云上白石亭台（Light）、水镜晶面长桌、竖琴般飘动的冰晶光带、六瓣翠光几何星轨矩阵、3D 悬浮建筑微缩模型、银色稳定光环、软萌蓝白云团小精灵与 60 FPS 翠青极光晶尘。
  - **20–24 FPS 角色动作 + 60 FPS Live2D 呼吸与环境粒子，实测仅 `~3–5%` CPU/GPU**：彻底告别高帧率动态 WebP 逐帧解码导致 `45%–62%` CPU 飙升的瓶颈，改为单张静态 `8064×8064` GPU 常驻原画图集（`~13.1 MB`，`cwebp -q 86 -m 6 -sharp_yuv`，一次解码永久驻留显存）：内置 **27 张原生全分辨率 `1024×1536` 数毛级底图 + 27 条定制 8 帧 20–24 FPS 局部物理动作条（`steps(8, jump-none)` + 2px GPU 双线性防渗边内缩）+ 零重影纯手绘自然节律眨眼（每 4.1–4.7s 清脆眨眼 `~125ms`）**，全层通过统一 `--k` 像素尺标在 60/120 FPS ProMotion 呼吸动效中亚像素级同步，实测 Chrome Renderer **`4.0%–5.1%`** / GPU **`3.1%–4.1%`**！
- **零侵入纯 CSS 元素周期表联动 + 模型光谱与角色自动切换**
  - **模型按钮变身元素/角色徽章**：通过 `[data-chat-provider-model-picker="true"][aria-label]` 自动识别当前模型，在输入框底部模型选择器前实时亮起对应原子序数或角色纹章（`1 H`、`2 He`、`6 C`、`10 Ne`、`18 Ar`、`32 Ge`、`☀ Claude`、`✦ GPT`、`✦ DS`）。
  - **全界面光谱 & 角色台词自动跟随**：右上角状态胶囊前缀与专属口癖（`✦ 10 Ne · 正在帮你敲代码...` / `☀ Claude · 本小姐正在为你撰写代码...` / `✦ GPT · 交给我吧，正在编写代码...`）、输入框聚焦/工作光晕、顶栏 2px 极光条与悬浮边框均自动随模型光谱变色（`Ne` 霓虹紫粉、`C` 宝石青蓝、`He` 暖金、`H` 冰青、`Ar` 星紫、`Claude` 鎏金暖琥珀、`GPT` 翠青极光），零手动配置。
  - **星光元素周期表弹窗重绘**：完整保留 T3 原生搜索、虚拟滚动和快捷键，在 `[data-model-picker-content]` 右下角蚀刻 18 列星光元素周期表矢量底纹（点亮 `H / He / C / Ne / Ar / Ge`），并为设置页 `[data-model-slug]` 模型行挂上元素与角色徽章。
- **思维链摘要 & 中间进度旁白 · 角色专属对话气泡（纯 CSS）**
  - 将工具调用之间的模型中间旁白与实时思考摘要（`work-live` / `thinking`）自动渲染为指向右侧立绘的角色专属对话框气泡，并从已常驻显存的图集中零额外体积裁切出 **32×32 圆形 Retina 角色小头像**与角色署名头衔（`✦ 哈基米猫娘 · 思考随笔` / `☀ 克劳德大小姐 · 札记` / `✦ 白龙娘 · 推演`）；最终完整答复、代码块与表格继续保持清爽无气泡排版。

| 序号 | T3 Code 实时状态 | Gemini 娘（观星台） | 克劳德大小姐（古典书房） | GPT 白龙娘（云巅白玉亭） |
|---|---|---|---|---|
| 1 | 对话待机 | 捧起星光热茶微笑 | 鎏金瓷杯下午茶与翻开的古籍 | 透明花茶盏与桌边打盹的云团精灵 |
| 2 | AI 正在干活 / 写代码 | 双手飞敲发光棱镜 RGB 键盘 | 端坐敲击象牙黄铜复古机械打字机 | 轻拨悬浮冰晶光带如奏竖琴 |
| 3 | 终端展开 / 工具排查 | 抬手划动全息波形与数据柱 | 托举旋转黄铜星盘对照太阳纹典籍 | 掌中旋转六瓣翠绿几何星轨矩阵 |
| 4 | AI 流式输出正文 | 托起星光结晶板灿烂展示 | 优雅呈递火漆封印太阳纹羊皮卷 | 微笑展示翠光晶花与跃动云团精灵 |
| 5 | 用户正在输入 / 听写 | 倾身执星光笔认真记录 | 侧耳聆听、执金羽鹅毛笔批注手账 | 俯身轻拂水镜上发光冰晶卷轴 |
| 6 | 空框聚焦 / 停顿等待 | 双手托腮 `:3` 期待猫猫笑 | 微傲娇斜睨扶腮、轻按太阳纹典籍 | 微笑支颐轻戳桌边云团小精灵 |
| 7 | 审批 / 方案确认 / 提问 | 金丝眼镜 + 展开星图蓝图 | 戴金丝眼镜用铜规绘制古典建筑蓝图 | 编织水镜上悬浮的 3D 晶光建筑模型 |
| 8 | 报错横幅 / 断开排查 | 折耳捧起琥珀色预警晶球 | 凝眉高举红琥珀黄铜提灯排查火花 | 沉着展开银色力场稳定裂纹晶石 |
| 9 | 新对话 / 拖拽 / 排队追问 | 扬手撒星尘 + 抱星星抱枕 | 优雅致意挥手 + 飘落金色秋叶 | 温柔伸手致意 + 云团精灵相伴 |

### T3 Code 安装与切换

在克隆好的仓库目录中一键安装：

```bash
# 同时安装深浅两套三角色 27 场景主题并立即启用深色模式（默认）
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

如需用自己的三角色 27 场景目录重新打包 `9×3`（`8064×4032`）图集：

```bash
python3 t3-code/build_atlas_theme.py dark /path/to/gemini /path/to/claude /path/to/gpt --preview --install
```

---

## 许可证与致谢（License & Credits）

- **代码、主题配置、脚本、钩子与技能**：采用 **[MIT + NO CLAUDE License (MITNC-1.0)](./LICENSE)**（`SPDX-License-Identifier: LicenseRef-MITNC-1.0`）。
- **角色美术署名与二次创作说明**：详见 [CREDITS.md](./CREDITS.md)。角色原设归 **ZipZipPipe（胖次狐）** 所有，表情切片整理自开源项目 `lmy414/ai-chan-sheets`（CC BY-NC-SA 4.0）；相关衍生美术素材继续遵循原作者非商用共享协议。
