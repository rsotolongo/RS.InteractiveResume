import { describe, expect, it, beforeAll } from 'vitest'
import { mount } from '@vue/test-utils'
import App from '../src/App.vue'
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
  it('openFolder_fromFileMenu_showsTree', async () => {
    const wrapper = mount(App, { attachTo: document.body })
    expect(wrapper.text()).toContain('No folder opened')
    await wrapper.findAll('button.top')[0].trigger('click')
    await wrapper.find('[role=menuitem]').trigger('click')
    expect(wrapper.text()).toContain('MyResume')
    expect(wrapper.text()).toContain('experience.md')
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

describe('ActivityBar', () => {
  it('explorerIcon_clicked_togglesExplorerPanel', async () => {
    const wrapper = mount(App)
    expect(wrapper.find('.explorer').exists()).toBe(true)
    await wrapper.find('button[aria-label=Explorer]').trigger('click')
    expect(wrapper.find('.explorer').exists()).toBe(false)
    await wrapper.find('button[aria-label=Explorer]').trigger('click')
    expect(wrapper.find('.explorer').exists()).toBe(true)
  })
})
