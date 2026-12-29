import { describe, expect, test } from 'claude-code/testing'
import type { ThemeSetArgs } from 'claude-code'

import { backdropFor } from './backdrops.js'
import { PALETTES } from './palettes.js'

const PLUGIN = 'hajimi-ai-theme'

describe('hajimi-ai-theme', () => {
  test('every character palette passes the Desktop contrast gate and pure-vector SVG rules', () => {
    for (const id of ['claude', 'gemini', 'gpt', 'deepseek'] as const) {
      const fatal = PALETTES[id].problems.filter(line => line.startsWith("Desktop won't paint"))
      expect(fatal).toEqual([])
      const idle = backdropFor(id, false).source
      const working = backdropFor(id, true).source
      expect(idle).not.toEqual(working)
      for (const svg of [idle, working]) {
        expect(svg.length).toBeLessThan(55000)
        expect(svg).not.toContain('<image')
        expect(svg).not.toContain('href')
        expect(svg).not.toContain('@keyframes')
      }
    }
  })

  test('applies Claude-ojousama theme on session.start, switches characters via /hajimi, and renders Backdrop + AbovePrompt + Pane', async ($, on) => {
    const store = new Map<string, unknown>()
    const appliedThemes: ThemeSetArgs[] = []
    const statuses: (string | undefined)[] = []

    on('session.start', (_$, e) => ({ cwd: e.cwd }))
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

    await $.session.start({ cwd: '/tmp', surface: 'desktop', isInteractive: true })

    expect(appliedThemes.length).toBe(1)
    expect(appliedThemes[0]?.colors?.label).toBe('Hajimi · Claude-ojousama')
    expect(statuses.at(-1)).toContain('克劳德大小姐')

    const backdrop = await $.ui.mount({
      plugin: PLUGIN,
      component: 'Backdrop',
      requestId: 'backdrop',
      surface: 'desktop',
      props: { scene: 'hajimi-claude', plugin: PLUGIN, glass: { blur: 14, opacity: 0.78 } },
    })
    const svg = await backdrop.find({ type: 'Svg' })
    expect(svg).toBeDefined()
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
    await pane.unmount()
  })
})
