import type { ThemeColors } from 'claude-code'
import type { CharacterId } from '../types'

import { makeColors } from './make-colors.js'

export type CharacterPaletteBundle = {
  id: CharacterId
  name: string
  cnName: string
  badge: string
  tagline: string
  colors: ThemeColors
  problems: string[]
}

type HexColor = `#${string}`

function attachMessageColors(
  base: ThemeColors,
  lightMsg: Record<string, HexColor>,
  darkMsg: Record<string, HexColor>,
): ThemeColors {
  return {
    ...base,
    inputs: {
      light: { ...(base.inputs.light ?? {}), ...lightMsg },
      dark: { ...(base.inputs.dark ?? {}), ...darkMsg },
    },
  }
}

// 1. Claude-ojousama (Default for Claude Desktop): Candlelit Mahogany Library (Dark) & Sunlit European Library (Light)
const claudeBuilt = makeColors({
  label: 'Hajimi · Claude-ojousama',
  roles: {
    accent: '#d97736',
    danger: '#c84245',
    success: '#3b8b5b',
    warning: '#c9881d',
    pro: '#8a62c9',
  },
  codeTheme: {
    light: 'claude-light',
    dark: 'claude-dark',
  },
  light: {
    gray: {
      anchors: {
        'surface-0': '#f7f1e6',
        'surface-1': '#fbf7ef',
        'surface-2': '#fffcf6',
        'text-primary': '#261d17',
        'text-secondary': '#534337',
        'text-muted': '#6c5a4c',
      },
    },
    git: {
      added: '#2e7d4f',
      removed: '#c03c3f',
      modified: '#b87616',
    },
  },
  dark: {
    gray: {
      anchors: {
        'surface-0': '#181311',
        'surface-1': '#211a16',
        'surface-2': '#2a211c',
        'surface-3': '#312721',
        'text-primary': '#f4eadc',
        'text-secondary': '#d6c6b3',
        'text-muted': '#b39f89',
      },
    },
    git: {
      added: '#58c484',
      removed: '#f07178',
      modified: '#f2b866',
    },
  },
})

// 2. Gemini-chan: Starlight Observatory (Dark) & Sunlit Conservatory (Light)
const geminiBuilt = makeColors({
  label: 'Hajimi · Gemini-chan',
  roles: {
    accent: '#6f66e8',
    danger: '#d14968',
    success: '#2d9372',
    warning: '#c98a22',
    pro: '#9665e8',
  },
  codeTheme: {
    light: 'catppuccin-latte',
    dark: 'tokyo-night',
  },
  light: {
    gray: {
      anchors: {
        'surface-0': '#edf1fb',
        'surface-1': '#f5f8fe',
        'surface-2': '#fcfdff',
        'text-primary': '#1b213d',
        'text-secondary': '#454e73',
        'text-muted': '#5c668d',
      },
    },
    git: {
      added: '#227e62',
      removed: '#c53f5e',
      modified: '#b67a19',
    },
  },
  dark: {
    gray: {
      anchors: {
        'surface-0': '#0f1221',
        'surface-1': '#161a30',
        'surface-2': '#1e2340',
        'surface-3': '#252b4c',
        'text-primary': '#ebf0ff',
        'text-secondary': '#c5cff0',
        'text-muted': '#9ca9d6',
      },
    },
    git: {
      added: '#54d4a8',
      removed: '#ff7b9c',
      modified: '#ffd166',
    },
  },
})

// 3. White-Dragon GPT-chan: Celestial Cloud Pavilion (Dark) & Cloud-Marble Terrace (Light)
const gptBuilt = makeColors({
  label: 'Hajimi · White-Dragon GPT',
  roles: {
    accent: '#189e7c',
    danger: '#cc485f',
    success: '#26946c',
    warning: '#bf881f',
    pro: '#4c84d6',
  },
  codeTheme: {
    light: 'catppuccin-latte',
    dark: 'tokyo-night',
  },
  light: {
    gray: {
      anchors: {
        'surface-0': '#edf6f4',
        'surface-1': '#f5fbfa',
        'surface-2': '#fcfffe',
        'text-primary': '#162629',
        'text-secondary': '#3f565a',
        'text-muted': '#556e73',
      },
    },
    git: {
      added: '#1e805e',
      removed: '#c24056',
      modified: '#ad7a18',
    },
  },
  dark: {
    gray: {
      anchors: {
        'surface-0': '#0d161c',
        'surface-1': '#132028',
        'surface-2': '#1a2b35',
        'surface-3': '#213541',
        'text-primary': '#e8f6f4',
        'text-secondary': '#c0dbd8',
        'text-muted': '#96b9b6',
      },
    },
    git: {
      added: '#4ce0b8',
      removed: '#ff758f',
      modified: '#f2ca68',
    },
  },
})

// 4. DeepSeek-chan: Moonlit Marine Observatory (Dark) & Sunlit Ocean Window (Light)
const deepseekBuilt = makeColors({
  label: 'Hajimi · DeepSeek-chan',
  roles: {
    accent: '#1f78d8',
    danger: '#cc485f',
    success: '#1f8f78',
    warning: '#bf881f',
    pro: '#5a66e6',
  },
  codeTheme: {
    light: 'catppuccin-latte',
    dark: 'tokyo-night',
  },
  light: {
    gray: {
      anchors: {
        'surface-0': '#edf4fd',
        'surface-1': '#f5f9ff',
        'surface-2': '#fcfdff',
        'text-primary': '#16233d',
        'text-secondary': '#3f5273',
        'text-muted': '#54688c',
      },
    },
    git: {
      added: '#1e7f68',
      removed: '#c24056',
      modified: '#ad7a18',
    },
  },
  dark: {
    gray: {
      anchors: {
        'surface-0': '#0c1428',
        'surface-1': '#121c35',
        'surface-2': '#1a2745',
        'surface-3': '#223256',
        'text-primary': '#e8f1ff',
        'text-secondary': '#c0d3f0',
        'text-muted': '#95aed4',
      },
    },
    git: {
      added: '#4cd9c0',
      removed: '#ff758f',
      modified: '#f2ca68',
    },
  },
})

export const PALETTES: Record<CharacterId, CharacterPaletteBundle> = {
  claude: {
    id: 'claude',
    name: 'Claude-ojousama',
    cnName: '克劳德大小姐',
    badge: '☀ Claude',
    tagline: 'Candlelit Mahogany Library · Sunlit Classical Study',
    colors: attachMessageColors(
      claudeBuilt.theme,
      {
        'bg-user-message': '#f3e7d5',
        'text-user-message': '#261d17',
        'bg-assistant-message': '#fffdf8',
        'text-assistant-message': '#261d17',
      },
      {
        'bg-user-message': '#2c211b',
        'text-user-message': '#f5ebdd',
        'bg-assistant-message': '#201916',
        'text-assistant-message': '#f4eadc',
      },
    ),
    problems: claudeBuilt.problems,
  },
  gemini: {
    id: 'gemini',
    name: 'Gemini-chan',
    cnName: '哈基米猫娘',
    badge: '✦ Gemini',
    tagline: 'Starlight Observatory · Sunlit Conservatory',
    colors: attachMessageColors(
      geminiBuilt.theme,
      {
        'bg-user-message': '#e5ebfb',
        'text-user-message': '#1b213d',
        'bg-assistant-message': '#fafcff',
        'text-assistant-message': '#1b213d',
      },
      {
        'bg-user-message': '#1d2342',
        'text-user-message': '#eef2ff',
        'bg-assistant-message': '#15192e',
        'text-assistant-message': '#ebf0ff',
      },
    ),
    problems: geminiBuilt.problems,
  },
  gpt: {
    id: 'gpt',
    name: 'White-Dragon GPT-chan',
    cnName: '白龙娘',
    badge: '✦ GPT',
    tagline: 'Celestial Cloud Pavilion · Porcelain Aurora Terrace',
    colors: attachMessageColors(
      gptBuilt.theme,
      {
        'bg-user-message': '#dff2ee',
        'text-user-message': '#162629',
        'bg-assistant-message': '#f9fefd',
        'text-assistant-message': '#162629',
      },
      {
        'bg-user-message': '#172a33',
        'text-user-message': '#eaf8f6',
        'bg-assistant-message': '#111e26',
        'text-assistant-message': '#e8f6f4',
      },
    ),
    problems: gptBuilt.problems,
  },
  deepseek: {
    id: 'deepseek',
    name: 'DeepSeek-chan',
    cnName: 'DeepSeek 娘',
    badge: '✦ DS',
    tagline: 'Moonlit Marine Observatory · Sunlit Ocean Window',
    colors: attachMessageColors(
      deepseekBuilt.theme,
      {
        'bg-user-message': '#dde9fa',
        'text-user-message': '#16233d',
        'bg-assistant-message': '#f9fbff',
        'text-assistant-message': '#16233d',
      },
      {
        'bg-user-message': '#182645',
        'text-user-message': '#eaf2ff',
        'bg-assistant-message': '#101a31',
        'text-assistant-message': '#e8f1ff',
      },
    ),
    problems: deepseekBuilt.problems,
  },
}
