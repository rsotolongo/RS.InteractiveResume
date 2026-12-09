import type { TerminalOutputLine } from '../data/terminalCommands.js'

const pad = (value: number) => String(value).padStart(2, '0')

const DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']

const httpd = (now: Date) =>
  `${DAYS[now.getUTCDay()]} ${MONTHS[now.getUTCMonth()]} ${pad(now.getUTCDate())} ` +
  `${[now.getUTCHours(), now.getUTCMinutes(), now.getUTCSeconds()].map(pad).join(':')}.` +
  `${String(now.getUTCMilliseconds()).padStart(3, '0')}000 ${now.getUTCFullYear()}`

const clock = (now: Date): Record<string, string> => ({
  iso: now.toISOString(),
  epoch: String(now.getTime()),
  isoFile: now.toISOString().replaceAll(/[:.]/g, '_'),
  httpd: httpd(now),
  time: `${now.getHours() % 12 || 12}:${pad(now.getMinutes())}:${pad(now.getSeconds())} ${now.getHours() < 12 ? 'AM' : 'PM'}`,
  time24: [now.getHours(), now.getMinutes(), now.getSeconds()].map(pad).join(':'),
})

function fill(text: string, values: Record<string, string>): string {
  return text.replace(/\{\{(\w+)\}\}/g, (token, name: string) => values[name] ?? token)
}

export function resolveOutput(output: TerminalOutputLine[], now: Date): TerminalOutputLine[] {
  const values = clock(now)
  return output.map((line) =>
    typeof line === 'string'
      ? fill(line, values)
      : line.map((segment) => ({ ...segment, text: fill(segment.text, values) })),
  )
}
