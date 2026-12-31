/* Hajimi theme for DeepSeek Harness, browser half.
 * It only decides who is on stage and what she is doing, and writes that to two body attributes:
 *   data-hajimi        gemini | claude | gpt | deepseek
 *   data-hajimi-state  the same states as the T3 Code theme
 * theme.css and cast.generated.css do the rest. */
window.__ModuleLoader__.load({
  id: 'dsh-hajimi-theme',
  factory: (require) => {
    const React = require('react')
    const h = React.createElement
    const { useEffect, useRef, useState, useSyncExternalStore } = React

    const ID = 'dsh-hajimi-theme'
    const BASE = '/hajimi/'
    const STORE = 'dsh.hajimi-theme.v1'
    const HOME = 'deepseek'
    const DONE_MS = 7000

    // Surfaces match the portraits' fade-out colour. The brand colour follows the character on stage.
    const accent = 'var(--el-accent)'
    const TOKENS = Object.fromEntries(
      [
        ['--dsw-alias-bg-base', '#f1f5fc', '#0e1020'],
        ['--dsw-specific-sidebar-fill', '#f7f9fe', '#0b0e1c'],
        ['--dsw-alias-bg-layer-1', '#ffffff', '#141830'],
        ['--dsw-alias-bg-layer-2', '#f6f8fe', '#191e3a'],
        ['--dsw-alias-bg-layer-3', '#ebf0fc', '#212748'],
        ['--dsw-specific-input-major', '#fffffff0', '#151930f0'],
        ['--dsw-specific-bubble', '#e4ebfb', '#212748'],
        ['--dsw-specific-selector', '#e8eefb', '#232a4e'],
        ['--dsw-alias-markdown-code-block-banner', '#e8eefb', '#1a1f3c'],
        ['--dsw-specific-menu', '#fffffff8', '#171c36f8'],
        ['--dsw-alias-label-primary', '#26304f', '#e6ecff'],
        ['--dsw-alias-label-secondary', '#525f86', '#a9b5de'],
        ['--dsw-alias-brand-primary', accent, accent],
        ['--dsw-alias-brand-text', accent, accent],
        ['--dsw-alias-label-deep-diving', accent, accent],
      ].map(([token, light, dark]) => [token, { light, dark }]),
    )

    function createStore() {
      let config = { character: 'auto', portrait: true }
      try {
        config = { ...config, ...JSON.parse(localStorage.getItem(STORE)) }
      } catch {}
      let cast = {}
      const live = {
        hero: false,
        running: false,
        error: false,
        plan: false,
        model: '',
        focused: false,
        draft: false,
      }
      let finishedAt = 0
      let timer = 0
      const listeners = new Set()
      const body = document.body

      const character = () => {
        if (cast[config.character]) return config.character
        const model = ' ' + live.model.toLowerCase()
        const hit = Object.entries(cast).find(([, { models }]) =>
          models.some((label) => model.includes(label.toLowerCase())),
        )
        return hit?.[0] ?? HOME
      }
      const state = () => {
        if (live.running) return 'typing'
        if (live.error) return 'error'
        if (live.plan) return 'plan'
        if (live.focused && live.draft) return 'notes'
        if (Date.now() - finishedAt < DONE_MS) return 'present'
        if (live.hero) return 'welcome'
        return live.focused ? 'wait' : 'idle'
      }
      const paint = () => {
        body.dataset.hajimi = character()
        body.dataset.hajimiState = state()
        body.toggleAttribute('data-hajimi-hidden', !config.portrait)
      }
      return {
        paint,
        subscribe: (fn) => (listeners.add(fn), () => listeners.delete(fn)),
        config: () => config,
        setCast(value) {
          cast = value
          paint()
        },
        set(patch) {
          config = { ...config, ...patch }
          try {
            localStorage.setItem(STORE, JSON.stringify(config))
          } catch {}
          listeners.forEach((fn) => fn())
          paint()
        },
        update(patch) {
          if (live.running && patch.running === false && !patch.error) {
            finishedAt = Date.now()
            clearTimeout(timer)
            timer = setTimeout(paint, DONE_MS + 50)
          }
          Object.assign(live, patch)
          paint()
        },
        dispose() {
          clearTimeout(timer)
          delete body.dataset.hajimi
          delete body.dataset.hajimiState
          body.removeAttribute('data-hajimi-hidden')
        },
      }
    }

    function createUi(store, directories) {
      // Wraps the conversation area without adding a layout box.
      function Stage({ hero, children }) {
        const frame = useRef(null)
        useEffect(() => store.update({ hero: Boolean(hero) }), [hero])
        useEffect(() => {
          // Slot wrappers have no box of their own, so the stage is anchored to the first element that does.
          let host = frame.current?.parentElement
          while (host && getComputedStyle(host).display === 'contents') host = host.parentElement
          host?.setAttribute('data-hajimi-host', '')
          return () => host?.removeAttribute('data-hajimi-host')
        }, [])
        return h(
          'div',
          { className: 'hajimi-frame', ref: frame },
          h(
            'div',
            { className: 'hajimi-stage', 'aria-hidden': true },
            h('div', { className: 'hajimi-portrait' }),
            h('div', { className: 'hajimi-window hajimi-left' }),
            h('div', { className: 'hajimi-window hajimi-right' }),
            h('div', { className: 'hajimi-face hajimi-face-1' }),
            h('div', { className: 'hajimi-face hajimi-face-2' }),
            h('div', { className: 'hajimi-face hajimi-face-3' }),
            h('div', { className: 'hajimi-pill' }),
          ),
          children,
        )
      }

      // Renders nothing. Follows the session on screen.
      function Watcher({ useSession, useProjection, sessionId }) {
        const session = useSession?.((s) => s) ?? null
        const selection = useProjection?.('modelSelection') ?? null
        const plan = useProjection?.('plan') ?? null
        const id = sessionId ?? session?.sessionId
        const [picked, setPicked] = useState('')

        useEffect(() => {
          if (!id) return setPicked('')
          let off
          const attach = () => {
            const directory = directories()?.directoryFor?.(id)
            const source = directory?.store ?? directory
            if (off || !source?.getSnapshot) return
            const read = () => {
              const { current, groups = [] } = source.getSnapshot() ?? {}
              const model = current?.model ?? current?.modelId ?? ''
              const named = groups.flatMap((g) => g?.models ?? []).find((m) => m?.id === model)
              setPicked([named?.name, model].filter(Boolean).join(' '))
            }
            read()
            off = source.subscribe?.(read) ?? (() => {})
          }
          attach()
          // The directory of a brand-new session appears a moment later.
          const retries = [350, 1200].map((ms) => setTimeout(attach, ms))
          return () => {
            retries.forEach(clearTimeout)
            off?.()
          }
        }, [id])

        const model = picked || selection?.model || selection?.current?.model || ''
        const running = Boolean(session?.running)
        const error = Boolean(session?.lastAgentError || session?.promptError)
        const planning = Boolean(plan?.active || plan?.inPlanMode)
        useEffect(
          () => store.update({ model, running, error, plan: planning }),
          [model, running, error, planning],
        )
        return null
      }

      function Settings() {
        const config = useSyncExternalStore(store.subscribe, store.config)
        const choices = [
          ['auto', '跟随模型'],
          ['deepseek', 'DeepSeek 娘'],
          ['gemini', '哈基米猫娘'],
          ['claude', '克劳德大小姐'],
          ['gpt', '白龙娘'],
        ]
        return h(
          'section',
          { className: 'hajimi-settings', 'aria-label': '哈基米主题' },
          h(
            'fieldset',
            null,
            h('legend', null, '登场角色'),
            choices.map(([value, label]) =>
              h(
                'label',
                { key: value },
                h('input', {
                  type: 'radio',
                  name: 'hajimi-character',
                  checked: config.character === value,
                  onChange: () => store.set({ character: value }),
                }),
                label,
              ),
            ),
          ),
          h(
            'label',
            null,
            h('input', {
              type: 'checkbox',
              checked: config.portrait,
              onChange: (event) => store.set({ portrait: event.target.checked }),
            }),
            '显示立绘与动画',
          ),
        )
      }

      return { Stage, Watcher, Settings }
    }

    function apply(ctx) {
      const store = createStore()
      ctx.effect(() => () => store.dispose(), 'hajimi-theme: state')
      ctx.effect(() => ctx.theme.overrideTokens(ID, TOKENS), 'hajimi-theme: colours')

      ctx.effect(() => {
        const links = ['cast.generated.css', 'theme.css'].map((file) => {
          const link = document.createElement('link')
          link.rel = 'stylesheet'
          link.href = BASE + file
          link.dataset.plugin = ID
          document.head.append(link)
          return link
        })
        return () => links.forEach((link) => link.remove())
      }, 'hajimi-theme: styles')

      ctx.effect(() => {
        const abort = new AbortController()
        store.paint()
        fetch(BASE + 'cast.json', { signal: abort.signal })
          .then((response) => response.json())
          .then(store.setCast)
          .catch(() => {})
        const composer = (event) => {
          const card = event.target?.closest?.('[data-composer-card]')
          const input = card?.querySelector('[data-composer-input]')
          if (card)
            store.update({
              focused: event.type !== 'focusout',
              draft: Boolean(input?.textContent.trim()),
            })
        }
        for (const type of ['focusin', 'focusout', 'input', 'keyup'])
          document.addEventListener(type, composer, { signal: abort.signal })
        return () => abort.abort()
      }, 'hajimi-theme: cast and composer')

      let models = null
      ctx.inject(['modelDirectories'], (scope) => {
        models = scope.modelDirectories
        return () => {
          models = null
        }
      })

      const ui = createUi(store, () => models)
      const slot = (name, options, component) =>
        ctx.slots.inject(name, () => ctx.slots.register({ name, id: 'hajimi', ...options }, component))
      slot('conversation.hero.frame', { order: 10 }, ui.Stage)
      slot('conversation.input.dock', { order: -10 }, ui.Watcher)
      slot('settings.section', { order: 85, label: () => '哈基米主题' }, ui.Settings)
    }

    return { inject: ['theme', 'slots'], apply }
  },
})
