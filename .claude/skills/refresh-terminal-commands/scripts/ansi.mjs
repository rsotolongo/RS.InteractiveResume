const ESC = String.fromCharCode(27)
const BEL = String.fromCharCode(7)
export const SGR_PATTERN = new RegExp(`${ESC}\\[([0-9;]*)m`, 'g')
const OTHER_CSI = new RegExp(`${ESC}\\[[0-9;?]*[A-HJKSTfhlsu]`, 'g')
const OSC = new RegExp(`${ESC}\\][^${BEL}${ESC}]*(?:${BEL}|${ESC}\\\\)`, 'g')
const COLORS = ['black', 'red', 'green', 'yellow', 'blue', 'magenta', 'cyan', 'white']

const indexed = (code) => {
  if (code < 8) return COLORS[code]
  if (code < 16) return code === 8 ? 'muted' : COLORS[code - 8]
  if (code >= 232) return code < 244 ? 'muted' : 'white'
  return 'white'
}

const apply = (style, params) => {
  const next = { ...style }
  for (let i = 0; i < params.length; i += 1) {
    const code = params[i]
    if (code === 0) Object.keys(next).forEach((key) => delete next[key])
    else if (code === 1) next.bold = true
    else if (code === 2) next.dim = true
    else if (code === 22) {
      delete next.bold
      delete next.dim
    } else if (code >= 30 && code <= 37) next.color = COLORS[code - 30]
    else if (code === 39) delete next.color
    else if (code >= 40 && code <= 47) next.background = COLORS[code - 40]
    else if (code === 49) delete next.background
    else if (code === 90) next.color = 'muted'
    else if (code >= 91 && code <= 97) next.color = COLORS[code - 90]
    else if (code >= 100 && code <= 107) next.background = COLORS[code - 100]
    else if ((code === 38 || code === 48) && params[i + 1] === 5) {
      next[code === 38 ? 'color' : 'background'] = indexed(params[i + 2])
      i += 2
    } else if ((code === 38 || code === 48) && params[i + 1] === 2) {
      i += 4
    }
  }
  return next
}

const styleKey = (style) => JSON.stringify([style.color, style.background, style.bold, style.dim])

const segmentsOf = (line) => {
  const parts = []
  let style = {}
  let last = 0
  for (const match of line.matchAll(SGR_PATTERN)) {
    push(parts, line.slice(last, match.index), style)
    style = apply(style, match[1] === '' ? [0] : match[1].split(';').map(Number))
    last = match.index + match[0].length
  }
  push(parts, line.slice(last), style)
  return parts
}

function push(parts, text, style) {
  if (text === '') return
  const previous = parts.at(-1)
  if (previous && styleKey(previous.style) === styleKey(style)) previous.text += text
  else parts.push({ text, style })
}

const toSegment = ({ text, style }) => {
  const segment = { text }
  if (style.color) segment.color = style.color
  if (style.background) segment.background = style.background
  if (style.bold) segment.bold = true
  if (style.dim) segment.dim = true
  return segment
}

const settle = (raw) => {
  const lastReturn = raw.lastIndexOf('\r')
  return lastReturn === -1 ? raw : raw.slice(lastReturn + 1)
}

export const toOutput = (stream) => {
  const lines = stream
    .replace(OSC, '')
    .replace(OTHER_CSI, '')
    .replace(/\r\n/g, '\n')
    .split('\n')
    .map(settle)
  while (lines.length && lines.at(-1).replace(SGR_PATTERN, '').trim() === '') lines.pop()
  while (lines.length && lines[0].replace(SGR_PATTERN, '').trim() === '') lines.shift()
  return lines.map((line) => {
    const parts = segmentsOf(line).map(toSegment)
    const plain = parts.every((part) => Object.keys(part).length === 1)
    return plain ? parts.map((part) => part.text).join('') : parts
  })
}
