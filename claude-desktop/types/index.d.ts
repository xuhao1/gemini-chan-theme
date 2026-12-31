export type CharacterId = 'claude' | 'gemini' | 'gpt' | 'deepseek'

export type CompanionMood = 'welcome' | 'idle' | 'listening' | 'working' | 'done' | 'error'

export type CompanionState = {
  character: CharacterId
  mood: CompanionMood
  soundEnabled: boolean
  statusText: string
  turns: number
  toolCalls: number
  lastTool: string | null
  bandHidden: boolean
}

declare module 'claude-code' {
  interface PluginState {
    'hajimi-ai-theme': {
      companion: CompanionState
      pose: 'idle' | 'typing'
    }
  }
}
