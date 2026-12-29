import type { CharacterId } from '../types'
import { ICONS } from './atlas.generated.js'

// Pure-vector animated SVG backdrops for Claude Desktop & Mobile.
// Dual-mode via prefers-color-scheme, pinned bottom-right emblems keeping center prose & composer unobstructed,
// zero embedded images, zero external references, static ornament and a small atlas-derived companion.

const CLAUDE_BACKDROP = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice">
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
    <radialGradient id="cg-sun" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#ffdc9c" stop-opacity="0.95"/>
      <stop offset="55%" stop-color="#e5863d" stop-opacity="0.72"/>
      <stop offset="100%" stop-color="#c96324" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <style>
    .bg { fill: #f7f1e6; }
    .arch { stroke: #c49c74; stroke-opacity: 0.24; fill: none; }
    .ring { stroke: #cf7b3a; stroke-opacity: 0.34; fill: none; }
    .petal { fill: #df823e; fill-opacity: 0.28; }
    .ribbon { stroke: #8c5230; stroke-opacity: 0.22; fill: none; }
    .mote { fill: #d97736; }
    @media (prefers-color-scheme: dark) {
      .bg { fill: #181311; }
      .arch { stroke: #e3a86b; stroke-opacity: 0.16; }
      .ring { stroke: #f5b26b; stroke-opacity: 0.30; }
      .petal { fill: #f4a259; fill-opacity: 0.26; }
      .ribbon { stroke: #f0b878; stroke-opacity: 0.20; }
      .mote { fill: #ffd28a; }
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
  <svg x="1060" y="340" width="520" height="540" viewBox="0 0 520 540" preserveAspectRatio="xMaxYMax meet">
    <circle cx="290" cy="300" r="176" fill="url(#cg-sun)" opacity="0.28"/>
    <g class="astrolabe">
      <circle class="ring" cx="290" cy="300" r="168" stroke-width="1.4" stroke-dasharray="10 8"/>
      <circle class="ring" cx="290" cy="300" r="146" stroke-width="1"/>
      <g transform="translate(290,300)">
        <path class="petal" d="M0,-138 L10,-52 L0,-24 L-10,-52 Z"/>
        <path class="petal" d="M0,-138 L10,-52 L0,-24 L-10,-52 Z" transform="rotate(30)"/>
        <path class="petal" d="M0,-138 L10,-52 L0,-24 L-10,-52 Z" transform="rotate(60)"/>
        <path class="petal" d="M0,-138 L10,-52 L0,-24 L-10,-52 Z" transform="rotate(90)"/>
        <path class="petal" d="M0,-138 L10,-52 L0,-24 L-10,-52 Z" transform="rotate(120)"/>
        <path class="petal" d="M0,-138 L10,-52 L0,-24 L-10,-52 Z" transform="rotate(150)"/>
        <path class="petal" d="M0,-138 L10,-52 L0,-24 L-10,-52 Z" transform="rotate(180)"/>
        <path class="petal" d="M0,-138 L10,-52 L0,-24 L-10,-52 Z" transform="rotate(210)"/>
        <path class="petal" d="M0,-138 L10,-52 L0,-24 L-10,-52 Z" transform="rotate(240)"/>
        <path class="petal" d="M0,-138 L10,-52 L0,-24 L-10,-52 Z" transform="rotate(270)"/>
        <path class="petal" d="M0,-138 L10,-52 L0,-24 L-10,-52 Z" transform="rotate(300)"/>
        <path class="petal" d="M0,-138 L10,-52 L0,-24 L-10,-52 Z" transform="rotate(330)"/>
      </g>
    </g>
    <g class="astrolabe-inner">
      <circle class="ring" cx="290" cy="300" r="96" stroke-width="1.3"/>
      <ellipse class="ring" cx="290" cy="300" rx="136" ry="54" stroke-width="1.1" transform="rotate(-24 290 300)"/>
      <ellipse class="ring" cx="290" cy="300" rx="136" ry="54" stroke-width="1.1" transform="rotate(36 290 300)"/>
      <circle class="petal" cx="290" cy="300" r="22" opacity="0.9"/>
    </g>
    <path class="ribbon" d="M 120 470 Q 245 415 340 448 T 500 410" stroke-width="2"/>
    <path class="ribbon" d="M 155 495 Q 275 442 365 476 T 510 446" stroke-width="1.2"/>
    <circle class="mote m1" cx="150" cy="180" r="2.6"/>
    <circle class="mote m2" cx="420" cy="130" r="3.1"/>
    <circle class="mote m3" cx="210" cy="420" r="2.2"/>
    <circle class="mote m1" cx="460" cy="360" r="2.5"/>
    <circle class="mote m2" cx="350" cy="95" r="2"/>
  </svg>
</svg>`

const GEMINI_BACKDROP = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice">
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
    <linearGradient id="gg-star" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#7ce4ff"/>
      <stop offset="50%" stop-color="#b498ff"/>
      <stop offset="100%" stop-color="#ff8ed8"/>
    </linearGradient>
  </defs>
  <style>
    .bg { fill: #edf1fb; }
    .dome { stroke: #6a78cf; stroke-opacity: 0.22; fill: none; }
    .orbit { stroke: #7b6de8; stroke-opacity: 0.30; fill: none; }
    .star { fill: url(#gg-star); fill-opacity: 0.42; }
    .dust { fill: #6f66e8; }
    @media (prefers-color-scheme: dark) {
      .bg { fill: #0f1221; }
      .dome { stroke: #9bb0ff; stroke-opacity: 0.17; }
      .orbit { stroke: #b29dff; stroke-opacity: 0.28; }
      .star { fill-opacity: 0.56; }
      .dust { fill: #d0dcff; }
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
  <svg x="1060" y="340" width="520" height="540" viewBox="0 0 520 540" preserveAspectRatio="xMaxYMax meet">
    <g class="ring-rot">
      <circle class="orbit" cx="295" cy="305" r="164" stroke-width="1.4" stroke-dasharray="8 10"/>
      <ellipse class="orbit" cx="295" cy="305" rx="184" ry="64" stroke-width="1.2" transform="rotate(-28 295 305)"/>
      <ellipse class="orbit" cx="295" cy="305" rx="184" ry="64" stroke-width="1.2" transform="rotate(32 295 305)"/>
    </g>
    <g class="tw1">
      <path class="star" d="M295,180 L314,286 L420,305 L314,324 L295,430 L276,324 L170,305 L276,286 Z"/>
    </g>
    <g class="tw2">
      <path class="star" d="M170,152 L177,183 L208,190 L177,197 L170,228 L163,197 L132,190 L163,183 Z"/>
    </g>
    <g class="tw3">
      <path class="star" d="M418,138 L424,164 L450,170 L424,176 L418,202 L412,176 L386,170 L412,164 Z"/>
    </g>
    <path class="orbit" d="M 228 214 L 246 156 L 284 198 M 362 214 L 344 156 L 306 198" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
    <circle class="dust" cx="140" cy="340" r="2.2" opacity="0.5"/>
    <circle class="dust" cx="462" cy="390" r="2.8" opacity="0.55"/>
    <circle class="dust" cx="215" cy="450" r="2.4" opacity="0.45"/>
    <circle class="dust" cx="378" cy="446" r="2.1" opacity="0.5"/>
  </svg>
</svg>`

const GPT_BACKDROP = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice">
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
    .lotus { stroke: #189e7c; stroke-opacity: 0.34; fill: #4ce0b8; fill-opacity: 0.14; }
    .horn { stroke: #2b8c7c; stroke-opacity: 0.32; fill: none; }
    .mist { fill: #2db894; }
    @media (prefers-color-scheme: dark) {
      .bg { fill: #0d161c; }
      .marble { stroke: #9dece0; stroke-opacity: 0.16; }
      .lotus { stroke: #6cf2cc; stroke-opacity: 0.32; fill: #5ae8be; fill-opacity: 0.14; }
      .horn { stroke: #d8f8f2; stroke-opacity: 0.34; }
      .mist { fill: #9cf5de; }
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
  <svg x="1060" y="340" width="520" height="540" viewBox="0 0 520 540" preserveAspectRatio="xMaxYMax meet">
    <g class="matrix">
      <circle class="marble" cx="292" cy="302" r="160" stroke-width="1.3" stroke-dasharray="9 9"/>
      <g transform="translate(292,302)">
        <ellipse class="lotus" cx="0" cy="-68" rx="28" ry="64" stroke-width="1.4"/>
        <ellipse class="lotus" cx="0" cy="-68" rx="28" ry="64" stroke-width="1.4" transform="rotate(60)"/>
        <ellipse class="lotus" cx="0" cy="-68" rx="28" ry="64" stroke-width="1.4" transform="rotate(120)"/>
        <ellipse class="lotus" cx="0" cy="-68" rx="28" ry="64" stroke-width="1.4" transform="rotate(180)"/>
        <ellipse class="lotus" cx="0" cy="-68" rx="28" ry="64" stroke-width="1.4" transform="rotate(240)"/>
        <ellipse class="lotus" cx="0" cy="-68" rx="28" ry="64" stroke-width="1.4" transform="rotate(300)"/>
        <circle class="lotus" cx="0" cy="0" r="24" stroke-width="1.6"/>
      </g>
    </g>
    <path class="horn" d="M 232 162 C 206 130 202 96 222 72 C 216 102 226 128 248 150 M 352 162 C 378 130 382 96 362 72 C 368 102 358 128 336 150" stroke-width="2.2" stroke-linecap="round"/>
    <circle class="mist" cx="152" cy="210" r="2.6" opacity="0.5"/>
    <circle class="mist" cx="445" cy="186" r="3" opacity="0.55"/>
    <circle class="mist" cx="195" cy="430" r="2.4" opacity="0.45"/>
    <circle class="mist" cx="430" cy="410" r="2.6" opacity="0.5"/>
  </svg>
</svg>`

const DEEPSEEK_BACKDROP = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice">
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
    .sonar { stroke: #1f78d8; stroke-opacity: 0.34; fill: none; }
    .whale { fill: #2f74d0; fill-opacity: 0.2; stroke: #1f78d8; stroke-opacity: 0.36; }
    .foam { fill: #3d8fe6; }
    @media (prefers-color-scheme: dark) {
      .bg { fill: #0c1428; }
      .arch { stroke: #a5cdff; stroke-opacity: 0.16; }
      .sonar { stroke: #7cc4ff; stroke-opacity: 0.32; }
      .whale { fill: #5bb6ff; fill-opacity: 0.18; stroke: #9bd6ff; stroke-opacity: 0.36; }
      .foam { fill: #a5e0ff; }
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
  <svg x="1060" y="340" width="520" height="540" viewBox="0 0 520 540" preserveAspectRatio="xMaxYMax meet">
    <g class="sonar" stroke-width="1.3">
      <circle cx="292" cy="302" r="160" stroke-dasharray="4 10"/>
      <circle cx="292" cy="302" r="112"/>
      <circle cx="292" cy="302" r="64" stroke-dasharray="10 6"/>
      <path d="M 292 122 L 292 482 M 112 302 L 472 302"/>
    </g>
    <path class="whale" stroke-width="1.6" stroke-linejoin="round" d="M 150 214 C 176 150 262 134 322 170 C 352 188 370 206 398 200 C 392 176 404 156 428 148 C 424 170 432 182 452 188 C 436 206 418 214 402 216 C 384 258 330 280 268 270 C 206 262 156 250 150 214 Z"/>
    <circle class="foam" cx="152" cy="176" r="2.8" opacity="0.5"/>
    <circle class="foam" cx="446" cy="250" r="3" opacity="0.55"/>
    <circle class="foam" cx="188" cy="428" r="2.4" opacity="0.45"/>
    <circle class="foam" cx="424" cy="414" r="2.6" opacity="0.5"/>
  </svg>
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


export function backdropFor(id: CharacterId, working: boolean) {
  const scene = SCENES[id]
  const icon = ICONS[id][working ? 'working' : 'idle']
  const badge = '<g transform="translate(1260 620) scale(1.65)">' + icon + '</g>'
  return { ...scene, source: scene.source.replace(/<\/svg>$/, badge + '</svg>') }
}
