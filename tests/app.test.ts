import { describe, expect, it, beforeAll, beforeEach, afterEach, vi } from 'vitest'
import { flushPromises, mount } from '@vue/test-utils'
import App from '../src/App.vue'
import { terminalCommands } from '../src/data/terminalCommands.js'
import ExplorerNode from '../src/components/ExplorerNode.vue'
import type { TreeNode } from '../src/types'
import Splitter from '../src/components/Splitter.vue'
import { clamp } from '../src/composables/useResizable'

beforeAll(() => {
  window.matchMedia = ((query: string) => ({
    matches: false,
    media: query,
    addEventListener() {},
    removeEventListener() {},
  })) as unknown as typeof window.matchMedia
})

describe('clamp', () => {
  it.each([
    [5, 10, 20, 10],
    [15, 10, 20, 15],
    [25, 10, 20, 20],
  ])('clamp_%i_within_%i_%i_returns_%i', (v, min, max, expected) => {
    expect(clamp(v, min, max)).toBe(expected)
  })
})

describe('Splitter', () => {
  it('keydown_arrowRight_emitsClampedSize', async () => {
    const wrapper = mount(Splitter, {
      props: {
        orientation: 'vertical',
        label: 'Explorer width',
        controls: 'explorer-panel',
        size: 100,
        min: 50,
        max: 110,
      },
    })
    await wrapper.trigger('keydown', { key: 'ArrowRight' })
    expect(wrapper.emitted('resize')![0]).toEqual([110])
  })
})

describe('App', () => {
  beforeEach(() => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValue(new Response('', { status: 503 }))
    vi.spyOn(console, 'warn').mockImplementation(() => {})
  })
  afterEach(() => vi.restoreAllMocks())

  it('openFolder_selectsOnlyAnApplicationAndShowsItsTree', async () => {
    const dialogMethods = {
      showModal(this: HTMLDialogElement) {
        this.open = true
      },
      close(this: HTMLDialogElement) {
        this.open = false
        this.dispatchEvent(new Event('close'))
      },
    }
    Object.assign(HTMLDialogElement.prototype, dialogMethods)
    localStorage.removeItem('lastApplication')
    const wrapper = mount(App, { attachTo: document.body })
    const showPicker = async () => {
      await wrapper.findAll('button.top')[0].trigger('click')
      await wrapper.get('.dropdown button').trigger('click')
    }
    try {
      await flushPromises()
      await showPicker()
      const dialog = wrapper.get('dialog[open]')
      expect(dialog.findAll('label').map((label) => label.text())).toEqual([
        'All Contracts (Python/OpenAPI/JSON Schema)',
        'Apps Content (PHP/Laravel)',
        'Business Card (TypeScript/Vue)',
        'Candidate Inference (Prolog)',
        'DevTools (Lazarus/Free Pascal)',
        'Evidence Collector (Python/OpenTelemetry/Prometheus/Grafana)',
        'Experience Comparer (TypeScript/Next.js/RAG)',
        'Full Bio (TypeScript/React)',
        'GitHub Repositories (TypeScript/Node.js/Fastify)',
        'LinkedIn Profile (C#/.NET)',
        'Low Level (x86-64 Assembly)',
        'Markup Utils (bash/BASIC/C/Go/Pascal/Rust/XSLT/XSD)',
        'Portfolio Landing (JavaScript/HTML/CSS/Jquery)',
        'Short Bio (TypeScript/Angular)',
        'Skills Catalog (Java/Spring Boot/SOAP)',
        'Skills Summarizer (Python/FastAPI/AI/LLM)',
      ])
      expect(dialog.findAll('label .folder-icon')).toHaveLength(16)
      expect(dialog.get('button[type=submit]').attributes('disabled')).toBeDefined()
      expect(wrapper.get('.explorer').text()).toContain('No folder opened')

      await dialog.get('input[value="1"]').setValue(true)
      await dialog.get('form').trigger('submit')
      const explorer = wrapper.get('.explorer')
      expect(explorer.text()).toContain('AppsContent')
      expect(explorer.text()).not.toContain('ContentController.php')
      expect(explorer.text()).not.toContain('BusinessCard.vue')
      const expand = () => explorer.get('button[aria-label="Expand Folders in Explorer"]')
      await expand().trigger('click')
      expect(explorer.text()).toContain('ContentController.php')
      const collapse = () => explorer.get('button[aria-label="Collapse Folders in Explorer"]')
      await collapse().trigger('click')
      expect(explorer.text()).toContain('AppsContent')
      expect(explorer.text()).not.toContain('ContentController.php')
      const appFolder = explorer.findAll('button').find((button) => button.text().endsWith('app'))!
      expect(appFolder.attributes('aria-expanded')).toBe('false')
      expect(appFolder.get('.chevron').text()).toBe('>')
      await appFolder.trigger('click')
      expect(appFolder.attributes('aria-expanded')).toBe('true')
      expect(appFolder.get('.chevron').classes()).toContain('open')
      await collapse().trigger('click')
      await expand().trigger('click')
      const php = explorer
        .findAll('button')
        .find((button) => button.text().endsWith('ContentController.php'))!
      const json = explorer
        .findAll('button')
        .find((button) => button.text().endsWith('composer.json'))!
      expect(php.get('.file-icon').classes()).toContain('file-icon--elephant')
      expect(json.get('.file-icon').classes()).toContain('file-icon--json')
      await php.trigger('click')
      await vi.waitFor(() => {
        const code = wrapper.get('main code')
        expect(code.text()).toContain('<?php')
        expect(code.text()).toContain('class ContentController')
        expect(code.find('.hljs-keyword').exists()).toBe(true)
      })

      await json.trigger('click')
      const editor = wrapper.get('main')
      expect(editor.findAll('.select-file .tab-name').map((name) => name.text())).toEqual([
        'ContentController.php',
        'composer.json',
      ])
      expect(editor.findAll('.select-file .file-icon')).toHaveLength(2)
      await editor.get('.select-file[aria-pressed=false]').trigger('click')
      const activePanel = editor.get('.file-panel:not([hidden])')
      expect(activePanel.get('code').text()).toContain('class ContentController')
      expect(activePanel.get('.breadcrumb').text()).toContain('Controllers')
      expect(activePanel.get('.line-numbers').attributes('aria-hidden')).toBe('true')
      await editor.get('button[aria-label="Close ContentController.php"]').trigger('click')
      expect(editor.get('.select-file[aria-pressed=true] .tab-name').text()).toBe('composer.json')

      await showPicker()
      await wrapper.get('dialog button[type=button]').trigger('click')
      expect(wrapper.find('dialog[aria-labelledby=open-folder-title]').exists()).toBe(false)
      expect(explorer.text()).toContain('ContentController.php')

      await showPicker()
      await wrapper
        .get('dialog[aria-labelledby=open-folder-title]')
        .trigger('click', { clientX: 0, clientY: 0 })
      expect(wrapper.find('dialog[open]').exists()).toBe(true)
      await wrapper
        .get('dialog[aria-labelledby=open-folder-title]')
        .trigger('click', { clientX: 10, clientY: 10 })
      expect(wrapper.find('dialog[aria-labelledby=open-folder-title]').exists()).toBe(false)

      await showPicker()
      await wrapper.get('dialog input[value="2"]').setValue(true)
      await wrapper.get('dialog[aria-labelledby=open-folder-title] form').trigger('submit')
      expect(explorer.text()).not.toContain('BusinessCard.vue')
      await expand().trigger('click')
      expect(explorer.text()).toContain('BusinessCard.vue')
      expect(explorer.text()).not.toContain('ContentController.php')
      expect(wrapper.find('main code').exists()).toBe(false)
      expect(wrapper.get('section[aria-label=Terminal] form').text()).toContain('BusinessCard>')
      expect(
        wrapper.get('input[aria-label="Terminal command for BusinessCard"]').attributes('list'),
      ).toBeUndefined()

      const reloaded = mount(App)
      try {
        await flushPromises()
        expect(reloaded.get('.root-name').text()).toBe('BusinessCard')
        expect(reloaded.get('section[aria-label=Terminal] form').text()).toContain('BusinessCard>')
        expect(reloaded.get('.folder-action').attributes('aria-label')).toBe(
          'Expand Folders in Explorer',
        )
      } finally {
        reloaded.unmount()
      }
    } finally {
      wrapper.unmount()
      localStorage.removeItem('lastApplication')
      Reflect.deleteProperty(HTMLDialogElement.prototype, 'showModal')
      Reflect.deleteProperty(HTMLDialogElement.prototype, 'close')
    }
  })

  it('restores a remembered application from the live catalog', async () => {
    vi.mocked(globalThis.fetch).mockResolvedValueOnce(
      Response.json([
        {
          name: 'Live project',
          folder_content: {
            name: 'Live project',
            type: 'folder',
            folder_content: [
              { name: 'live.txt', type: 'file', file_content: ['Live file contents'] },
            ],
          },
        },
      ]),
    )
    localStorage.setItem('lastApplication', 'Live project')
    const wrapper = mount(App)
    try {
      await flushPromises()
      expect(wrapper.get('.root-name').text()).toBe('Live project')
      await wrapper.get('.explorer .row').trigger('click')
      await flushPromises()
      expect(wrapper.get('main code').text()).toBe('Live file contents')
    } finally {
      wrapper.unmount()
      localStorage.removeItem('lastApplication')
    }
  })

  it('openFolder_applicationWithoutCommands_isNotOffered', async () => {
    Object.assign(HTMLDialogElement.prototype, {
      showModal(this: HTMLDialogElement) {
        this.open = true
      },
      close(this: HTMLDialogElement) {
        this.open = false
        this.dispatchEvent(new Event('close'))
      },
    })
    const application = (name: string) => ({
      name,
      folder_content: { name, type: 'folder', folder_content: [] },
    })
    vi.mocked(globalThis.fetch).mockResolvedValueOnce(
      Response.json([application('No commands'), application('AppsContent')]),
    )
    localStorage.removeItem('lastApplication')
    const wrapper = mount(App, { attachTo: document.body })
    try {
      await flushPromises()
      await wrapper.findAll('button.top')[0].trigger('click')
      await wrapper.get('.dropdown button').trigger('click')
      const dialog = wrapper.get('dialog[open]')
      expect(dialog.findAll('label').map((label) => label.text())).toEqual([
        'Apps Content (PHP/Laravel)',
      ])

      await dialog.get('label').trigger('dblclick')

      expect(wrapper.get('.root-name').text()).toBe('AppsContent')
    } finally {
      wrapper.unmount()
      localStorage.removeItem('lastApplication')
      Reflect.deleteProperty(HTMLDialogElement.prototype, 'showModal')
      Reflect.deleteProperty(HTMLDialogElement.prototype, 'close')
    }
  })

  it('preferences_appliesAndRemembersTheSelectedTheme', async () => {
    Object.assign(HTMLDialogElement.prototype, {
      showModal(this: HTMLDialogElement) {
        this.open = true
      },
      close(this: HTMLDialogElement) {
        this.open = false
        this.dispatchEvent(new Event('close'))
      },
    })
    localStorage.removeItem('theme')
    const wrapper = mount(App)
    try {
      const openPreferences = async () => {
        await wrapper.get('button.top').trigger('click')
        await wrapper
          .findAll('.dropdown button')
          .find((item) => item.text() === 'Preferences')!
          .trigger('click')
        return wrapper.get('dialog[aria-labelledby=preferences-title][open]')
      }
      expect(wrapper.get('.app').attributes('data-theme')).toBe('dark')
      let dialog = await openPreferences()
      await dialog.get('button[role=combobox]').trigger('click')
      expect(dialog.findAll('[role=option]').map((option) => option.text())).toEqual([
        'Dark',
        'Light',
      ])
      await dialog.findAll('[role=option]')[1].trigger('click')
      await dialog.get('button[type=button]').trigger('click')
      expect(wrapper.get('.app').attributes('data-theme')).toBe('dark')

      dialog = await openPreferences()
      await dialog.get('button[role=combobox]').trigger('click')
      await dialog.findAll('[role=option]')[1].trigger('click')
      await dialog.get('form').trigger('submit')
      expect(wrapper.get('.app').attributes('data-theme')).toBe('light')
      expect(wrapper.find('dialog[aria-labelledby=preferences-title]').exists()).toBe(false)
      const reloaded = mount(App)
      expect(reloaded.get('.app').attributes('data-theme')).toBe('light')
      reloaded.unmount()
    } finally {
      wrapper.unmount()
      localStorage.removeItem('theme')
      Reflect.deleteProperty(HTMLDialogElement.prototype, 'showModal')
      Reflect.deleteProperty(HTMLDialogElement.prototype, 'close')
    }
  })

  it('about_fromHelpMenu_opensDialog', async () => {
    Object.assign(HTMLDialogElement.prototype, {
      showModal(this: HTMLDialogElement) {
        this.open = true
      },
    })
    const wrapper = mount(App)
    try {
      await wrapper.findAll('button.top')[1].trigger('click')
      await wrapper.get('.dropdown button').trigger('click')
      expect(wrapper.find('dialog[aria-labelledby=about-title][open]').exists()).toBe(true)
    } finally {
      wrapper.unmount()
      Reflect.deleteProperty(HTMLDialogElement.prototype, 'showModal')
    }
  })

  it('bottomPanel_showsOnlyTerminal', () => {
    const wrapper = mount(App)
    const terminal = wrapper.get('section[aria-label=Terminal]')
    expect(terminal.get('button').text()).toBe('Terminal')
    expect(terminal.text()).not.toContain('Output')
  })
})

describe('Explorer file icons', () => {
  it.each([
    ['Program.cs', 'csharp'],
    ['appsettings.Development.json', 'json'],
    ['LinkedInProfile.Api.csproj', 'project'],
    ['Directory.Build.props', 'project'],
    ['LinkedInProfile.slnx', 'project'],
    ['.editorconfig', 'settings'],
    ['.gitignore', 'git'],
    ['apps-content.yml', 'workflow'],
    ['App.vue', 'vue'],
    ['component.html', 'html'],
    ['README.md', 'markdown'],
    ['.prettierignore', 'git'],
    ['Caddyfile', 'caddy'],
    ['eslint.config.js', 'eslint'],
    ['vite.config.js', 'vite'],
    ['tsconfig.json', 'tsconfig'],
  ])('renders %s with a %s symbol', (name, icon) => {
    const wrapper = mount(ExplorerNode, {
      props: { node: { name }, depth: 1, expanded: new Set<TreeNode>(), selectedFile: null },
    })
    expect(wrapper.get('svg.file-icon--' + icon).attributes('aria-hidden')).toBe('true')
    expect(wrapper.get('.name').text()).toBe(name)
  })
})

describe('ActivityBar', () => {
  it('explorerIcon_clicked_togglesExplorerPanel', async () => {
    const wrapper = mount(App)
    expect(wrapper.get('.explorer').isVisible()).toBe(true)
    await wrapper.find('button[aria-label=Explorer]').trigger('click')
    expect(wrapper.get('.side').attributes('hidden')).toBeDefined()
    await wrapper.find('button[aria-label=Explorer]').trigger('click')
    expect(wrapper.get('.explorer').isVisible()).toBe(true)
  })
})

describe('Run and Close Folder', () => {
  beforeEach(() => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValue(new Response('', { status: 503 }))
    vi.spyOn(console, 'warn').mockImplementation(() => {})
  })
  afterEach(() => {
    localStorage.removeItem('lastApplication')
    vi.restoreAllMocks()
    vi.useRealTimers()
  })

  async function mountApp(application?: string) {
    if (application) localStorage.setItem('lastApplication', application)
    const wrapper = mount(App)
    await flushPromises()
    return wrapper
  }

  const runButton = (wrapper: Awaited<ReturnType<typeof mountApp>>) =>
    wrapper.get<HTMLButtonElement>('button[aria-label="Run"]')

  const closeFolder = async (wrapper: Awaited<ReturnType<typeof mountApp>>) => {
    await wrapper.findAll('button.top')[0].trigger('click')
    return wrapper.findAll<HTMLButtonElement>('.dropdown button')[1]
  }

  it('run_noApplicationOpened_isDisabled', async () => {
    const wrapper = await mountApp()
    expect(runButton(wrapper).element.disabled).toBe(true)
    wrapper.unmount()
  })

  it('run_applicationWithoutOutputCommand_executesItsDefaultCommand', async () => {
    const wrapper = await mountApp('AppsContent')
    vi.useFakeTimers()
    HTMLDialogElement.prototype.showModal = vi.fn()
    await runButton(wrapper).trigger('click')
    await vi.runAllTimersAsync()
    expect(wrapper.get('[role=log]').text()).toContain('AppsContent> php artisan serve')
    expect(HTMLDialogElement.prototype.showModal).not.toHaveBeenCalled()
    wrapper.unmount()
  })

  it('run_applicationWithoutOutputOrDefaultCommand_isDisabled', async () => {
    const appsContent = terminalCommands.find(({ application }) => application === 'AppsContent')!
    const commands = appsContent.commands
    appsContent.commands = commands.filter((command) => !command.default)
    const wrapper = await mountApp('AppsContent')
    expect(runButton(wrapper).element.disabled).toBe(true)
    appsContent.commands = commands
    wrapper.unmount()
  })

  it('run_applicationOpened_executesFirstOutputDialogCommand', async () => {
    const wrapper = await mountApp('BusinessCard')
    vi.useFakeTimers()
    HTMLDialogElement.prototype.showModal = vi.fn()
    await runButton(wrapper).trigger('click')
    await vi.runAllTimersAsync()
    expect(wrapper.get('[role=log]').text()).toContain('BusinessCard> npm run dev')
    expect(HTMLDialogElement.prototype.showModal).toHaveBeenCalledOnce()
    wrapper.unmount()
  })

  it('closeFolder_noApplicationOpened_isDisabled', async () => {
    const wrapper = await mountApp()
    const button = await closeFolder(wrapper)
    expect(button.text()).toBe('Close Folder')
    expect(button.element.disabled).toBe(true)
    wrapper.unmount()
  })

  it('closeFolder_applicationOpened_clearsAndForgetsIt', async () => {
    const wrapper = await mountApp('BusinessCard')
    await (await closeFolder(wrapper)).trigger('click')
    expect(wrapper.get('.explorer').text()).toContain('No folder opened')
    expect(localStorage.getItem('lastApplication')).toBeNull()
    expect(runButton(wrapper).element.disabled).toBe(true)
    wrapper.unmount()
  })
})
