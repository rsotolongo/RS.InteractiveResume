import { mount } from '@vue/test-utils'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { nextTick } from 'vue'
import { toJpeg, toPng } from 'html-to-image'
import TerminalPanel from '../src/components/TerminalPanel.vue'
import { loadFullBio } from '../src/services/fullBioElement'
import { exportFullBio } from '../src/services/fullBioExport'
import { loadFullBioProfile } from '../src/services/fullBioProfile'
import { loadShortBio } from '../src/services/shortBioElement'
import { exportBio } from '../src/services/shortBioExport'
import { loadBioProfile } from '../src/services/shortBioProfile'

vi.mock('html-to-image', () => ({
  toPng: vi.fn().mockResolvedValue('data:image/png;base64,Y2FyZA=='),
  toJpeg: vi.fn().mockResolvedValue('data:image/jpeg;base64,Y2FyZA=='),
}))
vi.mock('qrcode', () => ({
  toDataURL: vi.fn().mockResolvedValue('data:image/png;base64,cXI='),
}))
vi.mock('../src/services/fullBioElement', () => ({ loadFullBio: vi.fn() }))
vi.mock('../src/services/fullBioExport', () => ({ exportFullBio: vi.fn() }))
vi.mock('../src/services/fullBioProfile', () => ({ loadFullBioProfile: vi.fn() }))
vi.mock('../src/services/shortBioElement', () => ({ loadShortBio: vi.fn() }))
vi.mock('../src/services/shortBioExport', () => ({ exportBio: vi.fn() }))
vi.mock('../src/services/shortBioProfile', () => ({ loadBioProfile: vi.fn() }))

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
    expect(Array.from(log.element.children, (line) => line.textContent)).toEqual([
      'BusinessCard> dotnet build',
      'Command not available for BusinessCard.',
      '',
    ])
    expect(input.element.value).toBe('')
    expect(document.activeElement).toBe(input.element)
    expect(form.element.style.display).toBe('')
    expect(log.element.nextElementSibling).toBe(form.element)

    await input.setValue('npm run build')
    await form.trigger('submit')
    expect(
      Array.from(log.element.children)
        .slice(2, 4)
        .map((line) => line.textContent),
    ).toEqual(['', 'BusinessCard> npm run build'])
    expect(log.get('.prompt-label').text()).toBe('BusinessCard>')
    expect(log.text()).toContain('> build')
    expect(log.text()).not.toContain('> vue-tsc --noEmit && vite build')
    await vi.advanceTimersByTimeAsync(75)
    expect(log.text()).toContain('> vue-tsc --noEmit && vite build')
    expect(input.element.readOnly).toBe(true)
    expect(document.activeElement).toBe(input.element)
    const transcript = log.element as HTMLElement
    transcript.focus()
    await vi.runAllTimersAsync()
    expect(log.text()).toMatch(/built in [\d.]+m?s/)
    expect(log.element.lastElementChild?.textContent).toBe('')
    expect(log.findAll('[data-color=cyan]').some((part) => part.text().startsWith('vite v'))).toBe(
      true,
    )
    expect(
      log.findAll('[data-color=green]').some((part) => part.text().startsWith('✓ built in')),
    ).toBe(true)
    expect(input.element.readOnly).toBe(false)
    expect(document.activeElement).toBe(log.element)
    expect(form.element.style.display).toBe('')
    expect(log.element.nextElementSibling).toBe(form.element)
    wrapper.unmount()
  })

  it('opens the portfolio landing element after the serve output finishes', async () => {
    vi.useFakeTimers()
    HTMLDialogElement.prototype.showModal = vi.fn()
    const wrapper = mount(TerminalPanel, { props: { application: 'PortfolioLanding' } })
    await wrapper.get('input').setValue('npm run dev')
    await wrapper.get('form').trigger('submit')
    await vi.runAllTimersAsync()

    const element = wrapper.get('dialog portfolio-landing')
    expect(element.attributes('slug')).toBe('rsotolongo')
    expect(element.attributes('api-url')).toBe(window.location.origin)
    expect(wrapper.get('dialog').classes()).toContain('portfolio-landing-output')
    wrapper.unmount()
    vi.useRealTimers()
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
      const download = dialog.get('.output-actions button[type=button]')
      await vi.waitFor(() => expect(download.attributes('disabled')).toBeUndefined())
      await download.trigger('click')
      await vi.waitFor(() => expect(link).toHaveBeenCalledOnce())
      expect(vi.mocked(toJpeg).mock.calls[0][0]).toBe(card.element)
    } finally {
      link.mockRestore()
    }

    await dialog.trigger('click', { clientX: 10, clientY: 10 })
    expect(close).toHaveBeenCalledOnce()
    expect(wrapper.get('[role=log]').text()).toMatch(/http:\/\/localhost:\d+\//)
    wrapper.unmount()
  })

  it('renders the ShortBio element after ng serve and follows the chosen language', async () => {
    vi.mocked(loadShortBio).mockResolvedValue()
    const wrapper = mount(TerminalPanel, { props: { application: 'ShortBio' } })
    const show = vi.fn()
    const dialog = wrapper.get('dialog')
    dialog.element.showModal = show
    await wrapper.get('input').setValue('ng serve')
    await wrapper.get('form').trigger('submit')
    await vi.runAllTimersAsync()
    await nextTick()

    expect(show).toHaveBeenCalledOnce()
    expect(dialog.classes()).toContain('short-bio-output')
    expect(wrapper.get('h2').text()).toBe('Short Bio (TypeScript/Angular)')
    expect(loadShortBio).toHaveBeenCalledOnce()
    const bio = dialog.get('short-bio')
    expect(bio.attributes('slug')).toBe('rsotolongo')
    expect(bio.attributes('locale')).toBe('en')

    await wrapper.get('button[role=combobox]').trigger('click')
    await wrapper.findAll('[role=option]')[1].trigger('click')
    expect(dialog.get('short-bio').attributes('locale')).toBe('es')
    expect(dialog.findAll('[role=menuitem]').map((item) => item.text())).toEqual([
      'PDF',
      'DOCX',
      'JSON',
      'MD',
      'XML',
    ])
    expect(wrapper.get('[role=log]').text()).toContain('http://localhost:4200/')
    wrapper.unmount()
  })

  it('renders the FullBio element after npm run dev and follows the chosen language', async () => {
    vi.mocked(loadFullBio).mockResolvedValue()
    const wrapper = mount(TerminalPanel, { props: { application: 'FullBio' } })
    const show = vi.fn()
    const dialog = wrapper.get('dialog')
    dialog.element.showModal = show
    await wrapper.get('input').setValue('npm run dev')
    await wrapper.get('form').trigger('submit')
    await vi.runAllTimersAsync()
    await nextTick()

    expect(show).toHaveBeenCalledOnce()
    expect(dialog.classes()).toContain('full-bio-output')
    expect(wrapper.get('h2').text()).toBe('Full Bio (TypeScript/React)')
    expect(loadFullBio).toHaveBeenCalledOnce()
    const bio = dialog.get('full-bio')
    expect(bio.attributes('slug')).toBe('rsotolongo')
    expect(bio.attributes('locale')).toBe('en')

    await wrapper.get('button[role=combobox]').trigger('click')
    await wrapper.findAll('[role=option]')[1].trigger('click')
    expect(dialog.get('full-bio').attributes('locale')).toBe('es')
    expect(wrapper.get('[role=log]').text()).toContain('http://localhost:4200/')
    wrapper.unmount()
  })

  it('renders the DevTools component after ./DevTools', async () => {
    const wrapper = mount(TerminalPanel, { props: { application: 'DevTools' } })
    const show = vi.fn()
    const dialog = wrapper.get('dialog')
    dialog.element.showModal = show
    await wrapper.get('input').setValue('./DevTools')
    await wrapper.get('form').trigger('submit')
    await vi.runAllTimersAsync()
    await nextTick()

    expect(show).toHaveBeenCalledOnce()
    expect(dialog.classes()).toContain('dev-tools-output')
    expect(wrapper.get('h2').text()).toBe('DevTools (Lazarus/Free Pascal)')
    expect(dialog.findAll('[role=tab]').map((tab) => tab.text())).toEqual([
      'Skill Summarize',
      'Experience Compare',
    ])
    wrapper.unmount()
  })

  it('downloads the card in the format chosen from the arrow menu', async () => {
    const wrapper = mount(TerminalPanel, { props: { application: 'BusinessCard' } })
    const dialog = wrapper.get('dialog')
    dialog.element.showModal = vi.fn()
    await wrapper.get('input').setValue('npm run dev')
    await wrapper.get('form').trigger('submit')
    await vi.runAllTimersAsync()
    await nextTick()

    const link = vi.spyOn(HTMLAnchorElement.prototype, 'click').mockImplementation(() => {})
    try {
      const toggle = dialog.get('button[aria-haspopup=menu]')
      await vi.waitFor(() => expect(toggle.attributes('disabled')).toBeUndefined())
      expect(toggle.attributes('aria-expanded')).toBe('false')
      await toggle.trigger('click')
      expect(toggle.attributes('aria-expanded')).toBe('true')
      await dialog.findAll('[role=menuitem]')[1].trigger('click')
      await vi.waitFor(() => expect(link).toHaveBeenCalledOnce())
      expect(toPng).toHaveBeenCalledOnce()
      expect(link.mock.contexts[0]).toMatchObject({
        download: 'Ricardo-Sotolongo-business-card.png',
      })
    } finally {
      link.mockRestore()
    }
    wrapper.unmount()
  })

  it('exports the ShortBio profile in the first listed format and the chosen language', async () => {
    vi.mocked(loadShortBio).mockResolvedValue()
    vi.mocked(loadBioProfile).mockResolvedValue({ fullName: 'Ricardo Sotolongo' } as never)
    vi.mocked(exportBio).mockResolvedValue(new Blob(['x']))
    vi.stubGlobal(
      'URL',
      Object.assign(URL, { createObjectURL: () => 'blob:x', revokeObjectURL: () => {} }),
    )
    const wrapper = mount(TerminalPanel, { props: { application: 'ShortBio' } })
    const dialog = wrapper.get('dialog')
    dialog.element.showModal = vi.fn()
    await wrapper.get('input').setValue('ng serve')
    await wrapper.get('form').trigger('submit')
    await vi.runAllTimersAsync()
    await nextTick()
    await wrapper.get('button[role=combobox]').trigger('click')
    await wrapper.findAll('[role=option]')[1].trigger('click')

    const link = vi.spyOn(HTMLAnchorElement.prototype, 'click').mockImplementation(() => {})
    try {
      await dialog.get('.download-main').trigger('click')
      await vi.waitFor(() => expect(link).toHaveBeenCalledOnce())
      expect(loadBioProfile).toHaveBeenCalledWith('rsotolongo', 'es')
      expect(exportBio).toHaveBeenCalledWith('pdf', expect.anything())
      expect(link.mock.contexts[0]).toMatchObject({
        download: 'Ricardo-Sotolongo-short-bio-es.pdf',
      })
    } finally {
      link.mockRestore()
      vi.unstubAllGlobals()
    }
    wrapper.unmount()
  })

  it('exports the FullBio profile in the first listed format and the chosen language', async () => {
    vi.mocked(loadFullBio).mockResolvedValue()
    vi.mocked(loadFullBioProfile).mockResolvedValue({ fullName: 'Ricardo Sotolongo' } as never)
    vi.mocked(exportFullBio).mockResolvedValue(new Blob(['x']))
    vi.stubGlobal(
      'URL',
      Object.assign(URL, { createObjectURL: () => 'blob:x', revokeObjectURL: () => {} }),
    )
    const wrapper = mount(TerminalPanel, { props: { application: 'FullBio' } })
    const dialog = wrapper.get('dialog')
    dialog.element.showModal = vi.fn()
    await wrapper.get('input').setValue('npm run dev')
    await wrapper.get('form').trigger('submit')
    await vi.runAllTimersAsync()
    await nextTick()
    await wrapper.get('button[role=combobox]').trigger('click')
    await wrapper.findAll('[role=option]')[1].trigger('click')

    const link = vi.spyOn(HTMLAnchorElement.prototype, 'click').mockImplementation(() => {})
    try {
      await dialog.get('.download-main').trigger('click')
      await vi.waitFor(() => expect(link).toHaveBeenCalledOnce())
      expect(loadFullBioProfile).toHaveBeenCalledWith('rsotolongo', 'es')
      expect(exportFullBio).toHaveBeenCalledWith('pdf', expect.anything())
      expect(link.mock.contexts[0]).toMatchObject({
        download: 'Ricardo-Sotolongo-full-bio-es.pdf',
      })
    } finally {
      link.mockRestore()
      vi.unstubAllGlobals()
    }
    wrapper.unmount()
  })

  it('reports a ShortBio element that fails to load', async () => {
    const failure = new Error('missing bundle')
    vi.mocked(loadShortBio).mockRejectedValue(failure)
    const logged = vi.spyOn(console, 'error').mockImplementation(() => {})
    const wrapper = mount(TerminalPanel, { props: { application: 'ShortBio' } })
    wrapper.get('dialog').element.showModal = vi.fn()
    await wrapper.get('input').setValue('ng serve')
    await wrapper.get('form').trigger('submit')
    await vi.runAllTimersAsync()
    await nextTick()

    expect(wrapper.get('[role=alert]').text()).toBe('Could not load the short bio.')
    expect(wrapper.find('short-bio').exists()).toBe(false)
    expect(logged).toHaveBeenCalledWith('short_bio_load_failed', failure)
    wrapper.unmount()
  })

  it('titles the dialog with the application name and offers a language picker', async () => {
    vi.mocked(loadShortBio).mockResolvedValue()
    const wrapper = mount(TerminalPanel, { props: { application: 'ShortBio' } })
    wrapper.get('dialog').element.showModal = vi.fn()
    await wrapper.get('input').setValue('ng serve')
    await wrapper.get('form').trigger('submit')
    await vi.runAllTimersAsync()
    await nextTick()

    expect(wrapper.get('h2').text()).toBe('Short Bio (TypeScript/Angular)')
    const trigger = wrapper.get('button[role=combobox]')
    expect(wrapper.get('label[for=terminal-output-locale]').text()).toBe('Language:')
    expect(trigger.text()).toBe('English')
    await trigger.trigger('click')
    const options = wrapper.findAll('[role=option]')
    expect(options.map((option) => option.text())).toEqual(['English', 'Spanish'])

    await options[1].trigger('click')
    expect(trigger.text()).toBe('Spanish')
    wrapper.unmount()
  })

  it('prints the current time instead of the recorded one', async () => {
    vi.setSystemTime(new Date(2026, 5, 1, 14, 5, 9))
    const wrapper = mount(TerminalPanel, { props: { application: 'ShortBio' } })
    await wrapper.get('input').setValue('ng test')
    await wrapper.get('form').trigger('submit')
    await vi.runAllTimersAsync()
    expect(wrapper.get('[role=log]').text()).toContain('Start at  14:05:09')
    expect(wrapper.get('[role=log]').text()).not.toContain('{{')
    wrapper.unmount()
  })

  it('titles the Business Card dialog without a language picker', async () => {
    const wrapper = mount(TerminalPanel, { props: { application: 'BusinessCard' } })
    wrapper.get('dialog').element.showModal = vi.fn()
    await wrapper.get('input').setValue('npm run dev')
    await wrapper.get('form').trigger('submit')
    await vi.runAllTimersAsync()
    await nextTick()

    expect(wrapper.get('h2').text()).toBe('Business Card (TypeScript/Vue)')
    expect(wrapper.find('button[role=combobox]').exists()).toBe(false)
    wrapper.unmount()
  })

  it('uses the application field as title and hides the picker without locales', async () => {
    const wrapper = mount(TerminalPanel, { props: { application: 'AppsContent' } })
    wrapper.get('dialog').element.showModal = vi.fn()
    await wrapper.get('input').setValue('php artisan serve')
    await wrapper.get('form').trigger('submit')
    await vi.runAllTimersAsync()
    await nextTick()

    expect(wrapper.get('h2').text()).toBe('Apps Content (PHP/Laravel)')
    expect(wrapper.find('[role=combobox]').exists()).toBe(false)
    wrapper.unmount()
  })

  it.each([
    ['php artisan serve', 'Server running on', 'http://localhost:61150'],
    [
      'caddy run --config Caddyfile.local --adapter caddyfile',
      'serving initial configuration',
      '61100',
    ],
  ])('replays AppsContent startup output for %s', async (command, status, address) => {
    const wrapper = mount(TerminalPanel, { props: { application: 'AppsContent' } })
    await wrapper.get('input').setValue(command)
    await wrapper.get('form').trigger('submit')
    await vi.runAllTimersAsync()
    const log = wrapper.get('[role=log]')
    expect(log.text()).toContain(status)
    expect(log.text()).toContain(address)
    expect(log.find('[data-color]').exists()).toBe(true)
    wrapper.unmount()
  })

  it('replays the captured AppsContent test run', async () => {
    const wrapper = mount(TerminalPanel, { props: { application: 'AppsContent' } })
    await wrapper.get('input').setValue('php artisan test')
    await wrapper.get('form').trigger('submit')
    await vi.runAllTimersAsync()
    const log = wrapper.get('[role=log]')
    expect(log.text()).toContain('Tests\\Feature\\ContentTest')
    expect(log.text()).toContain('38 passed (304 assertions)')
    expect(log.find('[data-color=green]').exists()).toBe(true)
    wrapper.unmount()
  })

  it.each([
    ['AppsContent', 'composer install', 'Installing dependencies from lock file'],
    ['BusinessCard', 'npm install', 'found 0 vulnerabilities'],
  ])('replays the captured install result for %s', async (application, command, output) => {
    const wrapper = mount(TerminalPanel, { props: { application } })
    await wrapper.get('input').setValue(command)
    await wrapper.get('form').trigger('submit')
    await vi.runAllTimersAsync()
    expect(wrapper.get('[role=log]').text()).toContain(output)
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

  it('leaves selected command text available to copy', async () => {
    const wrapper = mount(TerminalPanel, {
      attachTo: document.body,
      props: { application: 'BusinessCard' },
    })
    const input = wrapper.get('input')
    const selection = window.getSelection()!
    try {
      await input.setValue('help')
      await wrapper.get('form').trigger('submit')
      await vi.runAllTimersAsync()
      input.element.blur()
      const command = wrapper.get('.help-row [data-color=green]')
      const range = document.createRange()
      range.selectNodeContents(command.element)
      selection.removeAllRanges()
      selection.addRange(range)
      expect(selection.toString()).toBe('clear')
      expect(document.activeElement).not.toBe(input.element)
      await command.trigger('click')
      expect(document.activeElement).not.toBe(input.element)
      expect(selection.toString()).toBe('clear')
    } finally {
      selection.removeAllRanges()
      wrapper.unmount()
    }
  })

  it.each([
    [
      'AppsContent',
      [
        'caddy run --config Caddyfile.local --adapter caddyfile',
        'composer install',
        'php artisan serve',
        'php artisan test',
      ],
    ],
    [
      'BusinessCard',
      [
        'npm run build',
        'npm run clean',
        'npm run dev',
        'npm run format',
        'npm run format:check',
        'npm run lint',
        'npm run preview',
        'npm run rebuild',
        'npm run test',
        'npm run test:coverage',
        'npm run size',
        'npm run test:e2e',
        'npm run typecheck',
        'npm run check',
        'npm audit',
        'npm install',
        'npm test',
      ],
    ],
    [
      'LinkedInProfile',
      [
        'dotnet build LinkedInProfile.slnx',
        'dotnet clean LinkedInProfile.slnx',
        'dotnet test LinkedInProfile.slnx',
      ],
    ],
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
        Array.from(log.element.children)
          .slice(1, 4)
          .map((line) => line.textContent),
      ).toEqual(['', 'Available commands', ''])
      const rows = log.findAll('.help-row')
      expect(rows.map((row) => row.get('[data-color=green]').text())).toEqual([
        'clear',
        'help',
        ...commands,
      ])
      expect(rows[0].get('.help-description').text()).toBe('Clear the terminal.')
      expect(rows.every((row) => row.get('.help-description').text().length > 0)).toBe(true)

      await input.setValue('clear')
      await form.trigger('submit')
      expect(log.text()).toBe('')
      expect(input.element.value).toBe('')
      expect(form.element.style.display).toBe('')
      wrapper.unmount()
    },
  )
})
