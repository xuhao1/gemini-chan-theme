// Offline build only. Installed hooks never load Node or decode a full atlas.
import { readFileSync, writeFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import sharp from 'sharp'
import { cast, cell, clipName, clips, keyframes, layout, portrait, timeline } from './atlas.mjs'

process.chdir(fileURLToPath(new URL('..', import.meta.url)))
const source = (id) => 'assets/atlas/' + id + '.webp'
const rect = (left, top, width, height) => ({ left, top, width, height })
const [pw, ph] = layout.portrait
const [cw, ch] = layout.pet.cell
const modes = ['dark', 'light']

function pet(id, row, frame = 0) {
  return sharp(source(id)).extract(rect(frame * cw, ch * layout.pet.rows.indexOf(row), cw, ch))
}

async function companions() {
  for (const [i, frame] of [0, 2, 4, 6].entries()) {
    await pet('gemini', 'right', frame)
      .webp({ quality: 92 })
      .toFile('assets/sprites/walk_' + (i + 1) + '.webp')
  }
  for (const row of ['idle', 'typing']) {
    await pet('gemini', row)
      .webp({ quality: 92 })
      .toFile('assets/sprites/' + row + '.webp')
  }
  const idle = readFileSync('assets/sprites/idle.webp').toString('base64')
  for (const mode of modes) {
    const path = 'assets/cols/col-idle-' + mode + '.svg'
    writeFileSync(
      path,
      readFileSync(path, 'utf8').replace(
        /data:image\/webp;base64,[^"]+/,
        'data:image/webp;base64,' + idle,
      ),
    )
  }
}

// Every conversation state, in rising priority, with the scene it shows.
const states = {
  idle: 'idle',
  welcome: 'welcome',
  terminal: 'tools',
  notes: 'notes',
  wait: 'wait',
  queue: 'welcome',
  typing: 'typing',
  running: 'tools',
  present: 'present',
  plan: 'plan',
  error: 'error',
}

// A character may draw fewer scenes and reuse her own for the rest.
const sceneOf = (id, state) => cast[id].reuse?.[states[state]] ?? states[state]

function expression(key) {
  const [x, y, w, h] = layout.expressions.strip
  const { columns, order } = layout.expressions
  const n = order.indexOf(key)
  return [x + (n % columns) * w, y + Math.floor(n / columns) * h, w, h]
}

// CSS variables for one character in one state: portrait, left hand or action (p), right hand (r), face (b), caption.
function stateVars(id, state, mode) {
  const scene = sceneOf(id, state)
  const [bx, by] = portrait(id, scene)
  const patch = (p, [x, y], [w, h]) => `--${p}-x:${x};--${p}-y:${y};--${p}-w:${w};--${p}-h:${h};`
  const set = layout.clips[id][scene] ?? {}
  const origin = (p, [x, y]) => `--${p}-ax:${x};--${p}-ay:${y};`
  // The window over a strip, the strip's place in the atlas, and how many frames it has each way.
  const show = (p, part) => {
    const { strip, frames, columns, [mode]: at } = set[part]
    return (
      patch(p, at, strip.slice(2)) +
      origin(p, strip) +
      `--${p}-cols:${columns};--${p}-rows:${Math.ceil(frames / columns)};` +
      `--${p}-anim:${clipName({ id, scene, part })} ${timeline(set[part]).total}ms step-end infinite;`
    )
  }
  let vars = `--base-ax:${bx};--base-ay:${by};`
  const main = set.action ? 'action' : 'left'
  // The portrait fades out over its left 62 units, and a window that reaches in there fades with it.
  const fade = 62 - set[main][mode][0]
  vars +=
    show('p', main) +
    `--p-mask:${fade > 0 ? `linear-gradient(90deg,#0000,#000 calc(${fade}*var(--k)))` : 'none'};`
  if (set.right) {
    // Where the two hand patches meet, the right one is cropped so it cannot cover the left hand.
    const [cropTop, cropLeft] = set.right.inset?.[mode] ?? [0, 0]
    vars += `--r-display:block;--r-t:${cropTop};--r-l:${cropLeft};` + show('r', 'right')
  } else {
    vars += '--r-display:none;'
  }
  const face = cast[id].expressions[scene]
  if (set.face) {
    const { poses, play, strip, [mode]: at } = set.face
    const length = play.reduce((sum, [, ms]) => sum + ms, 0)
    vars += `--b-vis:visible;--c-display:block;${patch('b', at, strip.slice(2))}`
    for (const [n, p] of ['b', 'c', 'd'].entries()) {
      vars += origin(p, cell(set.face, poses[n]))
      vars += `--${p}-anim:${clipName({ id, scene, part: 'face' })}-${n + 1} ${length}ms linear infinite;`
    }
  } else if (face) {
    const [ax, ay, w, h] = expression(`${id}.${scene}`)
    vars += `--b-vis:visible;--c-display:none;${patch('b', face[mode], [w, h])}${origin('b', [ax, ay])}`
    // One blink per loop of the action, in the rest at its end, so the two never overlap.
    vars += `--b-anim:hajimi-${face.motion} ${timeline(set.action).total}ms step-end infinite;`
  } else {
    vars += '--b-vis:hidden;--c-display:none;--b-anim:none;'
  }
  return vars + `--pill-msg:"${cast[id].lines[state]}";`
}

// Chat portraits share one row of the atlas. The atlas has no alpha channel, because browsers then
// keep it as YUV and need less than half the memory. The outlines are four tiny masks inside the CSS.
const outline = (id) =>
  `url(data:image/avif;base64,${readFileSync(`assets/atlas/bust-${id}.avif`).toString('base64')})`
const bust = (id) => layout.busts.strip[0] + layout.characters.indexOf(id) * layout.busts.strip[2]

function lookVars(id, mode) {
  const { name, mark, badge, note, think, look } = cast[id]
  const c = look[mode]
  return (
    `--el-badge:"${badge}";--el-prefix:"${badge} · ";--el-accent:${c.accent};--el-border:${c.border};` +
    `--el-glow:${c.glow};--el-bg:${c.tint};--el-tile-bg:${c.tile};--bub-bg:${c.bubble};` +
    `--av-x:${bust(id)};--av-mask:${outline(id)};--spk-note:"${mark} ${name} · ${note}";--spk-think:"${mark} ${name} · ${think}";`
  )
}

const sheetVars = `--atlas-w:${layout.width};--atlas-h:${layout.height};--av-y:${layout.busts.strip[1]};`

// T3 shows its state only through the DOM, so each state needs a selector.
const busy = 'button[aria-label="Stop generation"], button[aria-label*="停止"]'
const composer = '[data-chat-composer-form="true"]'
const t3 = {
  idle: '',
  welcome: ':where(:not(:has([data-timeline-row-id])))',
  terminal: ':where(:has([data-thread-terminal-drawer]))',
  notes: `:where(:has(${composer}:focus-within, [data-chat-composer-dictation-pill]))`,
  wait: `:where(:has(${composer}:focus-within .composer-tiptap .is-editor-empty, ${composer}:focus-within .composer-tiptap[data-idle-caret]))`,
  queue: ':where(:has([data-chat-workspace-drop-overlay], [data-thread-queue]))',
  typing: `:where(:has([data-timeline-row-kind="working"], button[aria-label="Stopping"], ${busy}))`,
  running: `:where(:has(button[aria-label="Stopping"], ${busy})):where(:has([data-thread-terminal-drawer]))`,
  present: `:where(:has(${busy})):where(:not(:has([data-timeline-row-kind="working"], [data-thread-terminal-drawer]))):where(:has([data-message-role="assistant"]:last-child .chat-markdown[data-streaming]))`,
  plan: ':where(:has([data-chat-composer-top-drawer="true"], [data-pending-user-input-options], [data-v2-item-type="approval_request"] button:enabled, form[data-v2-item-type="secret_request"] input:enabled))',
  error: `:where(:has([data-composer-banner-surface][data-variant="destructive"], [data-chat-composer-validation], [data-chat-provider-unavailable="true"], ${composer} [role="alert"]))`,
}

// The first character is the default, everyone else is chosen by the model picker's label.
const t3Model = (id) =>
  id === layout.characters[0]
    ? ''
    : `:where(:has(${cast[id].models.map((m) => `[data-chat-provider-model-picker="true"][aria-label*="${m}" i]`).join(', ')}))`

function theme(mode) {
  const path = 't3-code/hajimi-gemini-' + mode + '.json'
  const data = JSON.parse(readFileSync(path))
  const rules = [
    ...clips.map(keyframes),
    `[data-chat-column]{${sheetVars}--av-x:${bust(layout.characters[0])};--av-mask:${outline(layout.characters[0])};}`,
    ...layout.characters.slice(1).map((id) => `[data-chat-column]${t3Model(id)}{${lookVars(id, mode)}}`),
    ...Object.keys(states).flatMap((state) =>
      layout.characters.map(
        (id) => `[data-chat-column]${t3Model(id)}${t3[state]}{${stateVars(id, state, mode)}}`,
      ),
    ),
  ]
  const blocks = data.css.split(/(?<=\/\* atlas:start \*\/\n)[^]*(?=\n\/\* atlas:end \*\/)/)
  if (blocks.length !== 2) throw Error('Missing atlas block in ' + path)
  data.css = blocks.join(rules.join('\n'))
  if (data.css.length > 100_000) throw Error('T3 limits theme CSS to 100000 characters')
  writeFileSync(path, JSON.stringify(data, null, 2) + '\n')
}

// DeepSeek Harness runs plugin code, so its state arrives as two body attributes.
function harness() {
  const rules = clips.map(keyframes)
  rules.push(`body{${sheetVars}}`)
  for (const mode of modes) {
    const body = mode === 'dark' ? 'body[data-ds-dark-theme]' : 'body:not([data-ds-dark-theme])'
    rules.push(`${body}{--hajimi-atlas:url(${mode}.webp)}`)
    for (const id of layout.characters) {
      const who = `${body}[data-hajimi="${id}"]`
      rules.push(`${who}{${lookVars(id, mode)}}`)
      for (const state of Object.keys(states)) {
        rules.push(`${who}[data-hajimi-state="${state}"]{${stateVars(id, state, mode)}}`)
      }
    }
  }
  writeFileSync(
    'deepseek-harness/cast.generated.css',
    '/* Generated by scripts/export-atlas.mjs from assets/atlas/cast.json. */\n' +
      rules.join('\n') +
      '\n',
  )
}

// Antigravity shows ready-made pictures, so each scene becomes a short film: [ms, frame per part].
const films = {
  typing() {
    // Three 80 ms ticks per keystroke: finger up, key down, release. She blinks halfway through.
    const hand = (score) =>
      [...score].flatMap((note) => (note === '.' ? [0, 0, 0] : [note * 2 - 1, note * 2, 0]))
    const left = hand('13.241.32.')
    const right = hand('.241.3124.')
    return left.map((frame, i) => [
      80,
      { left: frame, right: right[i], face: Math.min(11, Math.max(0, i - 14)) },
    ])
  },
  tools: () => [[1400, 0], ...[1, 2, 3, 4, 5, 6, 7].map((i) => [130, i])].map(film),
  idle: () => [
    ...[[2600, 0], ...[1, 2, 3, 4, 5, 6, 7].map((i) => [170, i]), [1500, 0]].map(film),
    [140, { action: 0, blink: 0 }],
  ],
}
const film = ([ms, action]) => [ms, { action }]

async function wallpaper(mode, state, scene, still) {
  const shots = still ? [[0, {}]] : films[scene]()
  const width = scene === 'typing' ? 2240 : 3200
  const height = (width * 5) / 8
  const raw = { width, height, channels: 3 }
  const color = mode === 'dark' ? '#0E1020' : '#F1F5FC'
  const portraitWidth = Math.floor(width * 0.36)
  const portraitHeight = portraitWidth * 1.5
  const fade =
    Buffer.from(`<svg width="${portraitWidth}" height="${portraitHeight}" xmlns="http://www.w3.org/2000/svg">
    <defs><linearGradient id="x"><stop stop-color="${color}"/><stop offset="0.18" stop-color="${color}" stop-opacity="0"/></linearGradient>
    <linearGradient id="y" x2="0" y2="1"><stop stop-color="${color}"/><stop offset="0.14" stop-color="${color}" stop-opacity="0"/></linearGradient></defs>
    <rect width="100%" height="100%" fill="url(#x)"/><rect width="100%" height="100%" fill="url(#y)"/></svg>`)
  const base = await sharp(source(mode))
    .extract(rect(...portrait('gemini', scene), pw, ph))
    .removeAlpha()
    .raw()
    .toBuffer()
  const images = []
  for (const [, show] of shots) {
    const layers = []
    for (const [part, i] of Object.entries(show)) {
      const clip = layout.clips.gemini[scene][part]
      const [left, top] = (clip ?? cast.gemini.expressions[scene])[mode]
      const from = clip ? cell(clip, i) : expression('gemini.' + scene)
      layers.push({ left, top, input: await sharp(source(mode)).extract(rect(...from)).png().toBuffer() })
    }
    const picture = await sharp(base, { raw: { width: pw, height: ph, channels: 3 } })
      .composite(layers)
      .png()
      .toBuffer()
    const input = await sharp(picture)
      .resize(portraitWidth, portraitHeight)
      .composite([{ input: fade }])
      .png()
      .toBuffer()
    const frame = await sharp({ create: { ...raw, background: color } })
      .composite([{ input, gravity: 'southeast' }])
      .removeAlpha()
      .raw()
      .toBuffer()
    images.push(frame)
  }
  await sharp(Buffer.concat(images), { raw: { ...raw, height: height * shots.length, pageHeight: height } })
    .webp({
      quality: 88,
      loop: 0,
      delay: shots.map(([ms]) => ms),
      effort: 4,
    })
    .toFile('assets/states/chat-' + state + '-' + mode + '.webp')
}

async function portraits(mode) {
  theme(mode)
  await Promise.all([
    wallpaper(mode, 'typing', 'typing'),
    wallpaper(mode, 'focused', 'tools'),
    wallpaper(mode, 'focused-static', 'tools', true),
    wallpaper(mode, 'idle', 'idle'),
    wallpaper(mode, 'idle-static', 'idle', true),
  ])
}

if (!process.argv.includes('--portraits') && !process.argv.includes('--styles')) await companions()
if (!process.argv.includes('--companions')) {
  harness()
  if (process.argv.includes('--styles')) modes.forEach(theme)
  else await Promise.all(modes.map(portraits))
}
