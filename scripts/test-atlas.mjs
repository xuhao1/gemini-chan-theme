import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { mkdtempSync, readFileSync, rmSync, statSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'
import sharp from 'sharp'

process.chdir(fileURLToPath(new URL('..', import.meta.url)))
const json = (path) => JSON.parse(readFileSync(path, 'utf8'))
const layout = json('assets/atlas/layout.json')
const cast = json('assets/atlas/cast.json')

const { rhythm } = layout.typing
const parts = (id) => Object.keys(layout.typing[id])

function cell(id, part, i) {
  const { strip, columns } = layout.typing[id][part]
  return [strip[0] + (i % columns) * strip[2], strip[1] + Math.floor(i / columns) * strip[3]]
}

function portrait(id, scene) {
  const before = layout.characters.slice(0, layout.characters.indexOf(id))
  const n =
    before.reduce((sum, other) => sum + cast[other].scenes.length, 0) + cast[id].scenes.indexOf(scene)
  return [(n % layout.columns) * layout.portrait[0], Math.floor(n / layout.columns) * layout.portrait[1]]
}

// A clip has to move, move in small steps, and meet the portrait without a seam.
function checkClip(atlas, id, mode, part) {
  const { strip, frames, [mode]: at } = layout.typing[id][part]
  const [, , w, h] = strip
  const [pw, ph] = layout.portrait
  const [sx, sy] = portrait(id, 'typing')
  const read = ([left, top]) => {
    const rows = []
    for (let y = top; y < top + h; y++) {
      const from = (y * layout.width + left) * 3
      rows.push(atlas.subarray(from, from + w * 3))
    }
    return Buffer.concat(rows)
  }
  const still = read([sx + at[0], sy + at[1]])
  const drawn = Array.from({ length: frames }, (_, i) => read(cell(id, part, i)))
  const share = (one, two, keep = () => true) => {
    let count = 0
    let size = 0
    for (let y = 0; y < h; y++) {
      for (let x = 0; x < w; x++) {
        if (!keep(x, y)) continue
        const i = (y * w + x) * 3
        size++
        const d =
          Math.abs(one[i] - two[i]) +
          Math.abs(one[i + 1] - two[i + 1]) +
          Math.abs(one[i + 2] - two[i + 2])
        if (d > 90) count++
      }
    }
    return count / size
  }
  const label = `${mode} ${id} ${part}`
  // Portrait edges are cropped by the window. Patch edges inside the portrait must match it.
  const rim = (x, y) =>
    (x < 3 && at[0] > 0) ||
    (x >= w - 3 && at[0] + w < pw) ||
    (y < 3 && at[1] > 0) ||
    (y >= h - 3 && at[1] + h < ph)
  const steps = drawn.map((frame, i) => share(frame, drawn[(i + 1) % frames]))
  for (const [i, frame] of drawn.entries()) {
    assert(share(frame, still, rim) < 0.002, `${label} ${i}: visible seam against the portrait`)
    // Cutting between separate poses changes 27% to 62% of a hand patch. Drawn motion stays far below.
    assert(steps[i] < 0.2, `${label}: frame ${i} to ${(i + 1) % frames} jumps (${steps[i]})`)
  }
  assert(Math.max(...steps) > 0.006, label + ': nothing moves')
  assert(steps.filter((v) => v > 0.001).length >= frames / 2, label + ': too few frames move')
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
    assert.doesNotMatch(css, /hajimi-vfx|hajimi-breathe|aura-pulse|8064/)
    assert.match(css, /prefers-reduced-motion/)
    // Resolved requests in the timeline must not override a running turn.
    assert.doesNotMatch(css, /\[data-approval-detail\]/)
    for (const selector of [
      'form[data-v2-item-type="secret_request"] input:enabled',
      '[data-v2-item-type="approval_request"] button:enabled',
    ]) {
      assert.equal(css.split(selector).length - 1, layout.characters.length)
    }
    const [pw, ph] = layout.portrait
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
    for (const id of layout.characters) {
      for (const part of parts(id)) {
        const { strip, frames, columns, [mode]: at } = layout.typing[id][part]
        const [ax, ay, w, h] = strip
        // The CSS scale moves in 1/32px steps, so this grid keeps every frame on whole pixels.
        for (const v of [...strip, ...at])
          assert.equal(v % 32, 0, `${mode} ${id} ${part}: ${v} is off the grid`)
        assert(ax + w * columns <= meta.width && ay + h * Math.ceil(frames / columns) <= meta.height)
        assert(at[0] + w <= pw && at[1] + h <= ph)
        const p = { left: 'p', right: 'r', face: 'b' }[part]
        const [first, rest, second, pause] = rhythm[part]
        const total = frames * (first + second) + rest + pause
        const values = [...at, w, h]
        const vars = ['x', 'y', 'w', 'h'].map((k, i) => `--${p}-${k}:${values[i]};`)
        const anim = `--${p}-anim:hajimi-${id}-${part} ${total}ms step-end infinite;`
        assert(css.includes(vars.join('') + anim), `${mode} ${id} ${part}: stale CSS, run the build`)
        const steps = css.match(new RegExp(`@keyframes hajimi-${id}-${part}\\{(.*)\\}\\n`))[1]
        const found = [...steps.matchAll(/([\d.%,]+)\{[^}]*?-(\d+)\*[^}]*?-(\d+)\*[^}]*\}/g)]
        assert.deepEqual(
          found.map(([, , x, y]) => [+x, +y]),
          Array.from({ length: frames }, (_, i) => cell(id, part, i)),
        )
        const times = found.flatMap(([, list]) => list.split(',').map(parseFloat))
        assert.equal(new Set(times).size, frames * 2 + 1)
        assert.equal(Math.max(...times), 100)
      }
      const [bx, by, bw, bh] = layout.busts.strip
      const left = bx + layout.characters.indexOf(id) * bw
      assert(css.includes(`--av-x:${left};`), id + ' has no chat portrait')
      const { data } = await sharp(path)
        .extract({ left, top: by, width: bw, height: bh })
        .raw()
        .toBuffer({ resolveWithObject: true })
      const alpha = (x, y) => data[(y * bw + x) * 4 + 3]
      assert.equal(data.length, bw * bh * 4)
      assert(alpha(bw / 2, bh / 2) > 250, id + ' portrait must be opaque in the middle')
      // Nothing may touch the cell's border, or the figure would look cut off.
      for (let i = 0; i < bw; i++)
        assert(alpha(i, bh - 1) < 12 && alpha(i, 0) < 12, id + ' portrait is cut')
      for (let i = 0; i < bh; i++)
        assert(alpha(0, i) < 12 && alpha(bw - 1, i) < 12, id + ' portrait is cut')
    }
    const atlas = await sharp(path).removeAlpha().raw().toBuffer()
    for (const id of layout.characters) for (const part of parts(id)) checkClip(atlas, id, mode, part)
    assert.match(css, /container: hajimi-chat \/ size/)
    assert.match(css, /@container hajimi-chat \(max-width: \d+px\)/)
    assert.doesNotMatch(css, /base64/)
    const state = (name) => sharp('assets/states/chat-' + name + '-' + mode + '.webp').metadata()
    assert.deepEqual((await state('typing')).delay, Array(24).fill(100))
    assert.equal((await state('idle')).pages, 2)
    assert.equal((await state('idle-static')).pages ?? 1, 1)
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
  for (const [, file] of sheet.matchAll(/url\(([^)]+)\)/g))
    assert.equal((await get(file)).status, 200, file)
  assert.equal((await get('theme.css')).status, 200)
  assert.deepEqual(await (await get('cast.json')).json(), cast)
  for (const path of ['index.mjs', '..%2Fpackage.json', 'constructor', ''])
    assert.equal((await get(path)).status, 404)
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
