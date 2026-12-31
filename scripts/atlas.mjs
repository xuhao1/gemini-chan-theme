// What the atlas holds and how its clips are played. Shared by the exporter and the tests.
import { readFileSync } from 'node:fs'

const read = (name) => JSON.parse(readFileSync(new URL('../assets/atlas/' + name, import.meta.url)))
export const layout = read('layout.json')
export const cast = read('cast.json')

export function portrait(id, scene) {
  let n = cast[id].scenes.indexOf(scene)
  if (n < 0) throw Error(`${id} has no ${scene} scene`)
  for (const other of layout.characters) {
    if (other === id) break
    n += cast[other].scenes.length
  }
  return [(n % layout.columns) * layout.portrait[0], Math.floor(n / layout.columns) * layout.portrait[1]]
}

export function cell({ strip, columns }, i) {
  const [x, y, w, h] = strip
  return [x + (i % columns) * w, y + Math.floor(i / columns) * h, w, h]
}

// Every scene moves in its own way, in up to three independent patches: left, right and face while
// typing, one action elsewhere. A clip names the frames it has and how they are played.
export const clips = layout.characters.flatMap((id) =>
  Object.entries(layout.clips[id]).flatMap(([scene, set]) =>
    Object.keys(set).map((part) => ({ id, scene, part, clip: set[part] })),
  ),
)
export const clipName = ({ id, scene, part }) => `hajimi-${id}-${part === 'action' ? scene : part}`

// Typing follows a score: each digit is one finger striking its key, a dot is a beat of rest.
// Frame 0 is the resting hand, then two frames per finger: lifted, and pressed down with its key.
function strokes(score) {
  const { lift, strike, release, beat } = layout.keys
  return [...score.replaceAll(' ', '')].flatMap((note) =>
    note === '.'
      ? [[0, beat]]
      : [
          [note * 2 - 1, lift],
          [note * 2, strike],
          [0, release],
        ],
  )
}

// Everything else plays its frames in order, once per pass, with a pause after each pass.
// A swing also plays them backwards and slows down at both ends, like a hand changing direction.
export function timeline(clip) {
  const steps = []
  const add = (i, ms) => {
    if (steps.at(-1)?.[0] === i) steps.at(-1)[1] += ms
    else steps.push([i, ms])
  }
  if (clip.score) strokes(clip.score).forEach(([i, ms]) => add(i, ms))
  const last = clip.frames - 1
  const order = Array.from({ length: clip.frames }, (_, i) => i)
  if (clip.swing) order.push(...order.slice(1, -1).reverse())
  for (const [ms, pause] of clip.passes ?? []) {
    for (const [n, i] of order.entries()) {
      const ease = clip.swing ? ([2.2, 1.4][Math.min(i, last - i)] ?? 1) : 1
      add(i, Math.round((ms[n] ?? ms) * ease) + (n === order.length - 1 ? pause : 0))
    }
  }
  return { steps, total: steps.reduce((sum, [, ms]) => sum + ms, 0) }
}

// Three layers over the face, each holding one expression, fade in and out. Expression 0 is the portrait.
const FADE = 70
function expressions(entry) {
  const { play, poses } = entry.clip
  const total = play.reduce((sum, [, ms]) => sum + ms, 0)
  const percent = (ms) => +((ms / total) * 100).toFixed(2) + '%'
  return poses.map((_, n) => {
    const stops = [[], []]
    let at = 0
    let was = play.at(-1)[0] === n + 1 ? 1 : 0
    for (const [pose, ms] of play) {
      const now = pose === n + 1 ? 1 : 0
      if (now !== was) {
        stops[was].push(percent(at))
        stops[now].push(percent(at + FADE))
      } else if (!at) stops[now].push('0%')
      was = now
      at += ms
    }
    stops[was].push('100%')
    return `@keyframes ${clipName(entry)}-${n + 1}{${stops.map((list, v) => `${list.join()}{opacity:${v}}`).join('')}}`
  })
}

// All frames of a clip lie next to each other in the atlas. The stage shows that strip through a window of
// one frame and moves it by transform. Transform and opacity run on the compositor. Animating
// background-position instead wakes the main thread at the full refresh rate and made T3 Code lag.
// Every step shows one drawn frame. Nothing is interpolated between them.
export function keyframes(entry) {
  if (entry.part === 'face') return expressions(entry).join('\n')
  const { steps, total } = timeline(entry.clip)
  const times = new Map()
  let at = 0
  for (const [i, ms] of [...steps, [steps[0][0], 0]]) {
    times.set(i, [...(times.get(i) ?? []), +((at / total) * 100).toFixed(2) + '%'])
    at += ms
  }
  const { columns } = entry.clip
  const rows = Math.ceil(entry.clip.frames / columns)
  const part = (n, of) => +((-n / of) * 100).toFixed(4) + '%'
  const body = [...times].map(
    ([i, list]) =>
      `${list.join()}{transform:translate(${part(i % columns, columns)},${part(Math.floor(i / columns), rows)})}`,
  )
  return `@keyframes ${clipName(entry)}{${body.join('')}}`
}
