import { defineConfig } from 'vitest/config'
import { loadEnv } from 'vite'
import vue from '@vitejs/plugin-vue'
import { readFileSync } from 'node:fs'
import { runInNewContext } from 'node:vm'

interface ApplicationFolder {
  name: string
  type: 'folder'
  folder_content: (ApplicationFolder | { name: string; type: 'file'; file_content: string[] })[]
}

interface Application {
  name: string
  folder_content: ApplicationFolder
}

const foldersId = 'virtual:application-folders'
const contentPrefix = 'virtual:application-file/'
const contents: string[] = []

function folderModule(folder: ApplicationFolder, path = ''): string {
  const children = folder.folder_content.map((child) => {
    if (child.type === 'folder') {
      return folderModule(child, path + child.name + '/')
    }
    const index = contents.push(child.file_content.join('\n')) - 1
    return (
      '{ name: ' +
      JSON.stringify(child.name) +
      ', path: ' +
      JSON.stringify(path + child.name) +
      ', readContent: () => import("' +
      contentPrefix +
      index +
      '").then(module => module.default) }'
    )
  })
  return '{ name: ' + JSON.stringify(folder.name) + ', children: [' + children.join(',') + '] }'
}

const contentResponseFile = new URL('./src/data/contentResponse.js', import.meta.url)
const generatedSource = readFileSync(contentResponseFile, 'utf8')
// The generator writes a script-level constant, so read it in the build process.
const applications: Application[] = runInNewContext(
  generatedSource + '\n;contentResponse',
  {},
  {
    filename: contentResponseFile.pathname,
    timeout: 1000,
    contextCodeGeneration: { strings: false, wasm: false },
  },
)

const foldersModule = applications.map(
  (application) =>
    '{ name: ' +
    JSON.stringify(application.name) +
    ', folder: ' +
    folderModule(application.folder_content) +
    ' }',
)

function apiProxies(mode: string) {
  const env = loadEnv(mode, process.cwd(), ['CONTENT_API_BASE_URL', 'PROFILE_API_BASE_URL'])
  const targets = {
    '/v1/content': env.CONTENT_API_BASE_URL || 'https://localhost:61100',
    '/v1/profile': env.PROFILE_API_BASE_URL || 'https://localhost:61200',
  }

  return Object.fromEntries(
    Object.entries(targets).map(([route, target]) => {
      const loopback = ['localhost', '127.0.0.1', '[::1]'].includes(new URL(target).hostname)
      return [route, { target, changeOrigin: true, secure: !loopback }]
    }),
  )
}

export default defineConfig(({ mode }) => ({
  server: { proxy: apiProxies(mode) },
  plugins: [
    vue({
      template: {
        compilerOptions: { isCustomElement: (tag) => tag === 'app-bio' || tag === 'full-bio' },
      },
    }),
    {
      name: 'application-folders',
      transform(code, id) {
        const dataExports = {
          '/src/data/terminalCommands.js': 'terminalCommands',
          '/BusinessCard/data/profileResponse.en.js': 'profileResponse',
          '/BusinessCard/data/profileResponse.es.js': 'profileResponse',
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
  test: { environment: 'jsdom', include: ['tests/**/*.test.ts'] },
}))
