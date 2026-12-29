# Gemini-chan Theme Suite · Antigravity · T3 Code · Codex Desktop · Claude Desktop

<p align="center">
  <strong>English</strong> · <a href="./README.zh-CN.md">简体中文</a>
</p>

[![License: MIT](https://img.shields.io/badge/License-MIT-ff6fb5.svg)](./LICENSE)

A dual-mode (Dark & Light) **AI-Chan Trio (*Gemini-chan · Claude-ojousama · White-Dragon GPT-chan*)** interactive theme & companion suite for **Google Antigravity**, **T3 Code**, **Codex Desktop**, and **Claude Desktop / Claude Code** — built 100% on each app's official native extension/theme APIs (zero binary patching, zero code-signing breakage) under the MIT License.

## Previews

### Light Mode · Sunlit Conservatory (Antigravity)
![Light Mode Demo](./docs/demo-light.gif)

### Dark Mode · Starlight Observatory (Antigravity)
![Dark Mode Demo](./docs/demo-dark.gif)

### Home Day & Night Wallpapers · Starlight Periodic Table Observatory (Antigravity)
![Home Day and Night Preview](./docs/home-day-night.png)

### T3 Code · 3-Character 27-Scene Animated Trio (Dark & Light)
![T3 Code Dark 3-Character Trio](./docs/t3-3chars-dark.jpg)

![T3 Code Light 3-Character Trio](./docs/t3-3chars-light.jpg)

### T3 Code · 64×64 Character Avatar Speech & Thinking Bubbles
![T3 Code 64px Character Speech Bubbles](./docs/t3-bubbles-64px.jpg)

### Codex Desktop · Official Floating Animated Pets Trio (Dark & Light)
![Codex Desktop Animated Pets Trio](./docs/codex-desktop-pets.png)

### Claude Desktop & Claude Code · Native Dual-Mode Vector Backdrops
![Claude Desktop Dual-Mode Backdrops](./docs/claude-desktop-backdrops.png)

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
  - **Multi-state 3.2K character illustrations**: 4-frame low-memory typing on a glowing keyboard (kept under Chromium's 128 MiB decode cache budget), focused reading, blushing, pouting, surprised, teary, bashful Claude window-hide, and 2-frame natural blinking idle.
  - **3-tier zero-lag motion engine (`/hajimi motion`)**: Defaults to `smart` (3.2K dirty-rect WebP animations + zero-timer static SVG composer bar, bypassing Chromium's 60Hz full-screen SVG repaint), with `discrete` (pure SMIL discrete-step stroll & 4-caption rotation) and `off` (100% static zero-overhead) options.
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
- `/hajimi motion smart|discrete|off` — Switch motion tier (`smart` default: 3.2K blink/typing WebP + zero-lag static header; `discrete`: discrete stroll + caption cycle; `off`: fully static)

---

## T3 Code Native Theme

Full native theme support for **T3 Code** (`~/.t3/userdata/themes/` & `t3 theme set`), engineered for **zero text-blocking clutter** and **0% idle GPU overhead** on 120Hz ProMotion displays.

### Highlights

- **Paired Dark & Light Native Themes (`61` WCAG-verified color roles)**
  - **Dark**: `hajimi-gemini-dark` (*哈基米猫娘 · 星夜*)
  - **Light**: `hajimi-gemini-light` (*哈基米猫娘 · 晴空*)
- **3-Character 27-Scene High-FPS Static GPU-Resident Atlas (`8064×8064` STATIC WebP, `248.1 MiB < 256 MiB` GPU Cache)**
  - No composer-top peeking chibi blocking chat messages — only **one** seamless right-side companion rendered strictly behind messages (`isolation: isolate` + negative `z-index` stack), paired with a sleek non-blocking top-right status pill (auto-hidden on narrow panes `<= 1120px`).
  - Automatically switches between **3 completely distinct characters, worlds, props, 20–24 FPS action loops, 60 FPS ambient VFX, and in-character dialogue** based on the active model selected in T3 Code's model picker:
    - **Gemini-chan (哈基米猫娘)** *(Gemini / `1 H`, `2 He`, `6 C`, `10 Ne`, `18 Ar`, `32 Ge`)* — Starlight observatory (Dark) / Sunlit glass conservatory (Light), glowing RGB prism keyboard, holographic waveforms, energetic catgirl expressions, and 60 FPS drifting 4-point starlight sparkles.
    - **Claude-ojousama (克劳德大小姐)** *(Claude / Opus / Sonnet / Haiku / Fable)* — Candlelit mahogany classical library (Dark) / Sunlit European conservatory library (Light), vintage ivory-brass mechanical typewriter, golden brass astrolabe, gilded sunburst tome, gold feather quill, wax-sealed scroll, gold-rimmed reading glasses, ruby-amber brass lantern, poised tsundere-aristocrat demeanor, and 60 FPS rising golden candle embers & autumn petals.
    - **GPT-chan (白龙娘 · White Dragon)** *(GPT / Codex / Astra / Sol / Terra / Luna)* — Canonical pearl-white segmented dragon horns in her celestial cloud-top white marble pavilion under emerald aurora (Dark) / sunlit cloud-top ivory colonnade (Light), crystal water-mirror table, harp-like floating frost-glass light ribbons, six-petal geometric orbital matrix & crystal rosette, 3D floating architecture model, silver stabilizing barrier, cute floating blue-white cloud spirit mascot, and 60 FPS rising emerald-aqua aurora crystal motes.
  - **20–24 FPS Character Motion + 60 FPS Live2D Breathing & VFX at `~3–5%` CPU/GPU**: Instead of CPU-heavy multi-frame animated WebPs (`45–62%` Renderer CPU at 12–24 FPS), packs **27 native full-resolution `1024×1536` base portraits + 27 bespoke 8-frame vertical action strips (`steps(8, jump-none)` @ 20–24 FPS with 2px GPU bilinear clamp gutter) + hand-drawn zero-ghosting natural anime blinks (`~125ms` every `4.1–4.7s`)** into ONE single-frame STATIC `8064×8064` WebP (`~13.1 MB`, `cwebp -q 86 -m 6 -sharp_yuv`, `248.1 MiB` decoded — decoded ONCE on GPU!). Verified in real macOS Chrome at **Renderer `4.0–5.1%` / GPU `3.1–4.1%`**.
- **Zero-Intrusion Periodic Table Model Picker Skin & Automatic Element Spectrum (Pure CSS)**
  - **Element & Character Tile Model Button**: Automatically detects the active model via `[data-chat-provider-model-picker="true"][aria-label]` and stamps a miniature Periodic Table or character emblem (`1 H`, `2 He`, `6 C`, `10 Ne`, `18 Ar`, `32 Ge`, `☀ Claude`, `✦ GPT`, `✦ DS`) onto the composer model trigger.
  - **Live Spectral Color & Persona Sync**: Automatically shifts the status pill prefix & character-voiced captions (`✦ 10 Ne · 正在帮你敲代码...` / `☀ Claude · 本小姐正在为你撰写代码...` / `✦ GPT · 交给我吧，正在编写代码...`), composer focus/working aura, header aurora bar, and hover borders to the active model's spectral palette (`Ne` neon magenta-violet, `C` sapphire cyan, `He` solar gold, `H` ice aqua, `Ar` royal lavender, `Claude` warm golden amber, `GPT` emerald mint) with zero manual configuration.
  - **Starlight Periodic Table Picker & Settings Badges**: Etches a crisp 18-column Periodic Table SVG watermark (highlighting `H / He / C / Ne / Ar / Ge`) inside `[data-model-picker-content]` without touching T3 Code's native search, virtual scrolling, or shortcuts, and adds element/character badges to `[data-model-slug]` rows in Settings.
- **Character-Voiced Thinking Summary & Mid-Turn Commentary Speech Bubbles (Pure CSS)**
  - Transforms both live thinking summaries (`work-live` / `thinking`) and mid-turn progress commentary between tool calls (including live-streamed turns) into character-themed dialogue bubbles pointing right toward the active companion, complete with an enlarged **64×64 circular Retina character avatar medallion** cropped straight from the GPU atlas (0 extra bytes!) and character-voiced speaker headers (`✦ 哈基米猫娘 · 思考随笔` / `☀ 克劳德大小姐 · 札记` / `✦ 白龙娘 · 推演`), while keeping final long answers, code blocks, and tables cleanly unboxed.

| # | T3 Code Live State | Gemini-chan (Observatory) | Claude-ojousama (Classical Library) | GPT-chan (White Dragon · Cloud Pavilion) |
|---|---|---|---|---|
| 1 | Idle in active chat | Warm starlight teacup | Gilt porcelain afternoon tea & open tome | Translucent floral teacup & sleeping cloud spirit |
| 2 | AI working / coding | Typing on glowing RGB prism keyboard | Composed typing on vintage brass typewriter | Playing harp-like frost-glass light ribbons |
| 3 | Terminal / tool use | Swiping midair holographic waveforms | Spinning golden brass astrolabe + open tome | Rotating emerald 6-petal orbital crystal matrix |
| 4 | Streaming reply | Presenting glowing crystal tablet | Presenting wax-sealed sunburst scroll | Presenting spinning emerald rosette & cloud spirit |
| 5 | User typing / voice | Leaning in with stylus & crystal notebook | Listening with gold feather quill & leather journal | Leaning in tracing luminous frost-crystal scroll |
| 6 | Focused empty / wait | Cheek-cupping `:3` expectant catgirl smile | Slightly tsundere side-glance over closed tome | Chin-rest smile poking the cute blue cloud spirit |
| 7 | Approval / plan / ask | Gold glasses + starry architectural blueprint | Gold reading glasses drafting classical blueprint | Weaving floating 3D crystal pavilion architecture |
| 8 | Error / alert | Folded ears + amber warning orb | Holding glowing ruby-amber lantern over sparks | Containing fractured crystal in silver barrier |
| 9 | New thread / drop / queue | Waving + hugging star plushie | Graceful greeting wave + floating autumn petals | Warm open-palm welcome with cloud spirit |

### Install for T3 Code

From inside the cloned repository:

```bash
# Install both Dark & Light 3-character 27-scene themes and activate Dark mode (default)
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

Want to pack your own custom 3-character 27-scene folders into a `9×3` (`8064×4032`) T3 Code atlas? Run:

```bash
python3 t3-code/build_atlas_theme.py dark /path/to/gemini /path/to/claude /path/to/gpt --preview --install
```

---

## Codex Desktop Adapter

Native zero-hack companion pets and paired Light/Dark themes for **Codex Desktop** (`/Applications/ChatGPT.app`) using its official `~/.codex/pets/` custom pet engine and `~/.codex/config.toml` `[desktop]` theme settings.

### Highlights

- **3 Official Animated Floating Pets (`spriteVersionNumber: 2`, `1536×2288` RGBA WebP, 8×11 Grid)**
  - **White-Dragon GPT-chan (`custom:white-dragon-gpt`, Default)**: Keeps her canonical pearl-white segmented dragon horns, emerald-trimmed white robe, and laptop coding animation.
  - **Gemini-chan (`custom:gemini-chan`)**: Heterochromia catgirl with starry violet dress, tail animation, and laptop coding pose.
  - **Claude-ojousama (`custom:claude-ojousama`)**: Copper-amber hair with sunburst floral hairpin, classical dress, and vintage mechanical typewriter coding pose.
  - Supports all **11 official Codex pet animation rows** with spotless Dark & Light alpha transparency: `idle` + natural blink, `running-right`, `running-left`, `waving`, hover `jumping`, `failed`/alert, `waiting`, `coding`/working, `review`, and **16-direction compass cursor-gaze tracking** (rows 9–10).
- **Paired Dark & Light Chrome + Code Themes (`codex-theme-v1`)**
  - Writes matched Dark & Light Chrome surfaces, semantic diff colors, accents, and code theme IDs directly into `~/.codex/config.toml` `[desktop]`, and also prints ready-to-paste `codex-theme-v1:...` strings for manual import via **Settings → Appearance → Import Theme**.

### Install for Codex Desktop

```bash
# Install all 3 animated pets & activate White-Dragon GPT-chan (default, 160px)
sh codex-desktop/install.sh

# Or pick a different default character & floating size (80..224 px)
sh codex-desktop/install.sh --character gemini --size 160
sh codex-desktop/install.sh --character claude --size 160

# Install pets only without modifying Chrome/Code themes
sh codex-desktop/install.sh --pets-only
```

Restart Codex Desktop (and make sure Pets overlay is enabled in **Settings → Pets**). You can switch between all 3 companions anytime right inside Codex Desktop's Pets selector.

---

## Claude Desktop & Claude Code Native Theme Mod

Official native Mod plugin (`hajimi-ai-theme`) for **Claude Desktop** and **Claude Code**, built strictly with Anthropic's official `make-colors.js`, `$.theme.set`, `Backdrop`, `AbovePrompt`, `Pane`, and slash-command SDKs — verified **0 errors / 0 warnings** by `claude plugin validate` and passing `claude plugin test`.

### Highlights

- **3 Dual-Mode (Dark & Light) Character Palettes**: **Claude-ojousama** *(default, warm amber-gold classical library)*, **Gemini-chan** *(starlight observatory violet-magenta)*, and **White-Dragon GPT-chan** *(emerald aurora cloud pavilion)* — every token generated via official `make-colors.js` with full WCAG contrast compliance.
- **Pure-Vector Animated Backdrops**: 3 bespoke animated dual-mode `<Svg>` scenes pinned gracefully to the bottom-right corner (`< 55 KB`, zero raster images, zero external URLs, `prefers-reduced-motion` safe) to fully honor Claude Desktop's pure-vector backdrop spec while keeping the reading area distraction-free.
- **Synthesized Calm Soundscapes & Live Companion UI**: Gentle character-specific ambient loops + event cues (`send` / `tool` / `compact` / `done` / `ask` / `error` / `click`), live `AbovePrompt` companion status strip reacting to `session.start` / `prompt.submit` / `tool.call` / `turn.complete`, and an interactive docked `Pane` control center.

### Install for Claude Desktop & Claude Code

```bash
# Symlink into ~/.claude/skills/hajimi-ai-theme (auto-loaded on next session)
sh claude-desktop/install.sh

# Optional: verify manifest, types, contrast, and unit tests via Claude CLI
claude plugin validate ./claude-desktop
claude plugin test ./claude-desktop
```

Open a new session (or restart Claude Desktop) and use `/hajimi`:
- `/hajimi claude` / `/hajimi gemini` / `/hajimi gpt` — Switch active character palette, vector backdrop, and soundscape
- `/hajimi panel` — Open the interactive docked control center pane
- `/hajimi sound` — Toggle calm synthesized ambience & cues
- `/hajimi band` — Toggle the `AbovePrompt` companion status strip
- `/hajimi off` — Restore Claude's default theme immediately

---

## License & Credits

- **Code, theme configs, scripts, hooks, and skills**: Licensed under the **[MIT License](./LICENSE)** (`SPDX-License-Identifier: MIT`).
- **Character art attribution & derivative notice**: See [CREDITS.md](./CREDITS.md). Original character concept by **ZipZipPipe (胖次狐)**; expression reference slices compiled by `lmy414/ai-chan-sheets` (CC BY-NC-SA 4.0). All derivative art assets remain non-commercial under the original creators' terms.
