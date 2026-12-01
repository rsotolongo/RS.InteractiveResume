declare module 'virtual:application-folders' {
  export const applications: import('./types').ApplicationEntry[]
}

declare module '*/data/profileResponse.en.js' {
  export const profileResponse: { readonly slug: string }
}

declare module '*/data/profileResponse.es.js' {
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

  export interface TerminalApplication {
    application: string
    name?: string
    locales?: string[]
    commands: TerminalCommand[]
  }

  export const terminalCommands: TerminalApplication[]
}
