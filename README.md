# Hajimi AI-chan · One cast, five AI agent clients

<p align="center">
  <strong>English</strong> · <a href="./README.zh-CN.md">简体中文</a>
</p>

<p align="center">
  <img src="./docs/cast.webp" alt="The four characters: Gemini-chan, Claude-ojousama, White-Dragon GPT-chan and DeepSeek-chan" width="100%">
</p>

[![Code: MIT](https://img.shields.io/badge/code-MIT-ff6fb5.svg)](./LICENSE) [![Art: non-commercial](https://img.shields.io/badge/art-non--commercial-5bb6ff.svg)](./CREDITS.md)

**Whichever agent you run, its own character keeps you company.** The same cast, portraits and animation work in **Antigravity**, **T3 Code**, **DeepSeek Harness**, **Codex Desktop** and **Claude Desktop / Claude Code**. Switch the model and the character, colours and captions follow. She reacts while the agent thinks, writes code or hits an error.

Everything uses each client's official theme, plugin or pet interface. No client files are modified.

<p align="center">
  <img src="./docs/typing.webp" alt="All four characters at work: keyboard, typewriter, zither strings and a water-glass keyboard" width="100%">
</p>

<p align="center">
  <img src="./docs/actions.webp" alt="Actions of single scenes: cat-shaped steam, turning crystal, raised teacup, swinging lantern, poking the cloud, catching the cloud, palace lighting up, whale leaping in a globe" width="100%">
</p>

Every scene has an action of its own. Keys really go down while she types.

## Multi-agent support

| Model | Character | While writing code |
|---|---|---|
| Gemini and anything else | **Gemini-chan** | Prism keyboard, keys sinking and glowing, glances down and smiles |
| Claude, Opus, Sonnet, Haiku, Fable | **Claude-ojousama** | Vintage typewriter, cool and focused |
| GPT, Codex, Astra, Sol, Terra, Luna | **White-Dragon GPT-chan** | A zither of light, both hands sweeping across the strings |
| DeepSeek | **DeepSeek-chan** | Water-glass keyboard, puffed cheeks |

| Client | Characters | Follows the model | Portrait and scene actions | Chat portraits and bubbles | Dark and light | Install |
|---|---|---|---|---|---|---|
| **T3 Code** | 4 | ✓ | ✓ | ✓ | ✓ | `sh t3-code/install.sh` |
| **DeepSeek Harness** | 4 | ✓ | ✓ | ✓ | ✓ | `sh deepseek-harness/install.sh` |
| **Antigravity** | Gemini-chan | Element colours | ✓ | Status bubble | ✓ | [Clone into the plugin folder](#install-for-antigravity) |
| **Codex Desktop** | 4 pets | Pick in settings | 11 pet actions | — | ✓ | `sh codex-desktop/install.sh` |
| **Claude Desktop / Code** | 4 | `/hajimi` command | Vector portraits, idle and at work | Status band | ✓ | `sh claude-desktop/install.sh` |

All clients read the same [cast table](./assets/atlas/cast.json) and [shared atlas](./assets/atlas/layout.json). Change a picture or a caption once and all five update together.

### DeepSeek Harness, actual interface

![DeepSeek Harness, dark](./docs/dsh-dark.webp)

![DeepSeek Harness, light](./docs/dsh-light.webp)

### The four characters in T3 Code

![T3 Code scenes, dark](./docs/t3-cast-dark.webp)

![T3 Code scenes, light](./docs/t3-cast-light.webp)

### Antigravity home wallpaper by day and night

![Antigravity home, day and night](./docs/home-day-night.png)

---

## Google Antigravity Plugin

### Highlights

- **3.2K Retina Conservatory & 4-Period Lighting (`3200×2000`, 16:10)**
  - **High-contrast reading zone protection**: The left 64% blends cleanly into a pure reading canvas (Dark `#0E1020` / Light `#F1F5FC`), with softened highlights at night. Body text, reasoning chains, and all 18 Prism syntax tokens pass **WCAG AA (>= 4.99:1)**.
  - **Automatic time-of-day skies**: Transitions smoothly through dawn, sunlit day, Makoto Shinkai-inspired orange/violet sunset, starry night, and warm late-night desk lamp lighting, while tracking macOS Light/Dark appearance.
- **Periodic Table Model Awareness & "Bashful Claude Refusal" Easter Egg**
  - **118-Element glass-etched Home wallpaper**: A complete 18-column Periodic Table softly etched onto the upper-left sky, highlighting active Antigravity model elements (`1 H`, `2 He`, `6 C`, `10 Ne`) and honoring legacy `18 Ar` with a dashed star frame.
  - **Minimal composer-top model pill**: A single quiet companion chibi and clean status pill above the composer (no clutter, never blocking action bars) displaying the active element spectrum prefix (e.g. `✦ Ne · Editing react.py nya~`).
  - **Bashful Claude refusal (respectful & non-blocking)**: When switching to a Claude model, Gemini-chan shifts to a shy, bashful expression and hides by the window (`"Uhh… picking Claude makes me shy… I respect your choice though, I'll wait by the window >_<"`). **Never blocks chat or tool execution**, and perks right back up when returning to Gemini/element models.
- **Official `hooks.json` Live Reactions (Zero Permanent Sidebar, Zero Client Patching)**
  - **Contextual speech bubbles**: Reacts to edited/read filenames, test runs and green passes, `git push`, web search, subagent launches, multi-turn debugging, and comeback victories after repeated errors.
  - **Character animation** shares the typing, idle and tools actions with T3. The 2240×1400 typing wallpaper loops every 2.4 s, with one frame each for finger up, key down and release. Time-specific scenes and reactions remain exclusive to Antigravity.
  - **Motion** defaults to smart with a static composer and animated WebP. Discrete adds walking and caption changes. Off selects static illustrations.
  - **Soft wind-chime audio & long-task notifications**: 5 gentle music-box / wind-chime `.wav` cues that follow macOS system volume and Do Not Disturb; long tasks (default >= 45s, 60s cooldown) chime softly and send a macOS notification.
  - **Bond leveling & `/hajimi` skill**: Supports head-pats, fish-treat feeding, 4 dialogue personalities (`sweet` / `tsundere` / `architect` / `zen`), gentle Pomodoro break reminders, scene previews, and an optional lightweight companion persona (default `off`, zero context pollution).

### Install for Antigravity

Clone this repository into Antigravity's global plugins directory:

```bash
git clone git@github.com:xuhao1/gemini-chan-theme.git ~/.gemini/config/plugins/gemini-chan-theme
```

Then in Antigravity:
1. Open **Customizations / Plugins** and click **Apply** on the theme card.
2. Under **Settings > Appearance**, set appearance to **System** and choose the theme preset to auto-switch between Dark and Light modes (revert to `Default` anytime).

### Common `/hajimi` Commands

- `/hajimi` — View today's stats, bond level, and unlocked Periodic Table elements
- `/hajimi pat` / `/hajimi feed <treat>` — Pat Gemini-chan's head or feed snacks
- `/hajimi scene auto|dawn|day|sunset|night|latenight` — Preview any time-of-day conservatory scene
- `/hajimi element auto|H|He|C|Ne|Ar|Ge|Au|Claude` — Preview a model element or the bashful Claude reaction
- `/hajimi personality sweet|tsundere|architect|zen` — Switch bubble copywriting style
- `/hajimi sound done|success|alert|purr_chime|levelup` — Audition built-in wind-chime sounds
- `/hajimi persona on|off` — Toggle lightweight catgirl companion tone (default `off`)
- `/hajimi motion smart|discrete|off` — Switch motion tier (`smart` default: blink/typing WebP + zero-lag static header; `discrete`: discrete stroll + caption cycle; `off`: fully static)

---

## T3 Code Native Theme

Each native T3 theme uses CSS and one shared atlas for its appearance.

### Highlights

- **Paired Dark & Light Native Themes (`61` WCAG-verified color roles)**
  - **Dark**: `hajimi-gemini-dark` (*哈基米猫娘 · 星夜*)
  - **Light**: `hajimi-gemini-light` (*哈基米猫娘 · 晴空*)
- **Four characters and 32 portraits** at 1024×1536 each. Gemini-chan, Claude-ojousama and GPT-chan have nine scenes, DeepSeek-chan has five and reuses them for the remaining states. Each 8192×11872 atlas has no alpha channel, so browsers can decode it as YUV in about 139 MiB.
  - The portrait sits behind the conversation. At window widths up to 1120px the status pill hides and the portrait is dimmed as a whole.
  - When the chat area is 1800px wide or less, text overlaps the portrait, so full replies get a bubble. Wider windows stay unboxed.
  - The model picker selects Gemini with a prism keyboard, Claude with a vintage typewriter, GPT with a zither of light, or DeepSeek with a water-glass keyboard.
  - **Typing**: both hands take turns from one fingering. Every finger has a lifted and a pressed frame, and its key sinks and lights up with it. GPT-chan does not type, her hands sweep left and right across zither strings. The eyes drop to the keys, blink and look up.
  - **Every other scene has its own action**: 28 clips of 5 to 12 frames, drawn separately for dark and light. Each action is followed by a rest, and blinks fall into that rest. Reduced motion shows the still portrait.
  - Presentation requires a streaming final row and a running turn, with no working row or open terminal.
- **Zero-Intrusion Periodic Table Model Picker Skin & Automatic Element Spectrum (Pure CSS)**
  - **Element & Character Tile Model Button**: Automatically detects the active model via `[data-chat-provider-model-picker="true"][aria-label]` and stamps a miniature Periodic Table or character emblem (`1 H`, `2 He`, `6 C`, `10 Ne`, `18 Ar`, `32 Ge`, `☀ Claude`, `✦ GPT`, `✦ DS`) onto the composer model trigger.
  - Captions, the status pill, focus border and badges follow the selected model.
  - **Starlight Periodic Table Picker & Settings Badges**: Etches a crisp 18-column Periodic Table SVG watermark (highlighting `H / He / C / Ne / Ar / Ge`) inside `[data-model-picker-content]` without touching T3 Code's native search, virtual scrolling, or shortcuts, and adds element/character badges to `[data-model-slug]` rows in Settings.
- **Character-Voiced Thinking Summary & Mid-Turn Commentary Speech Bubbles (Pure CSS)**
  - Shows live thinking summaries (`work-live` / `thinking`) and every prose reply like a phone chat: a frameless bust on the left, name above, bubble beside it. Long reports with code, tables or headings get a bubble without a portrait. The name follows the model (`✦ 哈基米猫娘 · 思考随笔` / `☀ 克劳德大小姐 · 札记` / `✦ 白龙娘 · 推演` / `✦ DeepSeek 娘 · 深潜札记`).

| # | T3 Code Live State | Gemini-chan (Observatory) | Claude-ojousama (Classical Library) | GPT-chan (White Dragon · Cloud Pavilion) | DeepSeek-chan (Marine Observatory) |
|---|---|---|---|---|---|
| 1 | Idle in active chat | Tea steam gathers into a cat's head, winks and drifts apart | Raises her gilt teacup and lowers it again | Dot, the cloud spirit, naps and blows a bubble, then peeks when it pops | Tea steam turns into a little whale |
| 2 | AI working / coding | Types on a prism keyboard, keys sinking and glowing, looks down, blinks, smiles up | Both hands take turns at the typewriter, keys sinking and springing back | Both hands sweep across glowing zither strings | Pursed lips over a water-glass keyboard, then looking up with a laugh |
| 3 | Terminal / tool use | Taps a hologram and a ring of light spreads | Spins the rings of a brass astrolabe | A six-petal orbital matrix turns and opens above her palm | Same as typing |
| 4 | Streaming reply | A crystal turns full circle above her palm | Presents a scroll, ribbon fluttering, seal glinting | Dot flies a lap around the spinning rosette | A tiny whale leaps inside a sphere of water-light |
| 5 | User typing / voice | Her stylus leaves a line of glowing script | Her gold quill leaves a line of ink | Her fingertips draw light on a scroll of water | Joins stars into a constellation with a crystal pen |
| 6 | Focused empty / wait | Cheeks in hands, tail swaying | Drums her fingers on a closed tome | Pokes Dot, who squashes and giggles | Same as idle |
| 7 | Approval / plan / ask | Two plan cards get golden check marks one after the other | Draws a golden line across a blueprint | A palace of light wakes window by window | Same as writing |
| 8 | Error / alert | The warning orb flares between her hands | Her raised lantern swings | A fractured crystal closes and splits again | The alarm lamp flashes on the buoy in her arms |
| 9 | New thread / drop / queue | Waves, hugging a star plushie | Waves among floating autumn leaves | Dot drops onto her palm and bounces back up | Same as presenting |

### Install for T3 Code

From inside the cloned repository:

```bash
# Install both Dark & Light four-character themes and activate Dark mode (default)
sh t3-code/install.sh

# Or activate Light mode directly
sh t3-code/install.sh --light

# Uninstall and revert to the default `t3-code` theme
sh t3-code/install.sh --uninstall
```

You can also switch between modes anytime via the T3 Code CLI:

```bash
t3 theme set ~/.t3/userdata/themes/hajimi-gemini-dark.json --id hajimi-gemini-dark
t3 theme set ~/.t3/userdata/themes/hajimi-gemini-light.json --id hajimi-gemini-light
t3 theme set t3-code  # revert to default
```

### Maintaining the shared atlas

The [cast table](./assets/atlas/cast.json) holds the models, colours, captions and scenes of every character. The [layout](./assets/atlas/layout.json) holds the coordinates of portraits, keyframes and transparent companions. The T3 and DeepSeek Harness styles are generated from both files and use the dark and light portrait sheets directly. Codex installs the corresponding transparent character sheets. Antigravity wallpapers and composer sprites and Claude SVG paths are exported from these masters. Every keyframe coordinate is a multiple of 32, which keeps frame changes free of sub-pixel shake. The atlas has to stay opaque: with an alpha channel browsers need more than twice the memory for it. The outlines of the chat portraits are therefore four small masks (`bust-*.avif`) inside the CSS. Animations may only change `transform` and `opacity`, which run on the compositor. Any other property wakes the main thread at the full refresh rate and makes T3 Code lag, so the tests reject it. Node.js is only needed when changing artwork, captions or timing.

```bash
npm --prefix scripts ci
npm --prefix scripts run build
npm --prefix scripts test
```

---

## DeepSeek Harness Plugin

Built on the official plugin interface. No client files are modified. Tested with DeepSeek Harness 0.4.0-rc.2.

- **Four characters follow the session's model.** DeepSeek models bring DeepSeek-chan, who also covers models the table does not know.
- **Chat portraits and bubbles**: every reply and the running indicator show a frameless bust, a name and a bubble.
- **Character animation**: the same keyframes as T3. Running, finished, error, writing and idle each have an action.
- **Settings page**: keep one character on stage or hide the portrait under **Settings → 哈基米主题**.
- With reduced motion enabled, only the still portrait is shown.

One command, without cloning (a download of about 50 MB):

```bash
dsh plugin --profile web add github:xuhao1/gemini-chan-theme
```

From a clone, or for the Mac app:

```bash
# Install into the desktop profile used by the Mac app
sh deepseek-harness/install.sh

# The web profile, or one of your own
sh deepseek-harness/install.sh --profile web

# Remove
sh deepseek-harness/install.sh --uninstall
```

Restart DeepSeek Harness afterwards.

---

## Codex Desktop Adapter

Native zero-hack companion pets and paired Light/Dark themes for **Codex Desktop** (`/Applications/ChatGPT.app`) using its official `~/.codex/pets/` custom pet engine and `~/.codex/config.toml` `[desktop]` theme settings.

### Highlights

- **4 Official Animated Floating Pets (`spriteVersionNumber: 2`, `1536×2288` RGBA WebP, 8×11 Grid)**
  - **White-Dragon GPT-chan (`custom:white-dragon-gpt`, Default)**: Keeps her canonical pearl-white segmented dragon horns, emerald-trimmed white robe, and laptop coding animation.
  - **Gemini-chan (`custom:gemini-chan`)**: Heterochromia catgirl with starry violet dress, tail animation, and laptop coding pose.
  - **Claude-ojousama (`custom:claude-ojousama`)**: Copper-amber hair with sunburst floral hairpin, classical dress, and vintage mechanical typewriter coding pose.
  - **DeepSeek-chan (`custom:deepseek-whale`)**: Maid headband, whale fins and tail, with a small water-glass keyboard.
  - Supports all **11 official Codex pet animation rows** with spotless Dark & Light alpha transparency: `idle` + natural blink, `running-right`, `running-left`, `waving`, hover `jumping`, `failed`/alert, `waiting`, `coding`/working, `review`, and **16-direction compass cursor-gaze tracking** (rows 9–10).
- **Paired Dark & Light Chrome + Code Themes (`codex-theme-v1`)**
  - Writes matched Dark & Light Chrome surfaces, semantic diff colors, accents, and code theme IDs directly into `~/.codex/config.toml` `[desktop]`, and also prints ready-to-paste `codex-theme-v1:...` strings for manual import via **Settings → Appearance → Import Theme**.

![Codex Desktop pets](./docs/codex-pets.webp)

### Install for Codex Desktop

```bash
# Install all 4 animated pets & activate White-Dragon GPT-chan (default, 160px)
sh codex-desktop/install.sh

# Or pick a different default character & floating size (80..224 px)
sh codex-desktop/install.sh --character gemini --size 160
sh codex-desktop/install.sh --character claude --size 160
sh codex-desktop/install.sh --character deepseek --size 160

# Install pets only without modifying Chrome/Code themes
sh codex-desktop/install.sh --pets-only
```

Restart Codex Desktop (and make sure Pets overlay is enabled in **Settings → Pets**). You can switch between all 4 companions anytime right inside Codex Desktop's Pets selector.

---

## Claude Desktop & Claude Code Native Theme Mod

Official native Mod plugin (`hajimi-ai-theme`) for **Claude Desktop** and **Claude Code**, built strictly with Anthropic's official `make-colors.js`, `$.theme.set`, `Backdrop`, `AbovePrompt`, `Pane`, and slash-command SDKs — verified **0 errors / 0 warnings** by `claude plugin validate` and passing `claude plugin test`.

### Highlights

- **4 Dual-Mode (Dark & Light) Character Palettes**: **Claude-ojousama** *(default, warm amber-gold classical library)*, **Gemini-chan** *(starlight observatory violet-magenta)*, **White-Dragon GPT-chan** *(emerald aurora cloud pavilion)*, and **DeepSeek-chan** *(moonlit marine observatory)* — every token generated via official `make-colors.js` with full WCAG contrast compliance.
- **Portraits**: the character stands at the right edge, above the message box. She starts typing or playing when you send a message and picks up her tea again once the answer is there. Claude's backdrop takes vector art only, so the portraits are redrawn as paths, finest around the face. The room follows light and dark mode. The picture is still and costs no CPU.
- **Original artwork in the panel**: **Panel** on the status band, or `/hajimi panel`, shows the original portrait.
- **Synthesized Calm Soundscapes & Live Companion UI**: Gentle character-specific ambient loops + event cues (`send` / `tool` / `compact` / `done` / `ask` / `error` / `click`), live `AbovePrompt` companion status strip reacting to `session.start` / `prompt.submit` / `tool.call` / `turn.complete`, and an interactive docked `Pane` control center.

![Claude Desktop backdrops](./docs/claude-backdrops.webp)

### Install for Claude Desktop & Claude Code

```bash
# Symlink into ~/.claude/skills/hajimi-ai-theme (auto-loaded on next session)
sh claude-desktop/install.sh

# Optional: verify manifest, types, contrast, and unit tests via Claude CLI
claude plugin validate ./claude-desktop
claude plugin test ./claude-desktop
```

Open a new session (or restart Claude Desktop) and use `/hajimi`:
- `/hajimi claude` / `/hajimi gemini` / `/hajimi gpt` / `/hajimi deepseek` — Switch the character, palette and soundscape
- `/hajimi panel` — Open the side panel with the original portrait and the settings
- `/hajimi sound` — Toggle calm synthesized ambience & cues
- `/hajimi band` — Toggle the `AbovePrompt` companion status strip
- `/hajimi off` — Restore Claude's default theme immediately

---

## License & Credits

- **Code, theme configs, scripts, hooks, and skills**: Licensed under the **[MIT License](./LICENSE)** (`SPDX-License-Identifier: MIT`).
- **Character art** is not covered by the MIT licence and is for non-commercial use only. The original character designs belong to **ZipZipPipe (胖次狐)**. DeepSeek-chan goes back to **上善无形**'s original character 溟月 and ZipZipPipe's whale-girl design, and the derived pictures here are shared under **CC BY-NC-SA 4.0**. Sources and changes are listed in [CREDITS.md](./CREDITS.md).
