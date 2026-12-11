import { indentPascal } from './pascalIndent'

type Family = 'braces' | 'tags' | 'pascal'

interface Rules {
  family: Family
  unit: string
  hashComments?: boolean
  continuation?: boolean
  hang?: boolean
  voidElements?: boolean
  flushEmbedded?: boolean
}

const braces = (unit: string, extra: Partial<Rules> = {}): Rules => ({
  family: 'braces',
  unit,
  continuation: true,
  ...extra,
})
const tags = (unit: string, extra: Partial<Rules> = {}): Rules => ({
  family: 'tags',
  unit,
  ...extra,
})

const pascal = (unit: string): Rules => ({ family: 'pascal', unit })

const rulesByExtension: Record<string, Rules> = {
  php: braces('    ', { hashComments: true }),
  cs: braces('    '),
  ts: braces('  ', { hang: true }),
  js: braces('  ', { hang: true }),
  mjs: braces('  ', { hang: true }),
  css: braces('  ', { continuation: false }),
  json: braces('  ', { continuation: false }),
  lock: braces('  ', { continuation: false }),
  caddyfile: braces('	', { hashComments: true, continuation: false }),
  local: braces('	', { hashComments: true, continuation: false }),
  tf: braces('  ', { hashComments: true, continuation: false }),
  hcl: braces('  ', { hashComments: true, continuation: false }),
  pas: pascal('  '),
  pp: pascal('  '),
  inc: pascal('  '),
  lpr: pascal('  '),
  dpr: pascal('  '),
  xml: tags('  '),
  csproj: tags('  '),
  props: tags('  '),
  slnx: tags('  '),
  conf: tags('    '),
  htaccess: tags('    '),
  prettierrc: braces('  ', { continuation: false }),
  html: tags('  ', { voidElements: true }),
  vue: tags('  ', { voidElements: true, flushEmbedded: true }),
}

const rulesByName: Record<string, Rules> = {
  'composer.json': braces('    ', { continuation: false }),
  'composer.lock': braces('    ', { continuation: false }),
}

const embeddedRules = braces('  ', { continuation: false })

const voidElements = new Set(['meta', 'link', 'br', 'hr', 'img', 'input', 'source', 'base'])
const hangingEnd = /(?:[^=!<>]=|=>)$/
const continuationStart = /^(?:\?->|->|\?\?|&&|\|\||\? |: |\. |\.[A-Za-z_])/

interface BraceState {
  comment: boolean
  template: boolean
  chainFrom: number | null
  chainSettled: boolean
  hanging: boolean
  chainHung: boolean
  levels: number[]
}

interface TagState {
  comment: boolean
  declaration: boolean
  openName: string | null
  quote: string
  embedded: string | null
  braces: BraceState
}

interface BraceScan {
  leading: number
  startsInComment: boolean
}

const newBraceState = (): BraceState => ({
  comment: false,
  template: false,
  chainFrom: null,
  chainSettled: false,
  hanging: false,
  chainHung: false,
  levels: [],
})

const depthOf = (state: BraceState) => state.levels.reduce((sum, level) => sum + level, 0)

function scanBraceLine(line: string, rules: Rules, state: BraceState): BraceScan {
  const startsInComment = state.comment
  const opened: boolean[] = []
  let leading = 0
  let dropped = false
  let code = false
  let quote = state.template ? '`' : ''

  for (let i = 0; i < line.length; i++) {
    const char = line[i]
    if (state.comment) {
      if (line.startsWith('*/', i)) {
        state.comment = false
        i++
      }
    } else if (quote) {
      if (char === '\\') i++
      else if (char === quote) quote = ''
    } else if (line.startsWith('/*', i)) {
      state.comment = true
      i++
    } else if (
      line.startsWith('//', i) ||
      (rules.hashComments && char === '#' && line[i + 1] !== '[')
    ) {
      break
    } else if (char === '"' || char === "'" || char === '`') {
      quote = char
      code = true
    } else if ('{[('.includes(char)) {
      const level = opened.includes(true) ? 0 : 1
      state.levels.push(level)
      opened.push(level === 1)
      code = true
    } else if ('}])'.includes(char)) {
      const level = state.levels.pop() ?? 0
      opened.pop()
      if (!code && !dropped) leading += level
      if (!code && level === 1) dropped = true
    } else if (char.trim() && !',;'.includes(char)) {
      code = true
    }
  }

  state.template = quote === '`'
  return { leading, startsInComment }
}

function indentBraceLines(lines: string[], rules: Rules): string[] {
  const state = newBraceState()

  return lines.map((raw) => {
    const line = raw.trim()
    if (!line) return ''

    const continues = rules.continuation && !state.comment && continuationStart.test(line)
    if (state.chainSettled && !continues) state.chainFrom = null
    state.chainSettled = false
    const before = depthOf(state)
    const hung = state.hanging
    state.hanging = false
    if ((continues || hung) && state.chainFrom === null) {
      state.chainFrom = before
      state.chainHung = hung
    }

    const scan = scanBraceLine(line, rules, state)
    const chain = state.chainFrom === null ? 0 : 1
    const nested = continues && state.chainHung ? 1 : 0
    const level = Math.max(0, before - scan.leading) + chain + nested
    const flush = !rules.hashComments && !scan.startsInComment && line.startsWith('#')
    const pad = flush
      ? ''
      : rules.unit.repeat(level) + (scan.startsInComment && line.startsWith('*') ? ' ' : '')
    state.chainSettled = state.chainFrom !== null && depthOf(state) <= state.chainFrom
    state.hanging = !!rules.hang && hangingEnd.test(line) && depthOf(state) <= before
    return pad + line
  })
}

const tagToken = /<!--|-->|<\?|\?>|<!|<\/[^\s>]+\s*>|<[A-Za-z_][^\s>/]*|\/>|>|"|'/g

function scanTagLine(
  line: string,
  rules: Rules,
  state: TagState,
  depth: number,
): { depth: number; closing: number } {
  const startsInTag = state.openName !== null
  const closing = line.startsWith('</') || (startsInTag && /^\/?>/.test(line)) ? 1 : 0
  let next = depth

  for (const match of line.matchAll(tagToken)) {
    const token = match[0]
    if (state.comment) {
      if (token === '-->') state.comment = false
    } else if (state.quote) {
      if (token === state.quote) state.quote = ''
    } else if (state.declaration) {
      if (token === '?>' || token === '>') state.declaration = false
    } else if (state.openName !== null) {
      if (token === '"' || token === "'") state.quote = token
      else if (token === '/>') {
        next--
        state.openName = null
      } else if (token === '>') {
        const name = state.openName
        if (rules.voidElements && voidElements.has(name)) next--
        else if (name === 'script' || name === 'style') state.embedded = name
        state.openName = null
      }
    } else if (token === '<!--') state.comment = true
    else if (token === '<?' || token === '<!') state.declaration = true
    else if (token.startsWith('</')) next--
    else if (token.startsWith('<')) {
      state.openName = token.slice(1).toLowerCase()
      next++
    }
  }
  return { depth: Math.max(0, next), closing }
}

function indentTagLines(lines: string[], rules: Rules): string[] {
  const state: TagState = {
    comment: false,
    declaration: false,
    openName: null,
    quote: '',
    embedded: null,
    braces: newBraceState(),
  }
  let depth = 0

  return lines.map((raw) => {
    const line = raw.trim()
    if (!line) return ''

    let pad: string
    if (state.embedded && !line.startsWith('</')) {
      const before = depthOf(state.braces)
      const scan = scanBraceLine(line, embeddedRules, state.braces)
      const base = rules.flushEmbedded ? 0 : depth
      pad =
        rules.unit.repeat(base + Math.max(0, before - scan.leading)) +
        (scan.startsInComment && line.startsWith('*') ? ' ' : '')
    } else {
      if (state.embedded) {
        state.embedded = null
        state.braces = newBraceState()
      }
      const scan = scanTagLine(line, rules, state, depth)
      pad = rules.unit.repeat(Math.max(0, depth - scan.closing))
      depth = scan.depth
    }
    return pad + line
  })
}

function indentByFamily(lines: string[], rules: Rules): string[] {
  let result: string[]
  if (rules.family === 'pascal') result = indentPascal(lines, rules.unit)
  else if (rules.family === 'braces') result = indentBraceLines(lines, rules)
  else result = indentTagLines(lines, rules)
  return result
}

export function reindent(fileName: string, content: string): string {
  const extension = fileName.toLowerCase().split('.').pop() ?? ''
  const name = fileName.toLowerCase()
  const rules =
    rulesByName[name] ??
    (Object.hasOwn(rulesByExtension, extension) ? rulesByExtension[extension] : undefined)
  const lines = content.split('\n')
  let result = content

  if (rules) {
    result = indentByFamily(lines, rules).join('\n')
  }
  return result
}
