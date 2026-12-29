import type { ThemeStyle } from 'claude-code'
import type { CharacterId } from '../types'

// Refined high-contrast conversation bubbles and tool rows over the frosted backdrop.
// Uses palette token names (bg-user-message, bg-assistant-message, border-accent, surface-1)
// so both Light and Dark modes stay crisp and readable (>= 7:1 contrast).
export const STYLES: Record<CharacterId, ThemeStyle> = {
  claude: {
    UserMessage: {
      backgroundColor: 'bg-user-message',
      color: 'text-user-message',
      borderColor: 'border-accent',
      borderWidth: 1,
      radius: [16, 16, 6, 16],
      paddingX: 16,
      paddingY: 12,
      shadow: { x: 0, y: 2, blur: 10, color: '#0000001c' },
    },
    AssistantMessage: {
      backgroundColor: 'bg-assistant-message',
      color: 'text-assistant-message',
      borderColor: 'border',
      borderWidth: 1,
      radius: [16, 16, 16, 6],
      paddingX: 16,
      paddingY: 12,
    },
    ToolUse: {
      backgroundColor: 'surface-1',
      borderColor: 'border',
      borderWidth: 1,
      radius: 10,
      paddingX: 10,
      paddingY: 6,
    },
  },
  gemini: {
    UserMessage: {
      backgroundColor: 'bg-user-message',
      color: 'text-user-message',
      borderColor: 'border-accent',
      borderWidth: 1,
      radius: [16, 16, 6, 16],
      paddingX: 16,
      paddingY: 12,
      shadow: { x: 0, y: 2, blur: 12, color: '#00000022' },
    },
    AssistantMessage: {
      backgroundColor: 'bg-assistant-message',
      color: 'text-assistant-message',
      borderColor: 'border',
      borderWidth: 1,
      radius: [16, 16, 16, 6],
      paddingX: 16,
      paddingY: 12,
    },
    ToolUse: {
      backgroundColor: 'surface-1',
      borderColor: 'border',
      borderWidth: 1,
      radius: 10,
      paddingX: 10,
      paddingY: 6,
    },
  },
  gpt: {
    UserMessage: {
      backgroundColor: 'bg-user-message',
      color: 'text-user-message',
      borderColor: 'border-accent',
      borderWidth: 1,
      radius: [16, 16, 6, 16],
      paddingX: 16,
      paddingY: 12,
      shadow: { x: 0, y: 2, blur: 12, color: '#0000001e' },
    },
    AssistantMessage: {
      backgroundColor: 'bg-assistant-message',
      color: 'text-assistant-message',
      borderColor: 'border',
      borderWidth: 1,
      radius: [16, 16, 16, 6],
      paddingX: 16,
      paddingY: 12,
    },
    ToolUse: {
      backgroundColor: 'surface-1',
      borderColor: 'border',
      borderWidth: 1,
      radius: 10,
      paddingX: 10,
      paddingY: 6,
    },
  },
  deepseek: {
    UserMessage: {
      backgroundColor: 'bg-user-message',
      color: 'text-user-message',
      borderColor: 'border-accent',
      borderWidth: 1,
      radius: [16, 16, 6, 16],
      paddingX: 16,
      paddingY: 12,
      shadow: { x: 0, y: 2, blur: 12, color: '#0000001e' },
    },
    AssistantMessage: {
      backgroundColor: 'bg-assistant-message',
      color: 'text-assistant-message',
      borderColor: 'border',
      borderWidth: 1,
      radius: [16, 16, 16, 6],
      paddingX: 16,
      paddingY: 12,
    },
    ToolUse: {
      backgroundColor: 'surface-1',
      borderColor: 'border',
      borderWidth: 1,
      radius: 10,
      paddingX: 10,
      paddingY: 6,
    },
  },
}
