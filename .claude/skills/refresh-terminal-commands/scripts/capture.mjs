import { spawn, spawnSync } from 'node:child_process'
import process from 'node:process'
import { SGR_PATTERN, toOutput } from './ansi.mjs'

const AGENT_VARIABLES = /^(CLAUDE|AI_AGENT|CURSOR_AGENT|GEMINI_CLI|CODEX|AUGMENT_AGENT|OPENCODE)/i

const environment = (extra) => ({
  ...Object.fromEntries(
    Object.entries(process.env).filter(([name]) => !AGENT_VARIABLES.test(name)),
  ),
  FORCE_COLOR: '1',
  NO_COLOR: undefined,
  CI: undefined,
  npm_config_update_notifier: 'false',
  DOTNET_NOLOGO: '1',
  DOTNET_CLI_TELEMETRY_OPTOUT: '1',
  ...extra,
})

const stop = (child) => {
  if (process.platform === 'win32') spawnSync('taskkill', ['/pid', String(child.pid), '/T', '/F'])
  else child.kill('SIGKILL')
}

export const run = (command, cwd, { env = {}, timeoutMs = 600000, until } = {}) =>
  new Promise((resolve) => {
    const child = spawn(command, { cwd, shell: true, env: environment(env) })
    let stream = ''
    let stoppedEarly = false
    const startedAt = Date.now()
    const finish = (code) => {
      clearTimeout(timer)
      resolve({ code, ms: Date.now() - startedAt, stream, stoppedEarly, timedOut })
    }
    let timedOut = false
    const timer = setTimeout(() => {
      timedOut = true
      stop(child)
    }, timeoutMs)
    const collect = (chunk) => {
      stream += chunk
      if (until && !stoppedEarly && until.test(stream.replace(SGR_PATTERN, ''))) {
        stoppedEarly = true
        setTimeout(() => stop(child), 500)
      }
    }
    child.stdout.on('data', collect)
    child.stderr.on('data', collect)
    child.on('close', finish)
    child.stdin.end()
  })

export { toOutput }

export const startBackground = (command, cwd, { env = {}, ready, timeoutMs = 120000 } = {}) =>
  new Promise((resolve, reject) => {
    const child = spawn(command, { cwd, shell: true, env: environment(env) })
    let stream = ''
    const timer = setTimeout(() => {
      stop(child)
      reject(
        new Error(
          `background command not ready after ${timeoutMs} ms: ${command}\n${stream.slice(-800)}`,
        ),
      )
    }, timeoutMs)
    const collect = (chunk) => {
      stream += chunk
      if (ready.test(stream.replace(SGR_PATTERN, ''))) {
        clearTimeout(timer)
        resolve({ stop: () => stop(child) })
      }
    }
    child.stdout.on('data', collect)
    child.stderr.on('data', collect)
    child.on('close', () => {
      clearTimeout(timer)
      reject(new Error(`background command exited early: ${command}\n${stream.slice(-800)}`))
    })
  })
