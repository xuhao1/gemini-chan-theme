import type { ThemeSound } from 'claude-code'
import type { CharacterId } from '../types'

// Calm, sparse synthesized cues & optional ambience tuned to each character's sanctuary.
// Played natively by Claude Desktop once the user toggles the sound button in the title bar.
export const SOUNDS: Record<CharacterId, ThemeSound> = {
  claude: {
    ambience: {
      reverb: 0.35,
      layers: [
        { wave: 'pink', drone: true, gain: 0.025, filter: { type: 'lowpass', hz: 360 } },
        { wave: 'bell', notes: ['D4', 'A4', 'E5', 'F#5', 'A5'], scatter: 0.08, attack: 0.06, release: 2.2, gain: 0.035 },
      ],
    },
    cues: {
      send: { reverb: 0.2, layers: [{ wave: 'triangle', notes: ['D5', 'A5'], step: 0.055, attack: 0.008, release: 0.22, gain: 0.14 }] },
      tool: { reverb: 0.12, layers: [{ wave: 'sine', notes: ['F#5'], attack: 0.006, release: 0.14, gain: 0.08 }] },
      compact: { reverb: 0.28, layers: [{ wave: 'bell', notes: ['A4', 'E5', 'D5'], step: 0.08, attack: 0.015, release: 0.45, gain: 0.11 }] },
      done: { reverb: 0.35, layers: [{ wave: 'bell', notes: ['D5', 'F#5', 'A5', 'D6'], step: 0.075, attack: 0.01, release: 0.65, gain: 0.16 }] },
      ask: { reverb: 0.25, layers: [{ wave: 'bell', notes: ['E5', 'A5'], step: 0.09, attack: 0.01, release: 0.42, gain: 0.14 }] },
      error: { reverb: 0.2, layers: [{ wave: 'triangle', notes: ['D4', 'C4'], step: 0.09, attack: 0.01, release: 0.34, gain: 0.14 }] },
      click: { layers: [{ wave: 'sine', notes: ['A5', 'B5', 'D6'], attack: 0.004, release: 0.06, gain: 0.07 }] },
    },
  },
  gemini: {
    ambience: {
      reverb: 0.45,
      layers: [
        { wave: 'sine', notes: ['E3', 'B3'], drone: true, gain: 0.022, tremolo: { hz: 0.18, depth: 0.3 } },
        { wave: 'bell', notes: ['E5', 'G#5', 'B5', 'D#6', 'F#6'], scatter: 0.11, attack: 0.04, release: 2.0, gain: 0.032 },
      ],
    },
    cues: {
      send: { reverb: 0.28, layers: [{ wave: 'bell', notes: ['E5', 'B5'], step: 0.05, attack: 0.006, release: 0.24, gain: 0.13 }] },
      tool: { reverb: 0.15, layers: [{ wave: 'sine', notes: ['G#5'], attack: 0.005, release: 0.12, gain: 0.075 }] },
      compact: { reverb: 0.3, layers: [{ wave: 'bell', notes: ['B4', 'F#5', 'E5'], step: 0.08, attack: 0.012, release: 0.42, gain: 0.10 }] },
      done: { reverb: 0.42, layers: [{ wave: 'bell', notes: ['E5', 'G#5', 'B5', 'E6'], step: 0.07, attack: 0.008, release: 0.72, gain: 0.16 }] },
      ask: { reverb: 0.3, layers: [{ wave: 'bell', notes: ['F#5', 'B5'], step: 0.085, attack: 0.01, release: 0.4, gain: 0.14 }] },
      error: { reverb: 0.22, layers: [{ wave: 'triangle', notes: ['E4', 'D4'], step: 0.09, attack: 0.01, release: 0.32, gain: 0.14 }] },
      click: { layers: [{ wave: 'bell', notes: ['B5', 'D#6', 'E6'], attack: 0.004, release: 0.07, gain: 0.07 }] },
    },
  },
  gpt: {
    ambience: {
      reverb: 0.48,
      layers: [
        { wave: 'brown', drone: true, gain: 0.022, filter: { type: 'lowpass', hz: 280 } },
        { wave: 'bell', notes: ['C5', 'D5', 'G5', 'A5', 'D6'], scatter: 0.09, attack: 0.05, release: 2.4, gain: 0.032 },
      ],
    },
    cues: {
      send: { reverb: 0.28, layers: [{ wave: 'sine', notes: ['C5', 'G5'], step: 0.055, attack: 0.008, release: 0.25, gain: 0.13 }] },
      tool: { reverb: 0.16, layers: [{ wave: 'sine', notes: ['D5'], attack: 0.006, release: 0.13, gain: 0.075 }] },
      compact: { reverb: 0.32, layers: [{ wave: 'bell', notes: ['G4', 'D5', 'C5'], step: 0.085, attack: 0.012, release: 0.45, gain: 0.10 }] },
      done: { reverb: 0.45, layers: [{ wave: 'bell', notes: ['C5', 'E5', 'G5', 'D6'], step: 0.075, attack: 0.01, release: 0.75, gain: 0.16 }] },
      ask: { reverb: 0.3, layers: [{ wave: 'bell', notes: ['D5', 'A5'], step: 0.09, attack: 0.01, release: 0.42, gain: 0.14 }] },
      error: { reverb: 0.22, layers: [{ wave: 'triangle', notes: ['C4', 'Bb3'], step: 0.09, attack: 0.01, release: 0.34, gain: 0.14 }] },
      click: { layers: [{ wave: 'sine', notes: ['G5', 'A5', 'C6'], attack: 0.004, release: 0.06, gain: 0.07 }] },
    },
  },
  deepseek: {
    ambience: {
      reverb: 0.5,
      layers: [
        { wave: 'brown', drone: true, gain: 0.03, filter: { type: 'lowpass', hz: 220 } },
        { wave: 'sine', notes: ['E4', 'B4', 'F#5', 'G#5'], scatter: 0.07, attack: 0.12, release: 2.8, gain: 0.026 },
      ],
    },
    cues: {
      send: { reverb: 0.3, layers: [{ wave: 'sine', notes: ['E5', 'B5'], step: 0.06, attack: 0.008, release: 0.28, gain: 0.13 }] },
      tool: { reverb: 0.2, layers: [{ wave: 'sine', notes: ['B4'], attack: 0.006, release: 0.16, gain: 0.075 }] },
      compact: { reverb: 0.34, layers: [{ wave: 'bell', notes: ['B4', 'F#5', 'E5'], step: 0.085, attack: 0.012, release: 0.46, gain: 0.1 }] },
      done: { reverb: 0.45, layers: [{ wave: 'bell', notes: ['E5', 'G#5', 'B5', 'F#6'], step: 0.075, attack: 0.01, release: 0.75, gain: 0.16 }] },
      ask: { reverb: 0.3, layers: [{ wave: 'bell', notes: ['F#5', 'B5'], step: 0.09, attack: 0.01, release: 0.42, gain: 0.14 }] },
      error: { reverb: 0.22, layers: [{ wave: 'triangle', notes: ['E4', 'D4'], step: 0.09, attack: 0.01, release: 0.34, gain: 0.14 }] },
      click: { layers: [{ wave: 'sine', notes: ['B5', 'E6'], attack: 0.004, release: 0.06, gain: 0.07 }] },
    },
  },
}
