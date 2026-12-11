import { afterEach, describe, expect, it, vi } from 'vitest'
import { loadApplications } from '../src/services/contentService'

afterEach(() => vi.restoreAllMocks())

describe('loadApplications', () => {
  it('uses the live catalog and preserves file text and relative paths', async () => {
    const response = [
      {
        name: 'Live project',
        folder_content: {
          name: 'Live project',
          type: 'folder',
          folder_content: [
            {
              name: 'src',
              type: 'folder',
              folder_content: [
                { name: 'live.txt', type: 'file', file_content: ['one', '', 'two'] },
              ],
            },
          ],
        },
      },
    ]
    const fetch = vi.spyOn(globalThis, 'fetch').mockResolvedValue(Response.json(response))
    const catalog = await loadApplications()
    expect(fetch).toHaveBeenCalledWith(
      '/v1/content',
      expect.objectContaining({ signal: expect.any(AbortSignal) }),
    )
    expect(catalog.map((application) => application.name)).toEqual(['Live project'])
    const file = catalog[0].folder.children?.[0].children?.[0]
    expect(file?.path).toBe('src/live.txt')
    expect(await file?.readContent?.()).toBe('one\n\ntwo')
  })

  it.each(['http', 'invalid-json', 'invalid-node', 'network', 'timeout'])(
    'uses the bundled catalog after a %s failure',
    async (failure) => {
      vi.spyOn(console, 'warn').mockImplementation(() => {})
      const fetch = vi.spyOn(globalThis, 'fetch')
      if (failure === 'http') fetch.mockResolvedValue(new Response('', { status: 503 }))
      if (failure === 'invalid-json') fetch.mockResolvedValue(new Response('<html>'))
      if (failure === 'invalid-node')
        fetch.mockResolvedValue(
          Response.json([
            {
              name: 'Invalid',
              folder_content: {
                name: 'Invalid',
                type: 'folder',
                folder_content: [{ name: 'invalid.txt', type: 'file', file_content: [null] }],
              },
            },
          ]),
        )
      if (failure === 'network') fetch.mockRejectedValue(new TypeError('Network failed'))
      if (failure === 'timeout')
        fetch.mockRejectedValue(new DOMException('Timed out', 'TimeoutError'))
      const catalog = await loadApplications()
      expect(catalog.map((application) => application.name)).toContain('BusinessCard')
      const card = catalog.find((application) => application.name === 'BusinessCard')
      const source = card?.folder.children?.find((child) => child.name === 'src')
      const components = source?.children?.find((child) => child.name === 'components')
      const file = components?.children?.find((child) => child.name === 'BusinessCard.vue')
      expect(file?.path).toBe('src/components/BusinessCard.vue')
      expect(await file?.readContent?.()).toContain('defineProps')
    },
  )
})
