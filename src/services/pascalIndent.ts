type FrameKind = 'block' | 'case' | 'try' | 'repeat' | 'type' | 'section' | 'routine'

interface Frame {
  kind: FrameKind
  base: number
  body: number
  saved: number
  begun: boolean
  endsAtSemicolon: boolean
}

interface State {
  frames: Frame[]
  hang: number
  continued: boolean
  parens: number
  inImplementation: boolean
  brace: boolean
  star: boolean
  commentPad: string
}

const sectionWords = new Set(['uses', 'type', 'const', 'var', 'resourcestring', 'threadvar'])
const routineWords = new Set(['procedure', 'function', 'constructor', 'destructor', 'operator'])
const visibilityWords = new Set([
  'private',
  'protected',
  'public',
  'published',
  'automated',
  'strict',
])
const sectionEnders = new Set([
  ...sectionWords,
  ...routineWords,
  'begin',
  'end',
  'asm',
  'implementation',
  'interface',
  'initialization',
  'finalization',
])
const hangingWords = new Set(['then', 'else', 'do'])
const wordPattern = /[A-Za-z_][A-Za-z0-9_]*/g
const tokenPattern = /[A-Za-z_][A-Za-z0-9_]*|[()[\]]/g
const operatorEnd = /(?::=|[+*/=<>-]|\b(?:and|or|xor))$/i
const operatorStart = /^(?:and|or|xor)\b|^[+*/]/i
const caseLabelEnd = /[^:]:$/

const newState = (): State => ({
  frames: [],
  hang: 0,
  continued: false,
  parens: 0,
  inImplementation: true,
  brace: false,
  star: false,
  commentPad: '',
})

const frame = (kind: FrameKind, base: number, saved = 0): Frame => ({
  kind,
  base,
  body: base + 1,
  saved,
  begun: false,
  endsAtSemicolon: false,
})

const top = (state: State) => state.frames.at(-1)

function scanLine(line: string, state: State): string {
  let code = ''

  for (let i = 0; i < line.length; i++) {
    const char = line[i]
    if (state.brace) {
      if (char === '}') state.brace = false
    } else if (state.star) {
      if (line.startsWith('*)', i)) {
        state.star = false
        i++
      }
    } else if (char === "'") {
      const quoted = /^'(?:[^']|'')*'?/.exec(line.slice(i))
      code += "''"
      i += (quoted?.[0].length ?? 1) - 1
    } else if (char === '{') {
      state.brace = true
      code += ' '
    } else if (line.startsWith('(*', i)) {
      state.star = true
      code += ' '
      i++
    } else if (line.startsWith('//', i)) {
      break
    } else {
      code += char
    }
  }
  return code.trim()
}

function leadWord(code: string): string {
  const words = code.match(wordPattern) ?? []
  const first = /^[A-Za-z_]/.test(code) ? (words[0] ?? '').toLowerCase() : ''
  const next = (words[1] ?? '').toLowerCase()
  return first === 'class' && routineWords.has(next) ? next : first
}

function popSections(state: State, lead: string) {
  while (top(state)?.kind === 'section' && sectionEnders.has(lead)) state.frames.pop()
}

function canDeclare(state: State): boolean {
  const current = top(state)
  return !current || (current.kind === 'routine' && !current.begun)
}

function closerLevel(state: State, code: string, lead: string): number | null {
  const current = top(state)
  let level: number | null = null

  if (current) {
    const closesBlock = lead === 'end' && current.kind !== 'routine'
    const closesTry = (lead === 'finally' || lead === 'except') && current.kind === 'try'
    const closesRepeat = lead === 'until' && current.kind === 'repeat'
    const caseElse = lead === 'else' && current.kind === 'case'
    const visibility = visibilityWords.has(lead) && current.kind === 'type'
    if (closesBlock || closesTry || closesRepeat || caseElse || visibility) level = current.base
  }
  if (lead === 'end' && /^end\s*\./i.test(code)) level = current?.base ?? 0
  return level
}

function startLevel(state: State, code: string, lead: string, hang: number): number {
  const current = top(state)
  const closer = closerLevel(state, code, lead)
  let level: number

  if (closer !== null) {
    level = closer
  } else if (lead === 'begin' && current?.kind === 'routine' && !current.begun) {
    level = current.base
  } else if (lead === 'begin') {
    level = bodyLevel(state)
  } else if (sectionWords.has(lead) && canDeclare(state)) {
    level = current?.base ?? 0
  } else if (routineWords.has(lead) && canDeclare(state)) {
    level = current ? current.base + 1 : 0
  } else {
    const closing = code.startsWith(')') || code.startsWith(']') ? 1 : 0
    const extra = state.parens - closing + (state.continued || operatorStart.test(code) ? 1 : 0)
    level = bodyLevel(state) + hang + extra
  }
  return level
}

function bodyLevel(state: State): number {
  const current = top(state)
  let level = 0
  if (current) level = current.kind === 'routine' ? current.base : current.body
  return level
}

function previousWord(code: string, index: number): string {
  const before = code.slice(0, index).trimEnd()
  return (/[A-Za-z_][A-Za-z0-9_]*$/.exec(before)?.[0] ?? '').toLowerCase()
}

function opensType(code: string, index: number, word: string): boolean {
  const before = code.slice(0, index).trimEnd()
  const after = code.slice(index + word.length)
  const inTypePosition =
    before.endsWith('=') || before.endsWith(':') || previousWord(code, index) === 'packed'
  const forward = /^\s*(?:\([^)]*\))?\s*;/.test(after) || /^\s+of\b/i.test(after)
  return inTypePosition && !forward
}

function popFrame(state: State) {
  const closed = state.frames.pop()
  if (closed) state.hang = closed.saved
  const owner = top(state)
  if (closed?.kind === 'block' && owner?.kind === 'routine' && owner.begun) {
    state.frames.pop()
    state.hang = 0
  }
}

function openWord(
  state: State,
  word: string,
  code: string,
  index: number,
  level: number,
  hang: number,
) {
  const current = top(state)
  const push = (kind: FrameKind) => {
    state.frames.push(frame(kind, level, hang))
    state.hang = 0
  }

  if (word === 'begin' || word === 'asm') {
    if (current?.kind === 'routine' && !current.begun) current.begun = true
    push('block')
  } else if (word === 'case' && current?.kind !== 'type') {
    push('case')
  } else if (word === 'try' || word === 'repeat') {
    push(word)
  } else if (['record', 'class', 'object', 'interface'].includes(word)) {
    if (opensType(code, index, word)) push('type')
  }
}

function applyTokens(state: State, code: string, level: number, hang: number): boolean {
  let popped = false

  for (const match of code.matchAll(tokenPattern)) {
    const token = match[0]
    const index = match.index
    if (token === '(' || token === '[') {
      state.parens++
    } else if (token === ')' || token === ']') {
      state.parens = Math.max(0, state.parens - 1)
    } else if (state.parens === 0 && code[index - 1] !== '.') {
      const word = token.toLowerCase()
      if (word === 'end' && top(state)) {
        popFrame(state)
        popped = true
      } else if (word === 'until' && top(state)?.kind === 'repeat') {
        popFrame(state)
        popped = true
      } else {
        openWord(state, word, code, index, level, hang)
      }
    }
  }
  return popped
}

function openDeclaration(state: State, code: string, lead: string, level: number) {
  if (sectionWords.has(lead) && canDeclare(state)) {
    const section = frame('section', level)
    section.endsAtSemicolon = lead === 'uses'
    state.frames.push(section)
  } else if (
    routineWords.has(lead) &&
    canDeclare(state) &&
    state.inImplementation &&
    !/\b(?:forward|external)\b/i.test(code)
  ) {
    state.frames.push(frame('routine', level))
  }
}

function resetUnit(state: State, lead: string, code: string): boolean {
  const unitLevel = ['unit', 'program', 'library', 'implementation'].includes(lead)
  const interfaceKeyword = lead === 'interface' && !code.includes('=') && state.frames.length === 0
  const initialization = lead === 'initialization' || lead === 'finalization'
  if (unitLevel || interfaceKeyword || initialization) {
    state.frames = initialization ? [frame('block', 0)] : []
    state.parens = 0
    state.hang = 0
    state.continued = false
    if (lead === 'unit' || interfaceKeyword) state.inImplementation = false
    if (lead === 'program' || lead === 'library' || lead === 'implementation') {
      state.inImplementation = true
    }
  }
  return unitLevel || interfaceKeyword || initialization
}

function lastWord(code: string): string {
  return (/[A-Za-z_][A-Za-z0-9_]*$/.exec(code)?.[0] ?? '').toLowerCase()
}

function finishLine(state: State, code: string, lead: string, hang: number, popped: boolean) {
  const current = top(state)
  const semicolon = code.endsWith(';') && state.parens === 0
  const last = lastWord(code)
  const caseElse = lead === 'else' && current?.kind === 'case'

  if (semicolon) {
    state.hang = 0
    state.continued = false
    if (current?.kind === 'section' && current.endsAtSemicolon) state.frames.pop()
  } else if (hangingWords.has(last) && !caseElse) {
    const reference = popped ? Math.max(0, state.hang - (last === 'else' ? 1 : 0)) : hang
    state.hang = reference + 1
  } else if (current?.kind === 'case' && state.parens === 0 && caseLabelEnd.test(code)) {
    state.hang = 1
  }
  if (!semicolon) {
    state.continued = state.parens === 0 && operatorEnd.test(code)
  }
}

function indentLine(code: string, state: State, unit: string): string {
  const lead = leadWord(code)
  let level: number
  let hang = state.hang

  if (resetUnit(state, lead, code)) {
    level = 0
    hang = 0
  } else {
    popSections(state, lead)
    if (lead === 'begin') hang = 0
    if (lead === 'else' && top(state)?.kind !== 'case') hang = Math.max(0, hang - 1)
    level = startLevel(state, code, lead, hang)
    openDeclaration(state, code, lead, level)
  }
  const popped = applyTokens(state, code, level, hang)
  finishLine(state, code, lead, hang, popped)
  return unit.repeat(level)
}

export function indentPascal(lines: string[], unit: string): string[] {
  const state = newState()

  return lines.map((raw) => {
    const line = raw.trim()
    if (!line) return ''

    const wasComment = state.brace || state.star
    const code = scanLine(line, state)
    let pad: string
    if (wasComment) {
      pad = state.commentPad + ' '
    } else if (!code) {
      pad = line.startsWith('{$') ? '' : unit.repeat(bodyLevel(state) + state.hang)
    } else {
      pad = indentLine(code, state, unit)
    }
    if (state.brace || state.star) state.commentPad = wasComment ? state.commentPad : pad
    return pad + line
  })
}
