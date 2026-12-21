import { execFileSync } from 'node:child_process'
import fs from 'node:fs'
import path from 'node:path'
import process from 'node:process'
import { fileURLToPath } from 'node:url'

const here = path.dirname(fileURLToPath(import.meta.url))
const repoRoot = path.resolve(here, '..', '..', '..', '..')
const option = (name, fallback) => {
  const at = process.argv.indexOf(`--${name}`)
  return at === -1 ? fallback : process.argv[at + 1]
}
const since = option('since', 'HEAD')
const source = path.resolve(option('source', path.join(repoRoot, '..', 'RS.ResumeApps')))
const contentFile = 'src/data/contentResponse.js'

const parse = (text, name) => new Function(`${text};return ${name}`)()
const flatten = (apps) => {
  const files = {}
  for (const app of apps) {
    const walk = (node, prefix) => {
      if (node.type === 'file') files[`${prefix}${node.name}`] = node.file_content
      else (node.folder_content ?? []).forEach((child) => walk(child, `${prefix}${node.name}/`))
    }
    walk(app.folder_content, '')
  }
  return files
}

const before = parse(
  execFileSync('git', ['show', `${since}:${contentFile}`], {
    cwd: repoRoot,
    maxBuffer: 1 << 29,
    encoding: 'utf8',
  }),
  'contentResponse',
)
const after = parse(fs.readFileSync(path.join(repoRoot, contentFile), 'utf8'), 'contentResponse')
const listed = parse(
  fs.readFileSync(path.join(repoRoot, 'src/data/terminalCommands.js'), 'utf8'),
  'terminalCommands',
).map((app) => app.application)

const old = flatten(before)
const now = flatten(after)
const changes = {}
for (const key of new Set([...Object.keys(old), ...Object.keys(now)])) {
  const kind = !(key in old)
    ? 'added'
    : !(key in now)
      ? 'removed'
      : old[key].join('\n') !== now[key].join('\n')
        ? 'changed'
        : null
  if (kind)
    ((changes[key.split('/')[0]] ??= {})[kind] ??= []).push(key.split('/').slice(1).join('/'))
}

const commandLine =
  /(^|\s)(npm |npx |python|make|dotnet|docker|podman|swipl|jwasm|golink|lazbuild|\.\/mvnw|php |composer|java -jar|ruff|mypy|pytest|node |ng )/
const readme = (files, app) => files[`${app}/README.md`] ?? []
console.log(`Compared ${since} with the working tree\n`)
console.log(
  `New applications: ${
    after
      .map((app) => app.name)
      .filter((name) => !before.some((app) => app.name === name))
      .join(', ') || 'none'
  }`,
)
console.log(
  `Removed applications: ${
    before
      .map((app) => app.name)
      .filter((name) => !after.some((app) => app.name === name))
      .join(', ') || 'none'
  }`,
)
console.log(
  `Without terminal commands: ${
    after
      .map((app) => app.name)
      .filter((name) => !listed.includes(name))
      .join(', ') || 'none'
  }\n`,
)
for (const [app, kinds] of Object.entries(changes)) {
  console.log(`## ${app}`)
  for (const [kind, names] of Object.entries(kinds))
    console.log(
      `  ${kind} ${names.length}: ${names.slice(0, 8).join(', ')}${names.length > 8 ? ', …' : ''}`,
    )
  const seen = new Set(readme(old, app))
  const added = readme(now, app).filter((line) => !seen.has(line) && commandLine.test(line))
  added.slice(0, 12).forEach((line) => console.log(`  README + ${line.slice(0, 160)}`))
}

const mismatches = []
for (const [key, lines] of Object.entries(now)) {
  const file = path.join(source, key)
  if (!fs.existsSync(file)) {
    mismatches.push(`${key} (missing in ${source})`)
    continue
  }
  if (/\.(png|jpe?g|ico|webp|gif)$/i.test(key)) continue
  const local = fs
    .readFileSync(file, 'utf8')
    .split(/\r?\n/)
    .map((line) => line.trim())
    .join('\n')
    .replace(/\n+/g, '\n')
    .trim()
  if (
    local !==
    lines
      .map((line) => line.trim())
      .join('\n')
      .replace(/\n+/g, '\n')
      .trim()
  )
    mismatches.push(key)
}
console.log(
  `\nSnapshot versus ${source}: ${mismatches.length ? `${mismatches.length} files differ (capture would not match the snapshot)\n  ${mismatches.slice(0, 15).join('\n  ')}` : 'identical'}`,
)
