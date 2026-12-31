import { describe, expect, test } from 'claude-code/testing'
import type { ThemeSetArgs } from 'claude-code'

import { backdropFor } from './backdrops.js'
import { PALETTES } from './palettes.js'

const PLUGIN = 'hajimi-ai-theme'
const PIXEL = 'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg=='
// The real figures are checked by scripts/test-atlas.mjs, a test here has no files to read.
const FIGURE = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 9 9"><path id="somebody" d="M0 0h9v9z"/></svg>'

describe('hajimi-ai-theme', () => {
  test('every character palette passes the Desktop contrast gate and has a room to stand in', () => {
    for (const id of ['claude', 'gemini', 'gpt', 'deepseek'] as const) {
      const fatal = PALETTES[id].problems.filter(line => line.startsWith("Desktop won't paint"))
      expect(fatal).toEqual([])
      const { source } = backdropFor(id, FIGURE)
      expect(source).toContain('id="somebody"')
      expect(source).toContain('prefers-color-scheme: dark')
    }
  })

  test('applies Claude-ojousama theme on session.start, switches characters via /hajimi, and renders Backdrop + AbovePrompt + Pane', async ($, on) => {
    const store = new Map<string, unknown>()
    const appliedThemes: ThemeSetArgs[] = []
    const statuses: (string | undefined)[] = []

    on('session.start', (_$, e) => ({ cwd: e.cwd }))
    on('turn.start', (_$, e) => ({ turnId: e.turnId }))
    on('command.register', (_$, e) => ({ value: { command: e.name } }))
    on('store.get', (_$, e) => ({ value: store.get(e.key) }))
    on('store.set', (_$, e) => {
      store.set(e.key, e.value)
      return { value: undefined }
    })
    on('theme.set', (_$, e) => {
      appliedThemes.push(e)
      return { value: { isDrawn: true, requestId: 'theme' } }
    })
    on('theme.clear', () => ({ value: { isDrawn: true, requestId: 'theme' } }))
    on('ui.status', (_$, e) => {
      statuses.push(e.text)
      return { value: undefined }
    })
    on('ui.open', () => ({ value: { isPlaced: true } }))
    const files: string[] = []
    on('fs.read', (_$, e) => {
      files.push(e.path)
      return { value: e.as === 'bytes' ? { base64: PIXEL } : FIGURE }
    })

    await $.session.start({ cwd: '/tmp', surface: 'desktop', isInteractive: true })

    expect(appliedThemes.length).toBe(1)
    expect(appliedThemes[0]?.colors?.label).toBe('Hajimi · Claude-ojousama')
    expect(statuses.at(-1)).toContain('克劳德大小姐')

    const backdrop = await $.ui.mount({
      plugin: PLUGIN,
      component: 'Backdrop',
      requestId: 'backdrop',
      surface: 'desktop',
      props: { scene: 'hajimi-claude', plugin: PLUGIN, glass: { blur: 0, opacity: 0.22 } },
    })
    const svg = await backdrop.find({ type: 'Svg' })
    expect(svg).toBeDefined()
    expect(files.at(-1)).toContain('/art/claude-idle.svg')

    // She sits down to type while a turn runs, and only the main conversation's turns count.
    await $.turn.start({ text: 'hi', turnId: 'a', agentId: 'helper' })
    expect(files.at(-1)).toContain('/art/claude-idle.svg')
    await $.turn.start({ text: 'hi', turnId: 'b' })
    await backdrop.find({ type: 'Svg' })
    expect(files.at(-1)).toContain('/art/claude-typing.svg')
    await backdrop.unmount()

    const switched = await $.command.run({
      command: 'hajimi',
      args: 'gpt',
      origin: { kind: 'composer' },
      presentation: { isFullscreen: false, columns: 100 },
    })
    expect(String(switched?.text ?? '')).toContain('White-Dragon GPT-chan')
    expect(appliedThemes.at(-1)?.colors?.label).toBe('Hajimi · White-Dragon GPT')
    expect(store.get('character')).toBe('gpt')

    const band = await $.ui.mount({
      plugin: PLUGIN,
      component: 'AbovePrompt',
      requestId: 'above',
      surface: 'desktop',
      props: {
        bodyColumns: 96,
        hasSurvey: false,
        isCollapsed: false,
        isWorking: false,
        maxRows: 2,
        scroll: { offset: 0, bodyRows: 2 },
        view: {},
      },
    })
    const text = await band.find({ type: 'Text', text: /白龙娘/ })
    expect(text).toBeDefined()
    await band.unmount()

    const pane = await $.ui.mount({
      plugin: PLUGIN,
      component: 'Pane',
      requestId: 'hajimi-companion',
      surface: 'desktop',
      props: {
        title: '✦ Hajimi Theme',
        isFocused: true,
        bodyColumns: 48,
        placement: 'dock',
        scroll: { offset: 0, bodyRows: 24 },
        view: {},
      },
    })
    const paneTitle = await pane.find({ type: 'Text', text: /Hajimi AI-Chan · 白龙娘/ })
    expect(paneTitle).toBeDefined()
    expect(await pane.find({ type: 'Button', text: /DeepSeek 娘/ })).toBeDefined()
    expect(await pane.find({ type: 'Image' })).toBeDefined()
    expect(files.at(-1)).toContain('/art/gpt.png')
    await pane.unmount()
  })
})
