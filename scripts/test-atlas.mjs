import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { mkdtempSync, readFileSync, rmSync, statSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'
import sharp from 'sharp'
import { cast, cell, clipName, clips, keyframes, layout, portrait, timeline } from './atlas.mjs'

process.chdir(fileURLToPath(new URL('..', import.meta.url)))
const json = (path) => JSON.parse(readFileSync(path, 'utf8'))
const [pw, ph] = layout.portrait

// Bytes of one rectangle of the decoded sheet, three channels.
function read(atlas, [left, top, w, h]) {
  const rows = []
  for (let y = top; y < top + h; y++) {
    const from = (y * layout.width + left) * 3
    rows.push(atlas.subarray(from, from + w * 3))
  }
  return Buffer.concat(rows)
}

// Share of the pixels in a patch that differ visibly.
function share(one, two, w, keep = () => true) {
  let count = 0
  let size = 0
  for (let i = 0; i < one.length; i += 3) {
    const n = i / 3
    if (!keep(n % w, Math.floor(n / w))) continue
    size++
    const d =
      Math.abs(one[i] - two[i]) + Math.abs(one[i + 1] - two[i + 1]) + Math.abs(one[i + 2] - two[i + 2])
    if (d > 90) count++
  }
  return count / size
}

const clipFrames = (atlas, clip) => Array.from({ length: clip.frames }, (_, i) => read(atlas, cell(clip, i)))
function portraitUnder(atlas, { id, scene, clip }, mode) {
  const [sx, sy] = portrait(id, scene)
  return read(atlas, [sx + clip[mode][0], sy + clip[mode][1], clip.strip[2], clip.strip[3]])
}

// A clip has to move, run in small steps, and leave the portrait around it alone.
function checkClip(atlas, mode, { id, scene, part, clip }) {
  const label = `${mode} ${id} ${scene} ${part}`
  const [, , w, h] = clip.strip
  const [left, top] = clip[mode]
  const still = portraitUnder(atlas, { id, scene, clip }, mode)
  const frames = clipFrames(atlas, clip)
  // Portrait edges are cropped by the window. Patch edges inside the portrait must match it.
  const rim = (x, y) =>
    (x < 3 && left > 0) ||
    (x >= w - 3 && left + w < pw) ||
    (y < 3 && top > 0) ||
    (y >= h - 3 && top + h < ph)
  // The face shows three of its frames on top of the portrait, everything else plays its whole strip.
  const shown = clip.poses ? [still, ...clip.poses.map((i) => frames[i])] : frames
  const order = (clip.play ?? timeline(clip).steps).map(([i]) => i)
  const steps = order.map((i, n) => share(shown[i], shown[order[(n + 1) % order.length]], w))
  for (const [i, frame] of frames.entries()) {
    assert(share(frame, still, w, rim) < 0.002, `${label} ${i}: visible seam against the portrait`)
    assert(share(frame, still, w) < 0.6, `${label} ${i}: covers the portrait instead of moving a part`)
  }
  // Swapping unrelated poses changes most of a hand patch. Spinning objects change more than hands do.
  const limit = { action: 0.42, face: 0.3 }[part] ?? 0.24
  for (const [n, step] of steps.entries())
    assert(step < limit, `${label}: frame ${order[n]} jumps (${step.toFixed(3)})`)
  assert(Math.max(...steps) > 0.006, label + ': nothing moves')
  // Typing has to press keys: each finger is drawn lifted and then pressed down.
  if (clip.score) {
    assert.equal(clip.frames % 2, 1, label + ': a resting hand and two frames per finger')
    const fingers = (clip.frames - 1) / 2
    for (let f = 1; f <= fingers; f++) {
      assert(clip.score.includes(f), `${label}: finger ${f} never plays`)
      const press = share(frames[f * 2 - 1], frames[f * 2], w)
      assert(press > 0.015, `${label}: finger ${f} does not press its key (${press.toFixed(3)})`)
    }
  }
}

// Patches are opaque. The right hand lies on top, so its patch must not hide any motion of the left one.
function checkHands(atlas, mode, id) {
  const { left, right } = layout.clips[id].typing
  const [x, y] = left[mode]
  const [cropTop, cropLeft] = right.inset?.[mode] ?? [0, 0]
  const [x0, y0] = [right[mode][0] + cropLeft - x, right[mode][1] + cropTop - y]
  const still = portraitUnder(atlas, { id, scene: 'typing', clip: left }, mode)
  const hidden = (px, py) => px >= x0 && px < x0 + right.strip[2] && py >= y0 && py < y0 + right.strip[3]
  if (x0 >= left.strip[2] || y0 >= left.strip[3]) return
  for (const frame of clipFrames(atlas, left))
    assert(!(share(frame, still, left.strip[2], hidden) > 0.02), `${mode} ${id}: right patch hides the left hand`)
}

// Every scene has motion of its own. Only the hands of a typist share a rhythm.
for (const id of layout.characters) {
  for (const scene of cast[id].scenes) {
    const parts = Object.keys(layout.clips[id][scene] ?? {})
    assert.deepEqual(parts, scene === 'typing' ? ['left', 'right', 'face'] : ['action'], `${id} ${scene}`)
  }
  const { left, right } = layout.clips[id].typing
  assert.equal(!!left.score, !!right.score)
  if (left.score) {
    assert.equal(timeline(left).total, timeline(right).total, id + ': hands must stay in step')
    assert.notEqual(left.score, right.score)
  } else {
    assert(left.swing && right.swing, id + ': hands sweep both ways')
  }
}

const dir = mkdtempSync(join(tmpdir(), 'hajimi-test-'))
try {
  execFileSync('sh', ['t3-code/install.sh', '--dir', dir, '--no-activate'])
  execFileSync('bash', ['codex-desktop/install.sh', '--pets-only'], {
    env: { ...process.env, CODEX_HOME: dir },
  })
  for (const id of layout.characters) {
    const pet = dir + '/pets/' + layout.pet.slugs[id]
    const data = readFileSync(pet + '/' + json(pet + '/pet.json').spritesheetPath)
    assert(data.equals(readFileSync('assets/atlas/' + id + '.webp')))
    const meta = await sharp(data).metadata()
    assert(meta.hasAlpha)
    assert.equal(meta.width, layout.pet.cell[0] * 8)
    assert.equal(meta.height, layout.pet.cell[1] * layout.pet.rows.length)
  }
  for (const mode of ['dark', 'light']) {
    const prefix = dir + '/hajimi-gemini-' + mode
    const { css } = json(prefix + '.json')
    const path = prefix + '.webp'
    assert(statSync(path).size < 16 * 1024 ** 2)
    assert(readFileSync(path).equals(readFileSync('assets/atlas/' + mode + '.webp')))
    const meta = await sharp(path).metadata()
    assert.deepEqual([meta.width, meta.height], [layout.width, layout.height])
    // Without alpha the browser keeps the sheet as YUV. With alpha it takes more than twice the memory.
    assert(!meta.hasAlpha, 'the atlas must stay opaque')
    assert.doesNotMatch(css, /hajimi-vfx|hajimi-breathe|aura-pulse|--atlas-w:8064/)
    assert.match(css, /prefers-reduced-motion/)
    // Any other animated property wakes the app's main thread at the full refresh rate. That made T3 lag.
    for (const [, name, body] of css.matchAll(/@keyframes ([\w-]+)\s*\{((?:[^{}]*\{[^{}]*\})*)/g))
      for (const [, property] of body.matchAll(/[{;]\s*([\w-]+)\s*:/g))
        assert(['transform', 'opacity'].includes(property), `${name} animates ${property}`)
    // Resolved requests in the timeline must not override a running turn.
    assert.doesNotMatch(css, /\[data-approval-detail\]/)
    for (const selector of [
      'form[data-v2-item-type="secret_request"] input:enabled',
      '[data-v2-item-type="approval_request"] button:enabled',
    ]) {
      assert.equal(css.split(selector).length - 1, layout.characters.length)
    }
    const seen = new Set()
    for (const [, x, y] of css.matchAll(/--base-ax:(\d+);--base-ay:(\d+);/g)) {
      assert(+x + pw <= meta.width && +y + ph <= meta.height)
      seen.add(x + ',' + y)
    }
    const drawn = layout.characters.flatMap((id) =>
      cast[id].scenes.map((scene) => portrait(id, scene).join()),
    )
    assert.deepEqual([...seen].sort(), drawn.sort())
    assert(css.length <= 100_000)
    for (const entry of clips) {
      const { id, scene, part, clip } = entry
      const { strip, frames, columns, [mode]: at } = clip
      const [ax, ay, w, h] = strip
      const label = `${mode} ${id} ${scene} ${part}`
      // The CSS scale moves in 1/32px steps, so this grid keeps every frame on whole pixels.
      for (const v of [...strip, ...at]) assert.equal(v % 32, 0, `${label}: ${v} is off the grid`)
      assert(ax + w * columns <= meta.width && ay + h * Math.ceil(frames / columns) <= meta.height)
      assert(at[0] + w <= pw && at[1] + h <= ph)
      const p = { left: 'p', action: 'p', right: 'r', face: 'b' }[part]
      const values = [...at, w, h]
      const vars = ['x', 'y', 'w', 'h'].map((k, i) => `--${p}-${k}:${values[i]};`).join('')
      if (part === 'face') {
        assert(css.includes(vars), label + ': stale CSS, run the build')
        assert.equal(clip.poses.length, 3, label + ': there are three layers for expressions')
        assert.deepEqual([...new Set(clip.play.map(([i]) => i))].sort(), [0, 1, 2, 3], label)
      } else {
        const { steps, total } = timeline(clip)
        assert.equal(new Set(steps.map(([i]) => i)).size, frames, label + ': some frames never show')
        const strip = `--${p}-ax:${ax};--${p}-ay:${ay};--${p}-cols:${columns};--${p}-rows:${Math.ceil(frames / columns)};`
        const anim = `--${p}-anim:${clipName(entry)} ${total}ms step-end infinite;`
        assert(css.includes(vars + strip + anim), label + ': stale CSS, run the build')
      }
      assert(css.includes(keyframes(entry)), label + ': stale keyframes, run the build')
    }
    for (const id of layout.characters) {
      const [bx, by, bw, bh] = layout.busts.strip
      const left = bx + layout.characters.indexOf(id) * bw
      assert(css.includes(`--av-x:${left};`), id + ' has no chat portrait')
      const file = readFileSync(`assets/atlas/bust-${id}.avif`)
      assert(css.includes(`--av-mask:url(data:image/avif;base64,${file.toString('base64')});`), id)
      const { data, info } = await sharp(file).ensureAlpha().raw().toBuffer({ resolveWithObject: true })
      const n = info.width
      const alpha = (x, y) => data[(y * n + x) * 4 + 3]
      assert.equal(bw, bh)
      assert.equal(n, info.height)
      assert(alpha(n / 2, n / 2) > 245, id + ' portrait must be opaque in the middle')
      // Nothing may touch the cell's border, or the figure would look cut off.
      for (let i = 0; i < n; i++) {
        for (const a of [alpha(i, 0), alpha(i, n - 1), alpha(0, i), alpha(n - 1, i)])
          assert(a < 16, id + ' portrait is cut')
      }
      // A blink belongs in the rest at the end of the action, otherwise its patch would hide the motion.
      for (const [scene, { motion }] of Object.entries(cast[id].expressions)) {
        const { steps, total } = timeline(layout.clips[id][scene].action)
        const closed = { blink: 0.034, wink: 0.085, pout: 0.108 }[motion]
        assert(steps.at(-1)[1] / total > closed, `${id} ${scene}: no rest for the ${motion}`)
        assert(css.includes(`--b-anim:hajimi-${motion} ${total}ms step-end infinite;`), `${id} ${scene}`)
      }
    }
    const atlas = await sharp(path).raw().toBuffer()
    for (const entry of clips) checkClip(atlas, mode, entry)
    for (const id of layout.characters) checkHands(atlas, mode, id)
    assert.match(css, /container: hajimi-chat \/ size/)
    assert.match(css, /@container hajimi-chat \(max-width: \d+px\)/)
    // The four outlines are the only pictures inside the CSS.
    assert.equal(css.split('base64').length - 1, layout.characters.length)
    const state = (name) => sharp('assets/states/chat-' + name + '-' + mode + '.webp').metadata()
    const { delay } = await state('typing')
    // WebP joins identical frames, so only the whole loop has a fixed length.
    assert.equal(
      delay.reduce((sum, ms) => sum + ms, 0),
      2400,
    )
    assert(delay.length > 24 && Math.min(...delay) === 80)
    for (const name of ['idle', 'focused']) {
      assert.equal((await state(name)).pages, { idle: 10, focused: 8 }[name])
      assert.equal((await state(name + '-static')).pages ?? 1, 1)
    }
    assert(
      readFileSync('assets/cols/col-idle-' + mode + '.svg', 'utf8').includes(
        readFileSync('assets/sprites/idle.webp').toString('base64'),
      ),
    )
  }
  // Antigravity hooks rewrite these files while they run and may leave a path that git ignores.
  // What gets committed has to work in a fresh clone.
  const git = (...args) => execFileSync('git', args, { encoding: 'utf8' })
  const tracked = new Set(git('ls-files', '-z').split('\0'))
  for (const mode of ['dark', 'light']) {
    const { wallpapers } = JSON.parse(git('show', `:themes/hajimi-gemini-${mode}.json`))
    for (const { src } of Object.values(wallpapers))
      assert(tracked.has(src), `${src} is not in the repository`)
  }
  // DeepSeek Harness: the host half serves the theme's own files and nothing else.
  let route
  const scope = { effect: (run) => run(), webServer: { register: (entry) => (route = entry) } }
  const { apply } = await import('../deepseek-harness/index.mjs')
  apply({ on() {}, inject: (_, run) => run(scope) })
  const get = (path) => route.resource(new Request('http://localhost/hajimi/' + path))
  const sheet = await (await get('cast.generated.css')).text()
  for (const [, file] of sheet.matchAll(/url\(((?!data:)[^)]+)\)/g))
    assert.equal((await get(file)).status, 200, file)
  assert.equal((await get('theme.css')).status, 200)
  assert.deepEqual(await (await get('cast.json')).json(), cast)
  for (const path of ['index.mjs', '..%2Fpackage.json', 'constructor', ''])
    assert.equal((await get(path)).status, 404)
  // Claude: both poses of everyone, within what the app draws. It refuses pictures and references, writes
  // <path/> out as <path></path>, and leaves a scene blank past 131,072 characters. The room adds about 4,000.
  for (const id of layout.characters) {
    for (const pose of ['idle', 'typing']) {
      const svg = readFileSync(`claude-desktop/art/${id}-${pose}.svg`, 'utf8')
      const paths = svg.split('<path').length - 1
      assert(paths > 500 && svg.length + 7 * paths < 107_000, `${id} ${pose}: ${paths} paths, ${svg.length} characters`)
      assert.doesNotMatch(svg, /<image|<style|<animate|data:|href|url\((?!#)|[\\\0-\x08]|<!/)
    }
    const { width, height, format } = await sharp(`claude-desktop/art/${id}.png`).metadata()
    assert.deepEqual([width, height, format], [560, 840, 'png'])
    assert(statSync(`claude-desktop/art/${id}.png`).size < 1_500_000) // a panel holds 2 MiB of pictures
  }
  // Plugin markets install the repository root, install.sh links the folder. Both have to stay the same plugin,
  // and the package has to carry the artwork that lives outside the folder.
  const root = json('package.json')
  const linked = json('deepseek-harness/package.json')
  for (const key of ['name', 'version', 'type', 'description', 'keywords', 'engines'])
    assert.deepEqual(root[key], linked[key], `package.json: ${key} differs from deepseek-harness/package.json`)
  assert.deepEqual(root.dsh.client, linked.dsh.client)
  assert.equal(linked.private, true, 'the folder alone lacks the artwork and must not be published')
  const [{ files }] = JSON.parse(execFileSync('npm', ['pack', '--dry-run', '--json'], { encoding: 'utf8' }))
  const packed = new Set(files.map(({ path }) => './' + path))
  for (const path of [root.main, root.dsh.bundle.patch, ...Object.values(root.exports)])
    assert(packed.has(path), `${path} is missing from the package`)
  for (const file of ['assets/atlas/dark.webp', 'assets/atlas/light.webp', 'assets/atlas/cast.json', 'CREDITS.md'])
    assert(packed.has('./' + file), `${file} is missing from the package`)
  for (const image of json('screenshots.json')) assert(tracked.has(image), `${image} is not in the repository`)
  for (const id of layout.characters) {
    for (const state of Object.keys(cast[id].lines)) {
      const rule = `[data-hajimi="${id}"][data-hajimi-state="${state}"]`
      assert.equal(sheet.split(rule).length, 3, rule + ' must exist for dark and light')
    }
  }
  console.log('Atlas, animation clips, timing, DeepSeek Harness host and isolated installations passed.')
} finally {
  rmSync(dir, { recursive: true, force: true })
}
