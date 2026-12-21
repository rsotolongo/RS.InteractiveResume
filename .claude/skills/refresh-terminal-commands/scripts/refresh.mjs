import fs from 'node:fs'
import path from 'node:path'
import process from 'node:process'
import { fileURLToPath } from 'node:url'
import { run, startBackground, toOutput } from './capture.mjs'
import { runLinux, wslHome, wslPath } from './linux.mjs'
import { findAbsolutePaths, lineText, normalizeOutput } from './normalize.mjs'
import { links, ruleFor } from './plan.mjs'
import { defaultScratch, prepare } from './scratch.mjs'
import { serialize } from './serialize.mjs'

const here = path.dirname(fileURLToPath(import.meta.url))
const repoRoot = path.resolve(here, '..', '..', '..', '..')
const option = (name, fallback) => {
  const at = process.argv.indexOf(`--${name}`)
  return at === -1 ? fallback : process.argv[at + 1]
}
const flag = (name) => process.argv.includes(`--${name}`)

const dataFile = option('data', path.join(repoRoot, 'src', 'data', 'terminalCommands.js'))
const source = path.resolve(option('source', path.join(repoRoot, '..', 'RS.ResumeApps')))
const scratch = path.resolve(option('scratch', defaultScratch()))
const only = option('apps', '')?.split(',').filter(Boolean) ?? []
const onlyInputs = option('inputs', '')?.split('|').filter(Boolean) ?? []

const apps = new Function(`${fs.readFileSync(dataFile, 'utf8')};return terminalCommands`)()
if (!flag('reuse')) prepare(source, scratch, links)

const pathWith = (folders = [], cwd) =>
  folders.length
    ? {
        PATH: [...folders.map((folder) => path.join(cwd, folder)), process.env.PATH].join(
          path.delimiter,
        ),
      }
    : {}

const squeeze = (lines) =>
  lines.filter(
    (line, index) =>
      lineText(line).trim() !== '' || (index > 0 && lineText(lines[index - 1]).trim() !== ''),
  )

const separate = (lines, pattern) =>
  pattern
    ? lines.flatMap((line, index) =>
        index > 0 && pattern.test(lineText(line)) ? ['', line] : [line],
      )
    : lines

const curate = (lines, { keep, drop = [], tidy, blankBefore }) => {
  const kept = lines.filter((line) => {
    const text = lineText(line)
    return (!keep || keep.test(text)) && !drop.some((pattern) => pattern.test(text))
  })
  const tidied = separate(tidy ? squeeze(kept) : kept, blankBefore)
  return tidied.length && lineText(tidied[0]).trim() === '' ? tidied.slice(1) : tidied
}

let home
const linuxHome = () => (home ??= wslHome())

const report = []
for (const app of apps.filter((item) => !only.length || only.includes(item.application))) {
  const cwd = path.join(scratch, app.application)
  for (const command of app.commands) {
    if (onlyInputs.length && !onlyInputs.includes(command.input)) continue
    const rule = ruleFor(app.application, command.input)
    const entry = { app: app.application, input: command.input }
    if (rule.mode === 'keep') {
      report.push({ ...entry, status: 'kept' })
      continue
    }
    for (const before of rule.before ?? []) await run(before, cwd, { timeoutMs: 900000 })
    const background = rule.background
      ? await startBackground(
          rule.background.command,
          path.join(scratch, rule.background.cwd),
          rule.background,
        )
      : undefined
    const typed = (rule.capture ?? command.input) + (rule.args ?? '')
    const timeoutMs = rule.timeoutMs ?? 300000
    const until = rule.mode === 'serve' ? rule.until : undefined
    const linuxRoots = []
    let result
    if (rule.linux) {
      const to = rule.linux.copy
        ? `${linuxHome()}/refresh-terminal-commands/${app.application}`
        : undefined
      linuxRoots.push(wslPath(cwd), wslPath(scratch), ...(to ? [to] : []))
      result = await runLinux(typed, {
        from: cwd,
        to,
        activate: rule.linux.activate,
        shims: rule.linux.shims,
        timeoutMs,
        until,
      })
    } else {
      result = await run(typed, cwd, {
        env: { ...rule.env, ...pathWith(rule.pathPrepend, cwd) },
        timeoutMs,
        until,
      })
    }
    background?.stop()
    const ok = rule.mode === 'serve' ? result.stoppedEarly : result.code === 0 && !result.timedOut
    let output = normalizeOutput(curate(toOutput(result.stream), rule), [
      cwd,
      scratch,
      source,
      ...linuxRoots,
    ])
    if (rule.strip) output = JSON.parse(JSON.stringify(output).replaceAll(rule.strip, ''))
    const absolute = findAbsolutePaths(output)
    report.push({
      ...entry,
      status: ok ? 'captured' : 'FAILED',
      code: result.code,
      ms: result.ms,
      lines: output.length,
      absolute,
    })
    if (ok && output.length) command.output = output
    else if (ok) command.output = []
  }
}

for (const app of apps)
  for (const command of app.commands) command.output = normalizeOutput(command.output, [])

if (!flag('dry-run')) fs.writeFileSync(dataFile, serialize(apps))
const unchecked = report.filter((row) => row.status === 'FAILED' || row.absolute?.length)
console.log(
  JSON.stringify(
    report.map(({ app, input, status, code, ms, lines }) => ({
      app,
      input,
      status,
      code,
      ms,
      lines,
    })),
  ),
)
if (unchecked.length) console.log('NEEDS ATTENTION', JSON.stringify(unchecked, null, 1))
