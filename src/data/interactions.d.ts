export type TerminalColor =
  | 'black' | 'red' | 'green' | 'yellow' | 'blue' | 'magenta' | 'cyan' | 'white' | 'muted'

export interface TerminalSegment {
  text: string
  color?: TerminalColor
  background?: TerminalColor
  bold?: true
  dim?: true
}

export type TerminalOutputLine = string | TerminalSegment[]

export interface TerminalCommand {
  input: string
  description: string
  output: TerminalOutputLine[]
  instructions?: string[]
}

export const interactions: { application: string; commands: TerminalCommand[] }[]
