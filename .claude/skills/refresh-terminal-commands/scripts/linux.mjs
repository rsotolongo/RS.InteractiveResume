import { spawn, spawnSync } from 'node:child_process'
import { SGR_PATTERN } from './ansi.mjs'

export const wslPath = (windowsPath) => {
  const normal = windowsPath.replaceAll('\\', '/')
  return normal.replace(/^([A-Za-z]):/, (_, drive) => `/mnt/${drive.toLowerCase()}`)
}

const quote = (text) => `'${text.replaceAll("'", `'\\''`)}'`

export const wslHome = () =>
  spawnSync('wsl', ['-e', 'bash', '-lc', 'echo $HOME'], { encoding: 'utf8' }).stdout.trim()

export const runLinux = (command, { from, to, activate, timeoutMs = 600000, until, shims = '' }) =>
  new Promise((resolve) => {
    const source = wslPath(from)
    const prepare = to
      ? `mkdir -p ${quote(to)} && rsync -a --exclude .venv --exclude node_modules ${quote(`${source}/`)} ${quote(`${to}/`)} && cd ${quote(to)}`
      : `cd ${quote(source)}`
    const script = [
      'export FORCE_COLOR=1 PIP_DISABLE_PIP_VERSION_CHECK=1',
      shims,
      prepare,
      activate ? `[ -f ${quote(activate)} ] && . ${quote(activate)}` : ':',
      command,
    ].join('\n')
    const child = spawn('wsl', ['-e', 'bash', '-lc', script])
    let stream = ''
    let stoppedEarly = false
    let timedOut = false
    const startedAt = Date.now()
    const timer = setTimeout(() => {
      timedOut = true
      child.kill()
    }, timeoutMs)
    const collect = (chunk) => {
      stream += chunk
      if (until && !stoppedEarly && until.test(stream.replace(SGR_PATTERN, ''))) {
        stoppedEarly = true
        setTimeout(() => child.kill(), 500)
      }
    }
    child.stdout.on('data', collect)
    child.stderr.on('data', collect)
    child.on('close', (code) => {
      clearTimeout(timer)
      resolve({ code, ms: Date.now() - startedAt, stream, stoppedEarly, timedOut })
    })
  })
