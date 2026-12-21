import os from 'node:os'

const escapeRegExp = (text) => text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')

const variants = (path) => {
  const forward = path.replaceAll('\\', '/')
  return [
    ...new Set([path, forward, forward.replaceAll('/', '\\'), forward.replaceAll('/', '\\\\')]),
  ]
}

export const absolutePath =
  /(?:(?<![\w])[A-Za-z]:[\\/](?!\/)|\\\\\w|(?<![\w.:])\/(?:Users|home|root|tmp|var\/folders)\/)/

const NOISE = [
  /Re-optimizing dependencies/,
  /npm notice/,
  /Debugger attached/,
  /Waiting for the debugger/,
  /^\[notice\]/,
]

const relativize = (text, roots) => {
  let result = text
  for (const root of roots.flatMap(variants)) {
    const pattern = escapeRegExp(root)
    result = result
      .replace(new RegExp(`${pattern}[\\\\/]+`, 'gi'), '')
      .replace(new RegExp(`${pattern}(?![\\w.-])`, 'gi'), '.')
  }
  return result
}

const home = (text) =>
  text
    .replace(/(?<![\w.])(?<!:\/)\/home\/[\w.-]+\//g, '~/')
    .replace(/(?<![\w.])(?<!:\/)\/Users\/[\w.-]+\//g, '~/')
    .replace(/[A-Za-z]:[\\/]+Users[\\/]+[\w.-]+[\\/]+/g, '~/')

const clock = (text) => {
  const day = new Date().toISOString().slice(0, 10)
  const yesterday = new Date(Date.now() - 86400000).toISOString().slice(0, 10)
  return text
    .replace(
      new RegExp(`(?:${day}|${yesterday})T\\d{2}:\\d{2}:\\d{2}(?:\\.\\d+)?Z`, 'g'),
      '{{iso}}',
    )
    .replace(/("time":)\d{13}\b/g, '$1{{epoch}}')
}

export const localAddress =
  /(?<!-p )\b(?:127\.\d{1,3}\.\d{1,3}\.\d{1,3}|0\.0\.0\.0|10\.\d{1,3}\.\d{1,3}\.\d{1,3}|192\.168\.\d{1,3}\.\d{1,3}|172\.(?:1[6-9]|2\d|3[01])\.\d{1,3}\.\d{1,3})\b/g

const localhost = (text) => text.replace(localAddress, 'localhost')

const windowsPath = /[\w.@-]+(?:\\{1,2}[\w.@-]+)+\.[A-Za-z0-9]{1,6}\b/g

const forwardSlashes = (text) => text.replace(windowsPath, (path) => path.replace(/\\{1,2}/g, '/'))

const account = new RegExp(`(started by )${escapeRegExp(os.userInfo().username)}\\b`, 'gi')
const anonymize = (text) => text.replace(account, '$1user')

export const lineText = (line) =>
  typeof line === 'string' ? line : line.map((part) => part.text).join('')

const mapText = (line, change) =>
  typeof line === 'string'
    ? change(line)
    : line.map((part) => ({ ...part, text: change(part.text) }))

const markers = (line) => {
  if (typeof line === 'string') return line
  const at = line.findIndex((part) => part.text === 'ok' && part.color === 'green')
  const gap = line[at + 1]
  const index = line[at + 2]
  if (at === -1 || gap?.text !== ' ' || !index?.dim || !/^ \d+ $/.test(index.text)) return line
  return line.map((part, position) => {
    if (position === at) return { ...part, text: '✓' }
    if (position === at + 1) return { ...part, text: '  ' }
    return position === at + 2 ? { ...part, text: part.text.trimStart() } : part
  })
}

const startAt = (line) => {
  if (!/Start at\s+\d{1,2}:\d{2}:\d{2}/.test(lineText(line))) return line
  return mapText(line, (text) => text.replace(/\d{1,2}:\d{2}:\d{2}/, '{{time24}}'))
}

export const normalizeOutput = (output, roots) =>
  output
    .filter((line) => !NOISE.some((pattern) => pattern.test(lineText(line))))
    .map((line) =>
      startAt(
        markers(
          mapText(line, (text) =>
            anonymize(localhost(clock(home(forwardSlashes(relativize(text, roots)))))),
          ),
        ),
      ),
    )

export const findAbsolutePaths = (output) =>
  output.map(lineText).filter((text) => absolutePath.test(text))
