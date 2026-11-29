import { expect, test } from '@playwright/test'

test('opens an application and views a file', async ({ page }) => {
  await page.route('**/v1/content', (route) =>
    route.fulfill({
      json: [
        {
          name: 'Sample application',
          folder_content: {
            name: 'Sample application',
            type: 'folder',
            folder_content: [{ name: 'note.txt', type: 'file', file_content: ['Sample source'] }],
          },
        },
      ],
    }),
  )

  await page.goto('/')
  await page.getByRole('button', { name: 'File', exact: true }).click()
  await page.getByRole('menuitem', { name: 'Open Folder' }).click()
  const picker = page.getByRole('dialog', { name: 'Open Folder' })
  await picker.getByText('Sample application', { exact: true }).click()
  await picker.getByRole('button', { name: 'Select Folder' }).click()
  await page.getByRole('button', { name: 'note.txt' }).click()
  await expect(page.locator('main code')).toHaveText('Sample source')
})
