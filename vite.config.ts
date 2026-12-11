import { defineConfig } from 'vitest/config'
import { loadEnv, type Plugin } from 'vite'
import vue from '@vitejs/plugin-vue'
import { readdirSync, readFileSync } from 'node:fs'
import { runInNewContext } from 'node:vm'
import { join, relative } from 'node:path'
import { fileURLToPath } from 'node:url'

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
  const env = loadEnv(mode, process.cwd(), [
    'CONTENT_API_BASE_URL',
    'PROFILE_API_BASE_URL',
    'REPOSITORIES_API_BASE_URL',
    'SKILLS_CATALOG_BASE_URL',
    'EXPERIENCE_COMPARER_API_BASE_URL',
    'SKILLS_SUMMARIZER_API_BASE_URL',
  ])
  const targets = {
    '/v1/content': env.CONTENT_API_BASE_URL || 'https://localhost:61100',
    '/v1/profile': env.PROFILE_API_BASE_URL || 'https://localhost:61200',
    '/v1/repositories': env.REPOSITORIES_API_BASE_URL || 'https://localhost:61300',
    '/ws': env.SKILLS_CATALOG_BASE_URL || 'https://localhost:61500',
    '/v1/compare': env.EXPERIENCE_COMPARER_API_BASE_URL || 'https://localhost:61600',
    '/v1/summarize': env.SKILLS_SUMMARIZER_API_BASE_URL || 'https://localhost:61700',
  }

  return Object.fromEntries(
    Object.entries(targets).map(([route, target]) => {
      const loopback = ['localhost', '127.0.0.1', '[::1]'].includes(new URL(target).hostname)
      return [route, { target, changeOrigin: true, secure: !loopback }]
    }),
  )
}

// portfolio-landing.js is a classic script that loads its assets relative to its own URL, so the
// build ships the folder unbundled under the path the dev server already serves it from.
const portfolioLandingPath = 'vendor/RS.ResumeApps/PortfolioLanding'

function portfolioLandingFiles(): Plugin {
  return {
    name: 'portfolio-landing-files',
    generateBundle() {
      const root = new URL(`./${portfolioLandingPath}/`, import.meta.url)
      for (const entry of readdirSync(root, { recursive: true, withFileTypes: true })) {
        if (entry.isFile()) {
          const path = join(entry.parentPath, entry.name)
          this.emitFile({
            type: 'asset',
            fileName: `${portfolioLandingPath}/${relative(fileURLToPath(root), path)}`,
            source: readFileSync(path),
          })
        }
      }
    },
  }
}

export default defineConfig(({ mode }) => ({
  server: { proxy: apiProxies(mode) },
  // Browser code reads MARKUP_UTILS_BASE_URL to link the XML downloads.
  envPrefix: ['VITE_', 'MARKUP_UTILS_'],
  plugins: [
    portfolioLandingFiles(),
    vue({
      template: {
        compilerOptions: {
          isCustomElement: (tag) => ['short-bio', 'full-bio', 'portfolio-landing'].includes(tag),
        },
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
