import { spawnSync } from 'node:child_process'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'

const SKIPPED = [
  '.git',
  'node_modules',
  '.venv',
  'dist',
  'coverage',
  '.next',
  '.angular',
  'bin',
  'obj',
  'target',
  'build',
  'test-results',
  'playwright-report',
  '__pycache__',
  '.pytest_cache',
  '.mypy_cache',
  '.ruff_cache',
]

export const defaultScratch = () =>
  path.join(os.tmpdir(), 'refresh-terminal-commands', 'RS.ResumeApps')

const composerVendors = (source) =>
  fs
    .readdirSync(source, { withFileTypes: true })
    .filter(
      (entry) =>
        entry.isDirectory() && fs.existsSync(path.join(source, entry.name, 'composer.json')),
    )
    .map((entry) => path.join(source, entry.name, 'vendor'))

export const prepare = (source, scratch, links) => {
  fs.mkdirSync(scratch, { recursive: true })
  const result = spawnSync(
    'robocopy',
    [
      source,
      scratch,
      '/E',
      '/NFL',
      '/NDL',
      '/NJH',
      '/NJS',
      '/NP',
      '/XD',
      ...SKIPPED,
      ...composerVendors(source),
    ],
    { encoding: 'utf8' },
  )
  if (result.status >= 8) throw new Error(`robocopy failed (${result.status}): ${result.stdout}`)
  for (const link of links) {
    const from = path.join(source, link)
    const to = path.join(scratch, link)
    if (fs.existsSync(from) && !fs.existsSync(to)) fs.symlinkSync(from, to, 'junction')
  }
}
