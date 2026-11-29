declare module 'virtual:application-folders' {
  export const applications: import('./types').ApplicationEntry[]
}

declare module '*/data/profileResponse.js' {
  export const profileResponse: { readonly slug: string }
}

declare module '*/data/terminalCommands.js' {
  export type TerminalColor =
    'black' | 'red' | 'green' | 'yellow' | 'blue' | 'magenta' | 'cyan' | 'white' | 'muted'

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

  export const terminalCommands: { application: string; commands: TerminalCommand[] }[]
}
