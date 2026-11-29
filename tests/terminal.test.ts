import { mount } from '@vue/test-utils'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { nextTick } from 'vue'
import { toPng } from 'html-to-image'
import TerminalPanel from '../src/components/TerminalPanel.vue'

vi.mock('html-to-image', () => ({
  toPng: vi.fn().mockResolvedValue('data:image/png;base64,Y2FyZA=='),
}))
vi.mock('qrcode', () => ({
  toDataURL: vi.fn().mockResolvedValue('data:image/png;base64,cXI='),
}))

describe('TerminalPanel', () => {
  beforeEach(() => {
    vi.useFakeTimers()
    vi.spyOn(globalThis, 'fetch').mockResolvedValue(
      Response.json({ fullName: 'Ricardo Sotolongo' }),
    )
  })
  afterEach(() => {
    vi.useRealTimers()
    vi.restoreAllMocks()
  })

  it('accepts only the open application commands and streams each line', async () => {
    const wrapper = mount(TerminalPanel, {
      attachTo: document.body,
      props: { application: 'BusinessCard' },
    })
    const input = wrapper.get('input')
    const form = wrapper.get('form')
    const log = wrapper.get('[role=log]')

    expect(form.text()).toContain('BusinessCard>')
    expect(form.find('button').exists()).toBe(false)
    expect(log.element.nextElementSibling).toBe(form.element)
    expect(input.attributes('list')).toBeUndefined()
    expect(wrapper.find('datalist').exists()).toBe(false)
    await input.setValue('dotnet build')
    await form.trigger('submit')
    expect(wrapper.get('[role=alert]').text()).toContain('BusinessCard')
    expect(log.text()).toBe('')

    await input.setValue('npm run build')
    await form.trigger('submit')
    expect(log.get('.prompt-label').text()).toBe('BusinessCard>')
    expect(log.text()).toContain('> build')
    expect(log.text()).not.toContain('> vite build')
    await vi.advanceTimersByTimeAsync(75)
    expect(log.text()).toContain('> vite build')
    expect(form.element.style.display).toBe('none')
    input.element.blur()
    await vi.runAllTimersAsync()
    expect(log.text()).toMatch(/built in [\d.]+m?s/)
    expect(log.findAll('[data-color=cyan]').some((part) => part.text().startsWith('vite v'))).toBe(
      true,
    )
    expect(
      log.findAll('[data-color=green]').some((part) => part.text().startsWith('✓ built in')),
    ).toBe(true)
    expect(document.activeElement).toBe(input.element)
    expect(form.element.style.display).toBe('')
    expect(log.element.nextElementSibling).toBe(form.element)
    wrapper.unmount()
  })

  it('opens the configured result dialog after the output finishes', async () => {
    const wrapper = mount(TerminalPanel, { props: { application: 'BusinessCard' } })
    const show = vi.fn()
    const dialog = wrapper.get('dialog')
    dialog.element.showModal = show
    const close = vi.fn()
    dialog.element.close = close
    await wrapper.get('input').setValue('npm run dev')
    await wrapper.get('form').trigger('submit')
    expect(show).not.toHaveBeenCalled()
    await vi.runAllTimersAsync()
    await nextTick()
    expect(show).toHaveBeenCalledOnce()
    const card = dialog.get('article')
    expect(card.attributes('aria-label')).toBe('Ricardo Sotolongo')
    expect(dialog.get('button[autofocus]').text()).toBe('Close')

    await dialog.trigger('click', { clientX: 0, clientY: 0 })
    expect(close).not.toHaveBeenCalled()

    const link = vi.spyOn(HTMLAnchorElement.prototype, 'click').mockImplementation(() => {})
    try {
      const download = dialog.get('button[type=button]')
      await vi.waitFor(() => expect(download.attributes('disabled')).toBeUndefined())
      await download.trigger('click')
      await vi.waitFor(() => expect(link).toHaveBeenCalledOnce())
      expect(vi.mocked(toPng).mock.calls[0][0]).toBe(card.element)
    } finally {
      link.mockRestore()
    }

    await dialog.trigger('click', { clientX: 10, clientY: 10 })
    expect(close).toHaveBeenCalledOnce()
    expect(wrapper.get('[role=log]').text()).toMatch(/http:\/\/localhost:\d+\//)
    wrapper.unmount()
  })

  it('focuses the prompt when shown and when the transcript is clicked', async () => {
    const wrapper = mount(TerminalPanel, {
      attachTo: document.body,
      props: { application: 'BusinessCard' },
    })
    const input = wrapper.get('input').element
    await nextTick()
    expect(document.activeElement).toBe(input)
    input.blur()
    await wrapper.get('[role=log]').trigger('click')
    expect(document.activeElement).toBe(input)
    input.blur()
    await wrapper.get('.terminal-title').trigger('click')
    expect(document.activeElement).toBe(input)
    wrapper.unmount()
  })

  it.each([
    ['AppsContent', []],
    ['LinkedInProfile', ['dotnet build', 'dotnet clean', 'dotnet test']],
  ])(
    'lists the available commands for %s and clears the transcript',
    async (application, commands) => {
      const wrapper = mount(TerminalPanel, { props: { application } })
      const input = wrapper.get('input')
      const form = wrapper.get('form')
      const log = wrapper.get('[role=log]')
      await input.setValue('help')
      await form.trigger('submit')
      await vi.runAllTimersAsync()
      expect(
        log
          .findAll('div')
          .slice(1)
          .map((line) => line.text().split(' — ')[0]),
      ).toEqual(['clear', 'help', ...commands])
      expect(
        log
          .findAll('div')
          .slice(1)
          .every((line) => line.text().includes(' — ')),
      ).toBe(true)

      await input.setValue('clear')
      await form.trigger('submit')
      expect(log.text()).toBe('')
      expect(input.element.value).toBe('')
      expect(form.element.style.display).toBe('')
      wrapper.unmount()
    },
  )
})
