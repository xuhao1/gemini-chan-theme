import { atom, read, update } from 'claude-code'
import type { Register, ThemeSetArgs } from 'claude-code'
import type { CharacterId, CompanionMood, CompanionState } from '../types'

import { backdropFor, figureFile } from './backdrops.js'
import type { Pose } from './backdrops.js'
import { PALETTES } from './palettes.js'
import { SOUNDS } from './sounds.js'
import { STYLES } from './styles.js'

const PANE_ID = 'hajimi-companion'

const INITIAL_STATE: CompanionState = {
  character: 'claude',
  mood: 'welcome',
  soundEnabled: true,
  statusText: '红茶正好温热，请自便~',
  turns: 0,
  toolCalls: 0,
  lastTool: null,
  bandHidden: false,
}

const companionAtom = atom(
  { plugin: 'hajimi-ai-theme', key: 'companion' } as const,
  INITIAL_STATE,
)

// Apart from the companion's state, so that the scene is drawn again only when the pose changes.
const poseAtom = atom({ plugin: 'hajimi-ai-theme', key: 'pose' } as const, 'idle' as Pose)

// The plugin's own art, read once per character and pose.
const files = new Map<string, Promise<string>>()
function load(path: string, read: () => Promise<string>): Promise<string> {
  let file = files.get(path)
  if (!file) {
    file = read()
    file.catch(() => files.delete(path))
    files.set(path, file)
  }
  return file
}

const MOOD_LINES: Record<CharacterId, Record<CompanionMood, string>> = {
  claude: {
    welcome: '新的篇章开启了，今日研究什么？',
    idle: '红茶正好温热，请自便~',
    listening: '正在细心记录要点，请继续。',
    working: '本小姐正在为你审阅与编写代码...',
    done: '已整理妥当，请过目✨',
    error: '此处有误，容我仔细核查！',
  },
  gemini: {
    welcome: '新对话开启！今天一起写点什么喵？',
    idle: '随时待命，喝口茶等你~',
    listening: '认真记笔记中，请继续说~',
    working: '正在帮你敲代码与排查工具...',
    done: '写好啦，快来看看结果✨',
    error: '呜哇遇到报错了，马上排查！',
  },
  gpt: {
    welcome: '新对话开始！今天一起攻克什么？',
    idle: '泡好清茶了，随时可以开始~',
    listening: '记下来了，继续说就好~',
    working: '交给我吧，正在推演与验证...',
    done: '写好了，请检阅结果✨',
    error: '遇到报错了？别慌，前辈来查！',
  },
  deepseek: {
    welcome: '新航线开启！今天去探索什么？',
    idle: '海面很静，随时可以出发~',
    listening: '正在记航海日志，请继续说~',
    working: '咕噜咕噜，正在深潜写代码...',
    done: '打捞上来啦，请过目✨',
    error: '咦，撞到暗礁了，我来看看！',
  },
}

const VALID_CHARS: readonly CharacterId[] = ['claude', 'gemini', 'gpt', 'deepseek']

function isCharacterId(value: unknown): value is CharacterId {
  return typeof value === 'string' && VALID_CHARS.includes(value as CharacterId)
}

function buildLook(character: CharacterId, soundEnabled: boolean): ThemeSetArgs {
  const bundle = PALETTES[character]
  const look: ThemeSetArgs = {
    colors: bundle.colors,
    backdrop: {
      scene: `hajimi-${character}`,
      // The panels cover the whole backdrop, so blur or a dense veil would hide the character.
      glass: { blur: 0, opacity: 0.18 },
    },
    style: STYLES[character],
  }
  if (soundEnabled) {
    look.sound = SOUNDS[character]
  }
  return look
}

async function applyLook(
  $: {
    theme: { set: (args: ThemeSetArgs) => Promise<{ isDrawn: boolean; reason?: string }> }
    ui: { log: (text: string) => void; status: (text: string | undefined) => void }
  },
  character: CharacterId,
  soundEnabled: boolean,
): Promise<boolean> {
  const bundle = PALETTES[character]
  const look = buildLook(character, soundEnabled)
  try {
    const res = await $.theme.set(look)
    $.ui.status(`${bundle.badge} · ${bundle.cnName}`)
    return res.isDrawn
  } catch (err) {
    $.ui.log(`hajimi-ai-theme full theme fallback: ${String(err)}`)
    const minimal: ThemeSetArgs = {
      colors: bundle.colors,
      backdrop: { scene: `hajimi-${character}` },
    }
    const res = await $.theme.set(minimal)
    $.ui.status(`${bundle.badge} · ${bundle.cnName}`)
    return res.isDrawn
  }
}

export const register: Register = on => {
  on('session.start', async ($, e, next) => {
    await $.command.register({
      name: 'hajimi',
      description: 'Switch Hajimi AI-Chan theme (claude | gemini | gpt | deepseek | panel | sound | band | off)',
    })

    const savedChar = await $.store.get('character')
    const savedSound = await $.store.get('soundEnabled')
    const savedBandHidden = await $.store.get('bandHidden')

    const character: CharacterId = isCharacterId(savedChar) ? savedChar : 'claude'
    const soundEnabled = typeof savedSound === 'boolean' ? savedSound : true
    const bandHidden = typeof savedBandHidden === 'boolean' ? savedBandHidden : false

    await update($, companionAtom, (prev): CompanionState => ({
      ...prev,
      character,
      mood: 'welcome',
      soundEnabled,
      bandHidden,
      statusText: MOOD_LINES[character].welcome,
    }))
    await update($, poseAtom, (): Pose => 'idle')

    await applyLook($, character, soundEnabled)
    return next(e)
  })

  on('prompt.submit', async ($, e, next) => {
    await update($, companionAtom, (prev): CompanionState => ({
      ...prev,
      mood: 'listening',
      statusText: MOOD_LINES[prev.character].listening,
    })).catch(() => {})
    return next(e)
  })

  // A subagent's turns say nothing about the conversation on screen.
  on('turn.start', async ($, e, next) => {
    if (e.agentId === undefined) await update($, poseAtom, (): Pose => 'typing').catch(() => {})
    return next(e)
  })

  on('tool.call', async ($, e, next) => {
    const toolName = typeof e.tool === 'string' ? e.tool : 'tool'
    await update($, companionAtom, (prev): CompanionState => ({
      ...prev,
      mood: 'working',
      toolCalls: prev.toolCalls + 1,
      lastTool: toolName,
      statusText: `${MOOD_LINES[prev.character].working} (${toolName})`,
    })).catch(() => {})
    return next(e)
  })

  on('turn.complete', async ($, e, next) => {
    if (e.agentId !== undefined) return next(e)
    const mood: CompanionMood = e.reason === 'answer' ? 'done' : e.reason === 'aborted' ? 'idle' : 'error'
    await update($, companionAtom, (prev): CompanionState => ({
      ...prev,
      mood,
      turns: prev.turns + 1,
      statusText: MOOD_LINES[prev.character][mood],
    })).catch(() => {})
    await update($, poseAtom, (): Pose => 'idle').catch(() => {})
    return next(e)
  })

  on('command.run', { command: 'hajimi' }, async ($, e) => {
    const raw = (typeof e.args === 'string' ? e.args : '').trim().toLowerCase()
    const parts = raw ? raw.split(/\s+/) : []
    const sub = parts[0] ?? 'panel'

    if (isCharacterId(sub)) {
      const cur = await read($, companionAtom)
      await $.store.set('character', sub)
      await update($, companionAtom, (prev): CompanionState => ({
        ...prev,
        character: sub,
        mood: 'idle',
        statusText: MOOD_LINES[sub].idle,
      }))
      await applyLook($, sub, cur.soundEnabled)
      const b = PALETTES[sub]
      return { text: `${b.badge} Switched theme to ${b.name} (${b.cnName}).` }
    }

    if (sub === 'panel' || sub === 'open') {
      await $.ui.open({ id: PANE_ID, title: '✦ Hajimi Theme' })
      return { text: 'Opened Hajimi Theme companion panel.' }
    }

    if (sub === 'sound') {
      const cur = await read($, companionAtom)
      const nextSound = parts[1] === 'on' ? true : parts[1] === 'off' ? false : !cur.soundEnabled
      await $.store.set('soundEnabled', nextSound)
      await update($, companionAtom, prev => ({ ...prev, soundEnabled: nextSound }))
      await applyLook($, cur.character, nextSound)
      return { text: `Theme sound ${nextSound ? 'enabled (toggle title-bar speaker to listen)' : 'disabled'}.` }
    }

    if (sub === 'band') {
      const cur = await read($, companionAtom)
      const nextHidden = parts[1] === 'off' ? true : parts[1] === 'on' ? false : !cur.bandHidden
      await $.store.set('bandHidden', nextHidden)
      await update($, companionAtom, prev => ({ ...prev, bandHidden: nextHidden }))
      return { text: `Companion bar above prompt ${nextHidden ? 'hidden' : 'shown'}.` }
    }

    if (sub === 'off' || sub === 'clear') {
      await $.theme.clear()
      $.ui.status(undefined)
      return { text: 'Cleared Hajimi theme look. Run /hajimi claude|gemini|gpt|deepseek to re-enable.' }
    }

    const cur = await read($, companionAtom)
    const b = PALETTES[cur.character]
    return {
      text: [
        `${b.badge} ${b.name} (${b.cnName}) — ${b.tagline}`,
        'Commands: /hajimi claude | /hajimi gemini | /hajimi gpt | /hajimi deepseek | /hajimi panel | /hajimi sound [on|off] | /hajimi band [on|off] | /hajimi off',
      ].join('\n'),
    }
  })

  on('ui.render', { component: 'Backdrop' }, async ($, e, next) => {
    if (e.surface !== 'desktop' && e.surface !== 'mobile') {
      return next(e)
    }
    // The scene is named after its character, so this draws again for a new character or pose only.
    const character = e.props.scene.replace('hajimi-', '')
    if (!isCharacterId(character)) return next(e)
    const file = figureFile(character, await read($, poseAtom))
    const scene = backdropFor(character, await load(file, () => $.fs.read(`${$.plugin.root}/${file}`)))
    const { Svg } = $.ui.resolve(e)
    return <Svg source={scene.source} alt={scene.alt} isInteractive />
  })

  on('ui.render', { component: 'AbovePrompt' }, async ($, e, next) => {
    const state = await read($, companionAtom)
    if (state.bandHidden) {
      return next(e)
    }
    const bundle = PALETTES[state.character]
    const { Box, Text, Button } = $.ui.resolve(e)
    const nextChar = VALID_CHARS[(VALID_CHARS.indexOf(state.character) + 1) % VALID_CHARS.length] ?? 'claude'

    return (
      <Box flexDirection="row" justifyContent="space-between" alignItems="center" gap={1}>
        <Text>
          {bundle.badge} · {bundle.cnName} · {state.statusText}
        </Text>
        <Box flexDirection="row" gap={1}>
          <Button
            label={`Switch → ${PALETTES[nextChar].cnName}`}
            onPress={async () => {
              await $.store.set('character', nextChar)
              await update($, companionAtom, (prev): CompanionState => ({
                ...prev,
                character: nextChar,
                mood: 'idle',
                statusText: MOOD_LINES[nextChar].idle,
              }))
              await applyLook($, nextChar, state.soundEnabled)
            }}
          />
          <Button
            label="Panel"
            onPress={async () => {
              await $.ui.open({ id: PANE_ID, title: '✦ Hajimi Theme' })
            }}
          />
        </Box>
      </Box>
    )
  })

  on('ui.render', { component: 'Pane', requestId: PANE_ID }, async ($, e) => {
    const state = await read($, companionAtom)
    const bundle = PALETTES[state.character]
    const { Box, Text, Button, Image } = $.ui.resolve(e)
    // The desktop app shows pictures in a panel, so the original portrait goes here. 560 x 840 pixels.
    const file = `art/${state.character}.png`
    const png =
      e.surface === 'desktop'
        ? await load(file, async () => (await $.fs.read(`${$.plugin.root}/${file}`, { as: 'bytes' })).base64).catch(() => '')
        : ''
    const columns = Math.max(16, Math.min(56, e.props.bodyColumns - 2))

    const switchTo = (target: CharacterId) => async () => {
      await $.store.set('character', target)
      await update($, companionAtom, (prev): CompanionState => ({
        ...prev,
        character: target,
        mood: 'idle',
        statusText: MOOD_LINES[target].idle,
      }))
      await applyLook($, target, state.soundEnabled)
    }

    return (
      <Box flexDirection="column" gap={1} padding={1}>
        {png ? <Image source={{ png }} columns={columns} rows={Math.round(columns * 0.68)} alt={bundle.cnName} /> : null}
        <Text bold>
          {bundle.badge} Hajimi AI-Chan · {bundle.cnName}
        </Text>
        <Text dimColor>{bundle.tagline}</Text>
        <Text>{state.statusText}</Text>

        <Box flexDirection="row" gap={1} marginTop={1}>
          <Button label={state.character === 'claude' ? '● Claude大小姐' : 'Claude大小姐'} onPress={switchTo('claude')} />
          <Button label={state.character === 'gemini' ? '● 哈基米猫娘' : '哈基米猫娘'} onPress={switchTo('gemini')} />
          <Button label={state.character === 'gpt' ? '● 白龙娘' : '白龙娘'} onPress={switchTo('gpt')} />
          <Button label={state.character === 'deepseek' ? '● DeepSeek 娘' : 'DeepSeek 娘'} onPress={switchTo('deepseek')} />
        </Box>

        <Box flexDirection="column" marginTop={1}>
          <Text dimColor>
            Session turns: {state.turns} · Tool calls: {state.toolCalls}
            {state.lastTool ? ` · Last tool: ${state.lastTool}` : ''}
          </Text>
        </Box>

        <Box flexDirection="row" gap={1} marginTop={1}>
          <Button
            label={state.soundEnabled ? 'Sound: On' : 'Sound: Off'}
            onPress={async () => {
              const nextSound = !state.soundEnabled
              await $.store.set('soundEnabled', nextSound)
              await update($, companionAtom, prev => ({ ...prev, soundEnabled: nextSound }))
              await applyLook($, state.character, nextSound)
            }}
          />
          <Button
            label={state.bandHidden ? 'Prompt Bar: Hidden' : 'Prompt Bar: Visible'}
            onPress={async () => {
              const nextHidden = !state.bandHidden
              await $.store.set('bandHidden', nextHidden)
              await update($, companionAtom, prev => ({ ...prev, bandHidden: nextHidden }))
            }}
          />
        </Box>
      </Box>
    )
  })
}
