const q = (value) => JSON.stringify(value)

const quote = (text) => (text.includes("'") ? q(text) : `'${text}'`)

const segment = (part) =>
  `{ ${Object.entries(part)
    .map(([key, value]) => `${key}: ${typeof value === 'string' ? q(value) : value}`)
    .join(', ')} }`

const outputLine = (line, pad) =>
  typeof line === 'string'
    ? `${pad}${q(line)},`
    : [`${pad}[`, ...line.map((part) => `${pad}    ${segment(part)},`), `${pad}],`].join('\n')

const value = (key, entry, pad) => {
  if (key === 'instructions') {
    return `[\n${entry.map((item) => `${pad}    ${q(item)},`).join('\n')}\n${pad}]`
  }
  if (Array.isArray(entry)) {
    return `[${entry.map(q).join(', ')}]`
  }
  if (key === 'outputDialog') {
    return quote(entry)
  }
  return typeof entry === 'string' ? q(entry) : entry
}

const properties = (pad, entries) =>
  entries.map(
    ([key, text], index) => `${pad}${key}: ${text}${index < entries.length - 1 ? ',' : ''}`,
  )

const command = (item) => {
  const pad = ' '.repeat(12)
  const inner = `${pad}    `
  const lines = item.output.map((line) => outputLine(line, `${inner}    `))
  const output = lines.length ? `[\n${lines.join('\n')}\n${inner}]` : '[]'
  const extras = Object.keys(item)
    .filter((key) => !['input', 'description', 'output'].includes(key))
    .map((key) => [key, value(key, item[key], inner)])
  const entries = [
    ['input', q(item.input)],
    ['description', q(item.description)],
    ['output', output],
    ...extras,
  ]
  return `${pad}{\n${properties(inner, entries).join('\n')}\n${pad}}`
}

const application = (app) => {
  const head = ['application', 'name', 'locales', 'downloadFormats', 'outputDialog']
    .filter((key) => app[key] !== undefined)
    .map((key) => [key, value(key, app[key], '        ')])
  const commands = `[\n${app.commands.map(command).join(',\n')}\n        ]`
  return `    {\n${properties('        ', [...head, ['commands', commands]]).join('\n')}\n    }`
}

export const serialize = (apps) =>
  `const terminalCommands = [\n${apps.map(application).join(',\n')}\n]\n`
