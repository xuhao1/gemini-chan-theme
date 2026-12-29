import type { ThemeColors } from 'claude-code'

export type ColorRoles = {
  accent?: string
  danger?: string
  success?: string
  warning?: string
  pro?: string
}

export type GrayAnchors = {
  'surface-0': string
  'text-primary': string
  'surface-1'?: string
  'surface-2'?: string
  'surface-3'?: string
  'text-secondary'?: string
  'text-muted'?: string
}

export type GitColors = {
  added?: string
  removed?: string
  modified?: string
  merged?: string
  closed?: string
  conflicting?: string
  draft?: string
}

export type ModeDefinition = {
  gray?: { anchors: GrayAnchors }
  roles?: ColorRoles
  git?: GitColors
}

export type MakeColorsDefinition = {
  label: string
  roles?: ColorRoles
  light?: ModeDefinition
  dark?: ModeDefinition
  codeTheme?: { light?: string; dark?: string }
  only?: 'light' | 'dark'
  contrast?: 'more'
}

export declare function makeColors(def: MakeColorsDefinition): {
  theme: ThemeColors
  problems: string[]
}

export declare function checkColors(colors: ThemeColors): string[]
