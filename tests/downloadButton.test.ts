import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import DownloadButton from '../src/components/DownloadButton.vue'

const mountButton = (formats: string[]) =>
  mount(DownloadButton, {
    attachTo: document.body,
    props: { formats, busy: false, disabled: false },
  })

describe('DownloadButton', () => {
  it('downloadButton_mainClick_emitsFirstFormat', async () => {
    const wrapper = mountButton(['pdf', 'docx'])
    await wrapper.get('.download-main').trigger('click')
    expect(wrapper.emitted('download')).toEqual([['pdf']])
    wrapper.unmount()
  })

  it('downloadButton_singleFormat_hasNoArrow', () => {
    const wrapper = mountButton(['png'])
    expect(wrapper.find('.download-toggle').exists()).toBe(false)
    wrapper.unmount()
  })

  it('downloadButton_arrowThenItem_emitsChosenFormatAndClosesMenu', async () => {
    const wrapper = mountButton(['pdf', 'docx', 'json'])
    const toggle = wrapper.get('.download-toggle')
    await toggle.trigger('click')
    expect(toggle.attributes('aria-expanded')).toBe('true')
    expect(document.activeElement?.textContent?.trim()).toBe('PDF')
    await wrapper.findAll('[role=menuitem]')[2].trigger('click')
    expect(wrapper.emitted('download')).toEqual([['json']])
    expect(toggle.attributes('aria-expanded')).toBe('false')
    wrapper.unmount()
  })

  it('downloadButton_escapeWhileOpen_closesMenuWithoutReachingDialog', async () => {
    const wrapper = mountButton(['pdf', 'docx'])
    await wrapper.get('.download-toggle').trigger('click')
    const event = new KeyboardEvent('keydown', { key: 'Escape', bubbles: true, cancelable: true })
    wrapper.get('[role=menuitem]').element.dispatchEvent(event)
    await wrapper.vm.$nextTick()
    expect(event.defaultPrevented).toBe(true)
    expect(wrapper.get('.download-toggle').attributes('aria-expanded')).toBe('false')
    wrapper.unmount()
  })

  it('downloadButton_arrowKeys_wrapFocusAcrossItems', async () => {
    const wrapper = mountButton(['pdf', 'docx'])
    await wrapper.get('.download-toggle').trigger('click')
    const items = wrapper.findAll('[role=menuitem]')
    await items[0].trigger('keydown', { key: 'ArrowUp' })
    expect(document.activeElement).toBe(items[1].element)
    await items[1].trigger('keydown', { key: 'ArrowDown' })
    expect(document.activeElement).toBe(items[0].element)
    wrapper.unmount()
  })
})
