import fs from 'node:fs'
import path from 'node:path'
import process from 'node:process'
import { fileURLToPath } from 'node:url'
import os from 'node:os'
import { findAbsolutePaths, lineText, localAddress } from './normalize.mjs'
import { allowedEmails, generatedFiles } from './plan.mjs'

const here = path.dirname(fileURLToPath(import.meta.url))
const repoRoot = path.resolve(here, '..', '..', '..', '..')
const read = (file, name) => new Function(`${fs.readFileSync(file, 'utf8')};return ${name}`)()
const terminal = read(path.join(repoRoot, 'src', 'data', 'terminalCommands.js'), 'terminalCommands')
const content = read(path.join(repoRoot, 'src', 'data', 'contentResponse.js'), 'contentResponse')

const COLORS = new Set([
  'black',
  'red',
  'green',
  'yellow',
  'blue',
  'magenta',
  'cyan',
  'white',
  'muted',
])
const KEYS = new Set(['text', 'color', 'background', 'bold', 'dim'])
const PLACEHOLDERS = new Set(['iso', 'epoch', 'isoFile', 'httpd', 'time', 'time24'])
const escape = (text) => text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
const identity = [os.userInfo().username, os.hostname()].filter((name) => name.length > 2)
const SECRETS = [
  /AIza[0-9A-Za-z_-]{20,}/,
  /gh[pousr]_[0-9A-Za-z]{20,}|github_pat_/,
  /sk-[A-Za-z0-9]{20,}/,
  /AKIA[0-9A-Z]{16}/,
  /-----BEGIN [A-Z ]*PRIVATE KEY/,
  /xox[bap]-/,
  /eyJ[A-Za-z0-9_-]{15,}\./,
  /Bearer [A-Za-z0-9._-]{12,}/,
  /(?:password|passwd|secret|token|api[_-]?key)\s*[:=]\s*['"]?[A-Za-z0-9/+_-]{12,}/i,
]
const MARKUP = /<script|javascript:|\bon\w+\s*=|<iframe|<object|<embed/i
const MAC = /\b[0-9a-f]{2}(?::[0-9a-f]{2}){5}\b/i
const EMAIL = /[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[a-z]{2,}/g
const HOME = /\/home\/(?!user\b)[\w.-]+\/|\/Users\/[\w.-]+\/|[A-Za-z]:\\Users\\/

const errors = []
const warnings = []
const fail = (app, input, message) => errors.push(`${app}${input ? ` › ${input}` : ''}: ${message}`)

const files = (app) => {
  const found = new Set()
  const walk = (node, prefix) => {
    const here = prefix ? `${prefix}/${node.name}` : node.name
    found.add(here)
    ;(node.folder_content ?? []).forEach((child) => walk(child, here))
  }
  ;(app.folder_content.folder_content ?? []).forEach((child) => walk(child, ''))
  return found
}

const tokens = (input) => {
  const words = input.split(/\s+/).map((token) => token.replace(/^['"]|['"]$/g, ''))
  return words.filter(
    (token, index) => token && !token.startsWith('-') && words[index - 1] !== '-m',
  )
}

const looksLikeFile = (token) =>
  /^\.{0,2}[\\/]?[\w@.-]+([\\/][\w@.-]+)*\.[A-Za-z0-9]+$/.test(token) &&
  !/^\d+(\.\d+)+$/.test(token)

const apps = new Map(content.map((app) => [app.name, files(app)]))
const names = [...apps.keys()]

for (const app of terminal) {
  const tree = apps.get(app.application)
  if (!tree) {
    fail(app.application, '', 'no folder with this name in contentResponse.js')
    continue
  }
  const seen = new Set()
  const defaults = app.commands.filter((command) => command.default).length
  const dialogs = app.commands.filter((command) =>
    command.instructions?.includes('showOutputDialog = true'),
  ).length
  if (defaults > 1) fail(app.application, '', `${defaults} commands are marked default`)
  if (app.outputDialog && !dialogs)
    fail(app.application, '', 'outputDialog is set but no command shows it')
  if (!app.commands.length) fail(app.application, '', 'no commands')
  for (const command of app.commands) {
    const { input } = command
    if (seen.has(input)) fail(app.application, input, 'duplicate command')
    seen.add(input)
    if (!command.description) fail(app.application, input, 'missing description')
    if (findAbsolutePaths([input]).length)
      fail(app.application, input, 'absolute path in the command')
    if (/(^|[\s'"=])\.\.[\\/]/.test(input))
      fail(app.application, input, 'path leaves the application folder')
    for (const other of names) {
      if (new RegExp(`(^|[\\s'"=])${other}[\\\\/]`).test(input))
        fail(app.application, input, `path starts at the repository root (${other}/)`)
    }
    for (const token of tokens(input).filter(looksLikeFile)) {
      const relative = token.replace(/^\.[\\/]/, '').replaceAll('\\', '/')
      const known = tree.has(relative) || generatedFiles.some((pattern) => pattern.test(relative))
      if (!known)
        warnings.push(`${app.application} › ${input}: "${token}" is not in the application's files`)
    }
    if (!command.output.length) warnings.push(`${app.application} › ${input}: empty output`)
    for (const line of command.output) {
      if (typeof line !== 'string' && !Array.isArray(line))
        fail(app.application, input, 'output line is neither text nor segments')
      const text = typeof line === 'string' ? line : lineText(line)
      if (text.includes('\r') || text.includes('\u001b'))
        fail(app.application, input, 'control character in output')
      for (const match of text.matchAll(/\{\{(\w+)\}\}/g))
        if (!PLACEHOLDERS.has(match[1]))
          fail(app.application, input, `unknown placeholder ${match[0]}`)
      if (Array.isArray(line)) {
        for (const part of line) {
          const unknown = Object.keys(part).filter((key) => !KEYS.has(key))
          if (
            unknown.length ||
            (part.color && !COLORS.has(part.color)) ||
            (part.background && !COLORS.has(part.background))
          ) {
            fail(app.application, input, `invalid segment ${JSON.stringify(part)}`)
          }
        }
      }
    }
    const texts = [
      input,
      ...command.output.map((line) => (typeof line === 'string' ? line : lineText(line))),
    ]
    for (const text of texts) privacy(app.application, input, text)
    for (const text of findAbsolutePaths(command.output))
      fail(app.application, input, `absolute path in output: ${text.trim()}`)
  }
}

function privacy(app, input, text) {
  if (SECRETS.some((pattern) => pattern.test(text)))
    fail(app, input, 'looks like a secret or token')
  if (MARKUP.test(text)) fail(app, input, 'contains script or markup that could be injected')
  if (MAC.test(text)) fail(app, input, 'contains a MAC address')
  if (HOME.test(text)) fail(app, input, 'contains a home folder path')
  for (const match of text.matchAll(localAddress)) {
    if (!/-p\s*$/.test(text.slice(0, match.index)))
      fail(app, input, `local address ${match[0]} (use localhost)`)
  }
  for (const email of text.match(EMAIL) ?? []) {
    if (!allowedEmails.includes(email)) fail(app, input, `unlisted email address ${email}`)
  }
  for (const name of identity) {
    if (new RegExp(`(?<![\\w.])${escape(name)}(?![\\w.])`, 'i').test(text))
      fail(app, input, "contains this machine's user or host name")
  }
}

const unlisted = names.filter((name) => !terminal.some((app) => app.application === name))
const raw = fs.readFileSync(path.join(repoRoot, 'src', 'data', 'terminalCommands.js'), 'utf8')
if (raw.includes('\r')) errors.push('terminalCommands.js has CRLF line endings')

console.log(
  `${terminal.length} applications, ${terminal.reduce((total, app) => total + app.commands.length, 0)} commands`,
)
console.log(
  `Applications without commands (not listed in the app): ${unlisted.join(', ') || 'none'}`,
)
warnings.forEach((warning) => console.log(`warning: ${warning}`))
errors.forEach((error) => console.log(`ERROR: ${error}`))
process.exitCode = errors.length ? 1 : 0
