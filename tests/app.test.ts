import { describe, expect, it, beforeAll, vi } from 'vitest'
import { mount } from '@vue/test-utils'
import App from '../src/App.vue'
import ExplorerNode from '../src/components/ExplorerNode.vue'
import type { TreeNode } from '../src/types'
import Splitter from '../src/components/Splitter.vue'
import { clamp } from '../src/composables/useResizable'

beforeAll(() => {
  window.matchMedia = ((query: string) => ({
    matches: false, media: query, addEventListener() {}, removeEventListener() {},
  })) as unknown as typeof window.matchMedia
})

describe('clamp', () => {
  it.each([[5, 10, 20, 10], [15, 10, 20, 15], [25, 10, 20, 20]])(
    'clamp_%i_within_%i_%i_returns_%i', (v, min, max, expected) => {
      expect(clamp(v, min, max)).toBe(expected)
    })
})

describe('Splitter', () => {
  it('keydown_arrowRight_emitsClampedSize', async () => {
    const wrapper = mount(Splitter, { props: { orientation: 'vertical', size: 100, min: 50, max: 110 } })
    await wrapper.trigger('keydown', { key: 'ArrowRight' })
    expect(wrapper.emitted('resize')![0]).toEqual([110])
  })
})

describe('App', () => {
  it('openFolder_selectsOnlyAnApplicationAndShowsItsTree', async () => {
    const dialogMethods = {
      showModal(this: HTMLDialogElement) { this.open = true },
      close(this: HTMLDialogElement) {
        this.open = false
        this.dispatchEvent(new Event('close'))
      },
    }
    Object.assign(HTMLDialogElement.prototype, dialogMethods)
    const wrapper = mount(App, { attachTo: document.body })
    const showPicker = async () => {
      await wrapper.findAll('button.top')[0].trigger('click')
      await wrapper.get('[role=menuitem]').trigger('click')
    }
    try {
      await showPicker()
      const dialog = wrapper.get('dialog[open]')
      expect(dialog.findAll('label').map(label => label.text())).toEqual([
        'AppsContent', 'BusinessCard', 'LinkedInProfile',
      ])
      expect(dialog.findAll('label .folder-icon')).toHaveLength(3)
      expect(dialog.get('button[type=submit]').attributes('disabled')).toBeDefined()
      expect(wrapper.get('.explorer').text()).toContain('No folder opened')

      await dialog.get('input[value="0"]').setValue(true)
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
      const appFolder = explorer.findAll('button').find(button => button.text().endsWith('app'))!
      expect(appFolder.attributes('aria-expanded')).toBe('false')
      expect(appFolder.get('.chevron').text()).toBe('>')
      await appFolder.trigger('click')
      expect(appFolder.attributes('aria-expanded')).toBe('true')
      expect(appFolder.get('.chevron').classes()).toContain('open')
      await collapse().trigger('click')
      await expand().trigger('click')
      const php = explorer.findAll('button').find(button => button.text().endsWith('ContentController.php'))!
      const json = explorer.findAll('button').find(button => button.text().endsWith('composer.json'))!
      expect(php.get('.file-icon').text()).not.toBe(json.get('.file-icon').text())
      await php.trigger('click')
      await vi.waitFor(() => {
        const code = wrapper.get('main code')
        expect(code.text()).toContain('<?php')
        expect(code.text()).toContain('class ContentController')
        expect(code.find('.hljs-keyword').exists()).toBe(true)
      })

      await showPicker()
      await wrapper.get('dialog button[type=button]').trigger('click')
      expect(wrapper.find('dialog').exists()).toBe(false)
      expect(explorer.text()).toContain('ContentController.php')

      await showPicker()
      await wrapper.get('dialog').trigger('click', { clientX: 0, clientY: 0 })
      expect(wrapper.find('dialog[open]').exists()).toBe(true)
      await wrapper.get('dialog').trigger('click', { clientX: 10, clientY: 10 })
      expect(wrapper.find('dialog').exists()).toBe(false)

      await showPicker()
      await wrapper.get('dialog input[value="1"]').setValue(true)
      await wrapper.get('dialog form').trigger('submit')
      expect(explorer.text()).toContain('BusinessCard.vue')
      expect(explorer.text()).not.toContain('ContentController.php')
      expect(wrapper.find('main code').exists()).toBe(false)
    } finally {
      wrapper.unmount()
      Reflect.deleteProperty(HTMLDialogElement.prototype, 'showModal')
      Reflect.deleteProperty(HTMLDialogElement.prototype, 'close')
    }
  })

  it('about_fromHelpMenu_opensDialog', async () => {
    const wrapper = mount(App)
    await wrapper.findAll('button.top')[1].trigger('click')
    await wrapper.find('[role=menuitem]').trigger('click')
    expect(wrapper.find('[role=dialog]').exists()).toBe(true)
  })

  it('bottomPanel_hasOnlyOutputAndTerminalTabs', () => {
    const wrapper = mount(App)
    expect(wrapper.findAll('[role=tab]').map(t => t.text())).toEqual(['Output', 'Terminal'])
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
