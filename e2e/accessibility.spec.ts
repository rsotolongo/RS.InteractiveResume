import AxeBuilder from '@axe-core/playwright'
import { expect, test, type Page } from '@playwright/test'

const tags = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice']

async function expectAccessible(page: Page, state: string) {
  const { violations } = await new AxeBuilder({ page }).withTags(tags).analyze()
  expect
    .soft(
      violations.map(({ id, nodes }) => ({ id, targets: nodes.map(({ target }) => target) })),
      state,
    )
    .toEqual([])
}

test.beforeEach(async ({ page }) => {
  await page.route('**/v1/content', (route) =>
    route.fulfill({
      json: [
        {
          name: 'BusinessCard',
          folder_content: {
            name: 'BusinessCard',
            type: 'folder',
            folder_content: [
              {
                name: 'App.js',
                type: 'file',
                file_content: ["const message = 'Hello'", '// Sample'],
              },
            ],
          },
        },
      ],
    }),
  )
  await page.route('**/v1/profile/*', (route) =>
    route.fulfill({
      json: { fullName: 'Sample Profile', contact: { websiteUrl: 'https://example.com/' } },
    }),
  )
})

test('mobile workspace and result dialog are accessible at 320 CSS pixels', async ({
  page,
}, info) => {
  await page.setViewportSize({ width: 320, height: 650 })
  await page.goto('/')
  await expectAccessible(page, 'initial workspace')
  await page.getByRole('button', { name: 'File', exact: true }).click()
  await expectAccessible(page, 'File menu')
  await page.getByText('Open Folder', { exact: true }).click()
  await expectAccessible(page, 'folder picker')
  await page.getByText('Business Card (TypeScript/Vue)', { exact: true }).click()
  await page.getByRole('button', { name: 'Select Folder' }).click()
  const explorer = page.getByRole('button', { name: 'Explorer', exact: true })
  await expect(explorer).toHaveAttribute('aria-expanded', 'true')
  await expect(page.getByRole('textbox', { name: /Terminal command/ })).toBeHidden()
  await expectAccessible(page, 'mobile Explorer')
  await page.screenshot({ path: info.outputPath('mobile-explorer.png') })
  const source = page.getByRole('button', { name: 'App.js', exact: true })
  await source.press('Escape')
  await expect(explorer).toBeFocused()
  await explorer.press('Enter')
  await source.click()
  await expect(source).toBeFocused()
  await expect(page.locator('main code')).toContainText('const message')
  await expectAccessible(page, 'file and terminal')
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(320)

  const command = page.getByRole('textbox', { name: 'Terminal command for BusinessCard' })
  await command.fill('help')
  await command.press('Enter')
  await expect(command).toBeFocused()
  await expect(command).toBeEditable()
  await expect(page.getByRole('log')).toContainText('Available commands')
  await expectAccessible(page, 'mobile terminal help')
  await page.screenshot({ path: info.outputPath('mobile-editor.png') })
  await command.fill('npm run dev')
  await command.press('Enter')
  const result = page.getByRole('dialog', { name: 'Business Card (TypeScript/Vue)' })
  await expect(result.getByRole('article', { name: 'Sample Profile' })).toBeVisible()
  const close = result.getByRole('button', { name: 'Close' })
  await expect(close).toBeFocused()
  await expect(close).toBeInViewport({ ratio: 1 })
  await expectAccessible(page, 'Business Card dialog')
  await page.screenshot({ path: info.outputPath('mobile-business-card.png') })
  await page.keyboard.press('Escape')
  await expect(command).toBeFocused()
})

for (const viewport of [
  { name: 'desktop', width: 1280, height: 800 },
  { name: 'mobile', width: 320, height: 650 },
]) {
  test(`ng serve shows the ShortBio element accessibly on ${viewport.name}`, async ({
    page,
  }, info) => {
    await page.route('**/v1/content', (route) =>
      route.fulfill({
        json: [
          {
            name: 'ShortBio',
            folder_content: {
              name: 'ShortBio',
              type: 'folder',
              folder_content: [{ name: 'main.ts', type: 'file', file_content: ['// Sample'] }],
            },
          },
        ],
      }),
    )
    await page.addInitScript(() => localStorage.setItem('lastApplication', 'ShortBio'))
    await page.setViewportSize(viewport)
    await page.goto('/')
    const command = page.getByRole('textbox', { name: 'Terminal command for ShortBio' })
    await command.fill('ng serve')
    await command.press('Enter')

    const result = page.getByRole('dialog', { name: 'Short Bio' })
    const bio = result.locator('short-bio')
    await expect(bio.getByRole('heading', { level: 1 })).toHaveText('Ricardo Sotolongo')
    await expect(bio.getByRole('heading', { level: 2 }).first()).toHaveText('Summary')
    await expect(result.getByRole('button', { name: 'Close' })).toBeFocused()
    await expectAccessible(page, `ShortBio dialog on ${viewport.name}`)
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(viewport.width)
    await page.screenshot({ path: info.outputPath(`short-bio-${viewport.name}.png`) })

    await result.getByRole('combobox').click()
    await page.getByRole('option', { name: 'Spanish' }).click()
    await expect(bio.getByRole('heading', { level: 2 }).first()).toHaveText('Resumen')
    await page.keyboard.press('Escape')
    await expect(command).toBeFocused()
  })
}

test('menus and dialogs support keyboard navigation and restore focus', async ({ page }, info) => {
  await page.goto('/')
  const file = page.getByRole('button', { name: 'File', exact: true })
  await page.keyboard.press('Tab')
  await expect(page.getByRole('link', { name: 'Skip to workspace' })).toBeFocused()
  await page.keyboard.press('Tab')
  await expect(file).toBeFocused()
  await page.keyboard.press('Enter')
  await page.keyboard.press('Tab')
  await expect(page.getByRole('button', { name: 'Open Folder' })).toBeFocused()
  await page.keyboard.press('Escape')
  await expect(file).toBeFocused()
  await file.press('Enter')
  await page.getByRole('button', { name: 'Preferences' }).press('Enter')
  const preferences = page.getByRole('dialog', { name: 'Preferences' })
  await expect(preferences.getByLabel('Theme')).toBeFocused()
  await expectAccessible(page, 'Preferences dialog')
  const width = preferences.getByRole('slider', { name: 'Explorer width' })
  await width.press('ArrowRight')
  await expect(width).toHaveValue('261')
  await width.click({ position: { x: 10, y: 12 } })
  await expect(width).not.toHaveValue('261')
  const chosenWidth = await width.inputValue()
  await preferences.getByLabel('Theme').click()
  await preferences.getByRole('option', { name: 'Light' }).click()
  await preferences.getByRole('button', { name: 'Apply' }).press('Enter')
  await expect(file).toBeFocused()
  await expect(page.locator('#explorer-panel')).toHaveCSS('width', `${chosenWidth}px`)
  await expectAccessible(page, 'light theme')
  await file.press('Enter')
  await page.getByRole('button', { name: 'Open Folder' }).press('Enter')
  await page.getByText('Business Card (TypeScript/Vue)', { exact: true }).click()
  await page.getByRole('button', { name: 'Select Folder' }).press('Enter')
  await page.getByRole('button', { name: 'App.js', exact: true }).click()
  const command = page.getByRole('textbox', { name: /Terminal command/ })
  await command.fill('npm run build')
  await command.press('Enter')
  await expect(command).toBeFocused()
  await expect(command).toBeEditable()
  await expectAccessible(page, 'light file preview and terminal output')
  await page.screenshot({ path: info.outputPath('desktop-editor.png') })
  const help = page.getByRole('button', { name: 'Help', exact: true })
  await help.press('Enter')
  await page.getByRole('button', { name: 'About' }).press('Enter')
  const about = page.getByRole('dialog', { name: 'Interactive Resume' })
  await expect(about.getByRole('button', { name: 'OK' })).toBeFocused()
  await page.keyboard.press('Escape')
  await expect(help).toBeFocused()
})

test('folder selection has a visible marker in forced colors', async ({ page }, info) => {
  await page.emulateMedia({ forcedColors: 'active' })
  await page.goto('/')
  await page.getByRole('button', { name: 'File', exact: true }).click()
  await page.getByRole('button', { name: 'Open Folder' }).click()
  const picker = page.getByRole('dialog', { name: 'Open Folder' })
  const option = picker.getByRole('radio', { name: 'Business Card (TypeScript/Vue)' })
  const marker = picker.locator('.selection-mark')
  await expect(option).not.toBeChecked()
  await expect(marker).toBeHidden()
  await option.press('Space')
  await expect(option).toBeChecked()
  await expect(marker).toBeVisible()
  await page.screenshot({ path: info.outputPath('folder-forced-colors.png') })
})

test('the terminal prompt stays visible and output completion preserves keyboard focus', async ({
  page,
}, info) => {
  await page.addInitScript(() => {
    localStorage.setItem('lastApplication', 'BusinessCard')
    localStorage.setItem('bottomHeight', '60')
  })
  await page.goto('/')
  const command = page.getByRole('textbox', { name: 'Terminal command for BusinessCard' })
  const output = page.getByRole('log', { name: 'Terminal output' })
  const terminal = page.getByRole('region', { name: 'Terminal', exact: true })
  await expect(command).toBeInViewport({ ratio: 1 })
  await command.fill('help')
  await command.press('Enter')
  await expect(output).toHaveAttribute('aria-busy', 'true')
  await expect(command).toBeFocused()
  await expect(command).not.toBeEditable()
  await page.keyboard.press('Shift+Tab')
  await expect(output).toBeFocused()
  await expect(output).toHaveAttribute('aria-busy', 'false')
  await expect(output).toBeFocused()
  await page.keyboard.press('Tab')
  await expect(command).toBeFocused()
  await expect(command).toBeEditable()

  await page.setViewportSize({ width: 320, height: 256 })
  await page.addStyleTag({
    content: `* { line-height: 1.5 !important; letter-spacing: .12em !important;
      word-spacing: .16em !important; } p { margin-bottom: 2em !important; }`,
  })
  await expect(command).toBeInViewport({ ratio: 1 })
  await output.focus()
  await output.press('Home')
  await expect(command).toBeInViewport({ ratio: 1 })
  const regionBounds = await terminal.boundingBox()
  const promptBounds = await command.boundingBox()
  expect(promptBounds!.y + promptBounds!.height).toBeLessThanOrEqual(
    regionBounds!.y + regionBounds!.height,
  )
  await page.screenshot({ path: info.outputPath('terminal-short-viewport.png') })
})

for (const viewport of [
  { name: '200% zoom on a 1280x800 window', width: 640, height: 400 },
  { name: 'landscape phone', width: 667, height: 375 },
  { name: 'portrait phone', width: 375, height: 667 },
]) {
  test(`workspace reflows without horizontal scrolling at ${viewport.name}`, async ({ page }) => {
    await page.setViewportSize({ width: viewport.width, height: viewport.height })
    await page.addInitScript(() => localStorage.setItem('lastApplication', 'BusinessCard'))
    await page.goto('/')
    await expect(page.getByRole('textbox', { name: /Terminal command/ })).toBeInViewport({
      ratio: 1,
    })
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(
      viewport.width,
    )
    await expectAccessible(page, viewport.name)
  })
}

test('keyboard focus indicators remain visible in forced colors', async ({ page }) => {
  await page.emulateMedia({ forcedColors: 'active' })
  await page.goto('/')
  await page.keyboard.press('Tab')
  const skip = page.getByRole('link', { name: 'Skip to workspace' })
  await expect(skip).toBeFocused()
  await page.keyboard.press('Tab')
  const file = page.getByRole('button', { name: 'File', exact: true })
  await expect(file).toBeFocused()
  const outline = await file.evaluate((element) => {
    const { outlineStyle, outlineWidth } = getComputedStyle(element)
    return { outlineStyle, outlineWidth }
  })
  expect(outline.outlineStyle).not.toBe('none')
  expect(parseFloat(outline.outlineWidth)).toBeGreaterThanOrEqual(2)
})

test('every focusable control exposes an accessible name', async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem('lastApplication', 'BusinessCard'))
  await page.goto('/')
  await page.getByRole('button', { name: 'Explorer', exact: true }).waitFor()
  const unnamed = await page.evaluate(() =>
    [...document.querySelectorAll<HTMLElement>('button, a[href], input, select, [tabindex="0"]')]
      .filter((element) => element.checkVisibility())
      .filter((element) => {
        const labelled = element.getAttribute('aria-label') ?? element.textContent?.trim()
        const byLabel = (element as HTMLInputElement).labels?.length
        return !labelled && !byLabel && !element.getAttribute('aria-labelledby')
      })
      .map((element) => element.outerHTML.slice(0, 80)),
  )
  expect(unnamed).toEqual([])
})

for (const theme of ['dark', 'light']) {
  test(`colored terminal test output meets contrast in the ${theme} theme`, async ({ page }) => {
    await page.addInitScript((value) => {
      localStorage.setItem('lastApplication', 'AppsContent')
      localStorage.setItem('theme', value)
    }, theme)
    await page.route('**/v1/content', (route) =>
      route.fulfill({
        json: [
          {
            name: 'AppsContent',
            folder_content: { name: 'AppsContent', type: 'folder', folder_content: [] },
          },
        ],
      }),
    )
    await page.goto('/')
    const command = page.getByRole('textbox', { name: 'Terminal command for AppsContent' })
    await command.fill('php artisan test')
    await command.press('Enter')
    await expect(page.getByRole('log')).toContainText('38 passed', { timeout: 20_000 })
    await expect(page.locator('.app')).toHaveAttribute('data-theme', theme)
    await expectAccessible(page, `${theme} php artisan test output`)
  })
}

test('installable web app metadata is present and the theme color follows the theme', async ({
  page,
  request,
}) => {
  await page.goto('/')
  const themeColor = page.locator('meta[name="theme-color"]')
  await expect(themeColor).toHaveAttribute('content', '#181818')
  await page.getByRole('button', { name: 'File', exact: true }).click()
  await page.getByRole('button', { name: 'Preferences' }).click()
  const preferences = page.getByRole('dialog', { name: 'Preferences' })
  await preferences.getByLabel('Theme').click()
  await preferences.getByRole('option', { name: 'Light' }).click()
  await preferences.getByRole('button', { name: 'Apply' }).click()
  await expect(themeColor).toHaveAttribute('content', '#eef0f3')

  const manifestHref = await page.locator('link[rel="manifest"]').getAttribute('href')
  const manifest = await (await request.get(manifestHref!)).json()
  for (const icon of manifest.icons) {
    expect((await request.get(icon.src)).ok()).toBe(true)
  }
  const touchIcon = await page.locator('link[rel="apple-touch-icon"]').getAttribute('href')
  expect((await request.get(touchIcon!)).ok()).toBe(true)
})
