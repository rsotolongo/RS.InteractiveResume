import { defineConfig } from 'vitest/config'
import { loadEnv } from 'vite'
import vue from '@vitejs/plugin-vue'
import { readFileSync } from 'node:fs'
import { runInNewContext } from 'node:vm'
import type { Application, ApplicationFolder } from './src/data/applications.js'

const foldersId = 'virtual:application-folders'
const contentPrefix = 'virtual:application-file/'
const contents: string[] = []

function folderModule(folder: ApplicationFolder, path = ''): string {
  const children = folder.folder_content.map(child => {
    if (child.type === 'folder') {
      return folderModule(child, path + child.name + '/')
    }
    const index = contents.push(child.file_content.join('\n')) - 1
    return '{ name: ' + JSON.stringify(child.name) +
      ', path: ' + JSON.stringify(path + child.name) +
      ', readContent: () => import("' + contentPrefix + index + '").then(module => module.default) }'
  })
  return '{ name: ' + JSON.stringify(folder.name) + ', children: [' + children.join(',') + '] }'
}

const applicationsFile = new URL('./src/data/applications.js', import.meta.url)
const generatedSource = readFileSync(applicationsFile, 'utf8')
// The generator writes a script-level constant, so read it in the build process.
const applications: Application[] = runInNewContext(generatedSource + '\n;applications', {}, {
  filename: applicationsFile.pathname,
  timeout: 1000,
  contextCodeGeneration: { strings: false, wasm: false },
})

const foldersModule = applications.map(application =>
  '{ name: ' + JSON.stringify(application.name) + ', folder: ' + folderModule(application.folder_content) + ' }',
)

function profileApiProxy(mode: string) {
  const { PROFILE_API_PROXY_TARGET: target } = loadEnv(mode, process.cwd(), 'PROFILE_API_PROXY_TARGET')
  const loopback = target && ['localhost', '127.0.0.1', '[::1]'].includes(new URL(target).hostname)

  return target ? {
    '/v1/profile/': { target, changeOrigin: true, secure: !loopback },
  } : undefined
}

export default defineConfig(({ mode }) => ({
  server: { proxy: profileApiProxy(mode) },
  plugins: [
    vue(),
    {
      name: 'application-folders',
      transform(code, id) {
        const dataExports = {
          '/src/data/interactions.js': 'interactions',
          '/src/data/profileResponse.js': 'profileResponse',
        }
        const entry = Object.entries(dataExports).find(([path]) => id.endsWith(path))
        return entry ? code + '\nexport { ' + entry[1] + ' }' : undefined
      },
      resolveId(id) {
        return id === foldersId || id.startsWith(contentPrefix) ? '\0' + id : undefined
      },
      load(id) {
        let source: string | undefined
        if (id === '\0' + foldersId) {
          source = 'export const applications = [' + foldersModule.join(',') + ']'
        } else if (id.startsWith('\0' + contentPrefix)) {
          const index = Number(id.slice(contentPrefix.length + 1))
          source = 'export default ' + JSON.stringify(contents[index])
        }
        return source
      },
    },
  ],
  test: { environment: 'jsdom' },
}))
