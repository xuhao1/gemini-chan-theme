# Gemini-chan Theme for Antigravity & T3 Code

<p align="center">
  <strong>English</strong> · <a href="./README.zh-CN.md">简体中文</a>
</p>

[![License: MITNC-1.0](https://img.shields.io/badge/License-MITNC--1.0-ff6fb5.svg)](./LICENSE)

A dual-mode (Dark & Light) **Gemini-chan (哈基米猫娘)** interactive theme suite for **Google Antigravity** and **T3 Code** — featuring 3.2K Retina observatory scenes with 4-period daylight progression, Starlight Periodic Table model Easter eggs, low-CPU motion architecture, official Antigravity lifecycle hook reactions, a native T3 Code 9-scene full-action observatory companion, and the non-blocking *"bashful Claude refusal"* Easter egg under MITNC-1.0.

## Previews

### Light Mode · Sunlit Conservatory (Antigravity)
![Light Mode Demo](./docs/demo-light.gif)

### Dark Mode · Starlight Observatory (Antigravity)
![Dark Mode Demo](./docs/demo-dark.gif)

### Home Day & Night Wallpapers · Starlight Periodic Table Observatory (Antigravity)
![Home Day and Night Preview](./docs/home-day-night.png)

### T3 Code · 9-Scene Full-Action Starlight Observatory (Dark)
![T3 Code Dark 9-Scene Gallery](./docs/t3-scenes-dark.jpg)

### T3 Code · 9-Scene Full-Action Sunlit Conservatory (Light)
![T3 Code Light 9-Scene Gallery](./docs/t3-scenes-light.jpg)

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
- **Single Main Right-Side Character · Animated 9-Scene Full-Resolution Atlas (`3×3` `3072×4608` × 2 Frames)**
  - No composer-top peeking chibi blocking chat messages — only **one** seamless right-side observatory Gemini-chan rendered behind the chat (`isolation: isolate` + `z-index: -1` + soft left-edge feather mask), paired with a sleek non-blocking top-right status pill (auto-hidden on narrow panes `<= 1120px`).
  - Packs **9 full-action `1024×1536` native Retina scenes × 2 hand-drawn keyframes** (`cwebp -q 90 -m 6 -sharp_yuv` + `webpmux`, `~5.0 MB`, `108 MiB` decoded — strictly inside Chromium's `128 MiB` GPU decode cache!) so every hair strand stays razor-sharp while every scene is genuinely alive (alternating typing hands, waving arm, swiping hologram, levitating crystal + wink, writing stylus, serene tea blink, blueprint scanline, pulsing warning orb, twinkling stars), paired with active-only pure-opacity GPU UI VFX (breathing starlight composer halo + header aurora beam; `~1.5%` GPU idle / `~4.6%` GPU active).
- **Zero-Intrusion Periodic Table Model Picker Skin & Automatic Element Spectrum (Pure CSS)**
  - **Element Tile Model Button**: Automatically detects the active model via `[data-chat-provider-model-picker="true"][aria-label]` and stamps a miniature Periodic Table tile (`1 H`, `2 He`, `6 C`, `10 Ne`, `18 Ar`, `32 Ge`, `✦ GPT`, `✦ DS`, `♡`) onto the composer model trigger.
  - **Live Spectral Color Sync**: Automatically shifts the status pill prefix (`✦ 10 Ne · 正在帮你敲代码...`), composer focus/working aura, header aurora bar, and hover borders to the active element's spectral palette (`Ne` neon magenta-violet, `C` sapphire cyan, `He` solar gold, `H` ice aqua, `Ar` royal lavender, `GPT` emerald, `Claude` warm blush).
  - **Starlight Periodic Table Picker & Settings Badges**: Etches a crisp 18-column Periodic Table SVG watermark (highlighting `H / He / C / Ne / Ar / Ge`) inside `[data-model-picker-content]` without touching T3 Code's native search, virtual scrolling, or shortcuts, plus adds element badges to `[data-model-slug]` rows in Settings — and includes the non-blocking MITNC-1.0 bashful Claude caption Easter egg!

| # | Scene & Action | Triggered T3 Code State |
|---|---|---|
| 1 | **Cozy Starlight Tea** (warm steaming teacup) | Default idle in active conversation |
| 2 | **Coding Fever** (both hands typing on glowing prism keyboard) | AI working / generating (`Working`, `Stop generation`) |
| 3 | **Holographic Console** (tapping midair diagnostic waveforms) | Terminal drawer open (idle or running tools) |
| 4 | **Presenting Result** (floating crystal tablet & proud grin) | Assistant actively streaming reply (`[data-streaming]`) |
| 5 | **Leaning In & Taking Notes** (stylus pen + crystal notebook) | User actively typing in composer or voice dictating |
| 6 | **Cheek-Cupping Expectant Wait** (`:3` smile waiting for you) | Composer focused empty or paused thinking (`>15s`) |
| 7 | **Architect Blueprint Review** (gold-rimmed glasses + blueprint) | Pending approval, plan confirmation, or user question drawer |
| 8 | **Concerned Debugger** (folded ears + amber warning crystal) | Error banner, validation alert, or provider disconnect |
| 9 | **Cheerful Starry Wave** (waving + hugging star plushie) | Fresh empty new thread, file drag-drop, or queued follow-up |

### Install for T3 Code

From inside the cloned repository:

```bash
# Install both Dark & Light 9-scene themes and activate Dark mode (default)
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

Want to pack your own custom 9-scene `1024×1536` folder into a `3×3` T3 Code atlas? Run:

```bash
python3 t3-code/build_atlas_theme.py dark /path/to/9-scenes --preview --install
```

---

## License & Credits

- **Code, theme configs, scripts, hooks, and skills**: Licensed under **[MIT + NO CLAUDE License (MITNC-1.0)](./LICENSE)** (`SPDX-License-Identifier: LicenseRef-MITNC-1.0`).
- **Character art attribution & derivative notice**: See [CREDITS.md](./CREDITS.md). Original character concept by **ZipZipPipe (胖次狐)**; expression reference slices compiled by `lmy414/ai-chan-sheets` (CC BY-NC-SA 4.0). All derivative art assets remain non-commercial under the original creators' terms.
