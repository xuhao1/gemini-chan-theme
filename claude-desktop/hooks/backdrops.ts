import type { CharacterId } from '../types'

// Still, pure-vector backdrops for Claude Desktop & Mobile: a room that follows light and dark mode,
// and the character in front of it, at the right edge and above the message box.
// The app refuses pictures here, so art/ holds the portraits redrawn as paths (scripts/claude-figures.py).

const CLAUDE_BACKDROP = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 900" preserveAspectRatio="xMaxYMax slice">
  <defs>
    <radialGradient id="cg-glow" cx="84%" cy="28%" r="58%">
      <stop offset="0%" stop-color="#f5b971" stop-opacity="0.26"/>
      <stop offset="55%" stop-color="#d97736" stop-opacity="0.08"/>
      <stop offset="100%" stop-color="#d97736" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="cg-shaft" x1="100%" y1="0%" x2="40%" y2="100%">
      <stop offset="0%" stop-color="#ffd59e" stop-opacity="0.16"/>
      <stop offset="60%" stop-color="#e3924c" stop-opacity="0.04"/>
      <stop offset="100%" stop-color="#e3924c" stop-opacity="0"/>
    </linearGradient>
  </defs>
  <style>
    .bg { fill: #f7f1e6; }
    .arch { stroke: #c49c74; stroke-opacity: 0.24; fill: none; }
    @media (prefers-color-scheme: dark) {
      .bg { fill: #181311; }
      .arch { stroke: #e3a86b; stroke-opacity: 0.16; }
    }
  </style>
  <rect class="bg" width="1600" height="900"/>
  <rect width="1600" height="900" fill="url(#cg-glow)"/>
  <polygon points="1080,0 1600,0 1600,660 880,900" fill="url(#cg-shaft)"/>
  <g class="arch" stroke-width="1.5">
    <path d="M 1140 900 L 1140 310 A 210 210 0 0 1 1560 310 L 1560 900"/>
    <path d="M 1185 900 L 1185 320 A 165 165 0 0 1 1515 320 L 1515 900"/>
    <line x1="1350" y1="100" x2="1350" y2="900"/>
    <line x1="1140" y1="440" x2="1560" y2="440"/>
  </g>
</svg>`

const GEMINI_BACKDROP = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 900" preserveAspectRatio="xMaxYMax slice">
  <defs>
    <radialGradient id="gg-nebula" cx="84%" cy="32%" r="60%">
      <stop offset="0%" stop-color="#a592ff" stop-opacity="0.28"/>
      <stop offset="50%" stop-color="#68b6ff" stop-opacity="0.10"/>
      <stop offset="100%" stop-color="#68b6ff" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="gg-pink" cx="72%" cy="76%" r="36%">
      <stop offset="0%" stop-color="#ff85d0" stop-opacity="0.18"/>
      <stop offset="100%" stop-color="#ff85d0" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <style>
    .bg { fill: #edf1fb; }
    .dome { stroke: #6a78cf; stroke-opacity: 0.22; fill: none; }
    @media (prefers-color-scheme: dark) {
      .bg { fill: #0f1221; }
      .dome { stroke: #9bb0ff; stroke-opacity: 0.17; }
    }
  </style>
  <rect class="bg" width="1600" height="900"/>
  <rect width="1600" height="900" fill="url(#gg-nebula)"/>
  <rect width="1600" height="900" fill="url(#gg-pink)"/>
  <g class="dome" stroke-width="1.5">
    <path d="M 1060 900 A 380 380 0 0 1 1600 190"/>
    <path d="M 1140 900 A 320 320 0 0 1 1600 280"/>
    <line x1="1260" y1="80" x2="1260" y2="900"/>
    <line x1="1450" y1="60" x2="1450" y2="900"/>
  </g>
</svg>`

const GPT_BACKDROP = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 900" preserveAspectRatio="xMaxYMax slice">
  <defs>
    <radialGradient id="dg-aurora" cx="82%" cy="26%" r="58%">
      <stop offset="0%" stop-color="#5ae8be" stop-opacity="0.26"/>
      <stop offset="52%" stop-color="#60c4ff" stop-opacity="0.10"/>
      <stop offset="100%" stop-color="#60c4ff" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="dg-ribbon" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#5ae8be" stop-opacity="0"/>
      <stop offset="45%" stop-color="#5ae8be" stop-opacity="0.34"/>
      <stop offset="78%" stop-color="#8be6ff" stop-opacity="0.24"/>
      <stop offset="100%" stop-color="#8be6ff" stop-opacity="0"/>
    </linearGradient>
  </defs>
  <style>
    .bg { fill: #edf6f4; }
    .marble { stroke: #529c8e; stroke-opacity: 0.22; fill: none; }
    @media (prefers-color-scheme: dark) {
      .figure { opacity: 0.8; }
      .bg { fill: #0d161c; }
      .marble { stroke: #9dece0; stroke-opacity: 0.16; }
    }
  </style>
  <rect class="bg" width="1600" height="900"/>
  <rect width="1600" height="900" fill="url(#dg-aurora)"/>
  <path class="aur" d="M 880 120 Q 1140 60 1320 140 T 1600 95 L 1600 185 Q 1340 230 1120 155 T 880 190 Z" fill="url(#dg-ribbon)"/>
  <g class="marble" stroke-width="1.5">
    <path d="M 1130 900 L 1130 280 Q 1350 130 1570 280 L 1570 900"/>
    <path d="M 1180 900 L 1180 300 Q 1350 180 1520 300 L 1520 900"/>
    <line x1="1130" y1="740" x2="1570" y2="740"/>
  </g>
</svg>`

const DEEPSEEK_BACKDROP = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 900" preserveAspectRatio="xMaxYMax slice">
  <defs>
    <radialGradient id="ds-deep" cx="84%" cy="30%" r="60%">
      <stop offset="0%" stop-color="#5bb6ff" stop-opacity="0.28"/>
      <stop offset="55%" stop-color="#3d7bff" stop-opacity="0.09"/>
      <stop offset="100%" stop-color="#3d7bff" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="ds-swell" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#5bb6ff" stop-opacity="0"/>
      <stop offset="60%" stop-color="#5bb6ff" stop-opacity="0.26"/>
      <stop offset="100%" stop-color="#7ce4ff" stop-opacity="0.12"/>
    </linearGradient>
  </defs>
  <style>
    .bg { fill: #edf4fd; }
    .arch { stroke: #4f86c6; stroke-opacity: 0.24; fill: none; }
    @media (prefers-color-scheme: dark) {
      .bg { fill: #0c1428; }
      .arch { stroke: #a5cdff; stroke-opacity: 0.16; }
    }
  </style>
  <rect class="bg" width="1600" height="900"/>
  <rect width="1600" height="900" fill="url(#ds-deep)"/>
  <g class="arch" stroke-width="1.5">
    <path d="M 1120 900 L 1120 300 Q 1345 90 1570 300 L 1570 900"/>
    <path d="M 1150 900 L 1150 312 Q 1345 130 1540 312 L 1540 900"/>
    <path d="M 1345 196 L 1345 560 M 1120 430 L 1570 430"/>
  </g>
  <path d="M 820 610 Q 960 570 1100 606 T 1380 602 T 1600 588 L 1600 690 Q 1460 720 1320 688 T 1040 694 T 820 700 Z" fill="url(#ds-swell)"/>
</svg>`

const SCENES: Record<CharacterId, { source: string; alt: string }> = {
  claude: {
    source: CLAUDE_BACKDROP,
    alt: 'Claude-ojousama sunlit and candlelit library astrolabe backdrop',
  },
  gemini: {
    source: GEMINI_BACKDROP,
    alt: 'Gemini-chan starlight observatory prismatic crystal backdrop',
  },
  gpt: {
    source: GPT_BACKDROP,
    alt: 'White-Dragon GPT-chan celestial marble pavilion aurora lotus backdrop',
  },
  deepseek: {
    source: DEEPSEEK_BACKDROP,
    alt: 'DeepSeek-chan marine observatory sonar and whale backdrop',
  },
}

export type Pose = 'idle' | 'typing'
export const figureFile = (id: CharacterId, pose: Pose) => `art/${id}-${pose}.svg`

// Bubbles cover the character in a narrow window, so she steps back there to keep loose text readable.
const STAGE = `<style>@media (max-width: 1100px) { .figure { opacity: 0.86; } }</style>
  <linearGradient id="floor" x1="0" y1="0" x2="0" y2="1"><stop offset="0.88" stop-color="#fff"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>
  <mask id="stand" maskContentUnits="objectBoundingBox"><rect width="1" height="1" fill="url(#floor)"/></mask>`

export function backdropFor(id: CharacterId, figure: string) {
  const { source, alt } = SCENES[id]
  const placed = figure.replace('<svg ', '<svg x="760" y="118" width="840" height="612" preserveAspectRatio="xMaxYMax meet" ')
  return { alt, source: source.replace(/<\/svg>$/, `${STAGE}<g class="figure" mask="url(#stand)">${placed}</g></svg>`) }
}
