import { applications as bundledApplications } from 'virtual:application-folders'
import type { ApplicationEntry, TreeNode } from '../types'

function asRecord(value: unknown): Record<string, unknown> {
  if (!value || typeof value !== 'object' || Array.isArray(value)) {
    throw new TypeError('Expected a content record')
  }
  return value as Record<string, unknown>
}

function treeNode(value: unknown, parentPath: string | null = null): TreeNode {
  const { name, type, folder_content: children, file_content: lines } = asRecord(value)
  if (typeof name !== 'string' || !name.trim()) throw new TypeError('Missing content name')

  const path = (parentPath ?? '') + name
  let node: TreeNode
  if (type === 'folder' && Array.isArray(children)) {
    const childPath = parentPath === null ? '' : path + '/'
    node = { name, children: children.map((child: unknown) => treeNode(child, childPath)) }
  } else if (
    type === 'file' &&
    Array.isArray(lines) &&
    lines.every((line) => typeof line === 'string')
  ) {
    node = { name, path, readContent: async () => lines.join('\n') }
  } else {
    throw new TypeError('Invalid content node')
  }
  return node
}

function parseCatalog(payload: unknown): ApplicationEntry[] {
  if (!Array.isArray(payload)) throw new TypeError('Expected an application catalog')
  return payload.map((item: unknown) => {
    const { name, folder_content: root } = asRecord(item)
    const folder = treeNode(root)
    if (typeof name !== 'string' || folder.name !== name || !folder.children) {
      throw new TypeError('Invalid application root')
    }
    return { name, folder }
  })
}

export async function loadApplications(): Promise<ApplicationEntry[]> {
  let catalog = bundledApplications
  let status: number | undefined
  try {
    const response = await fetch('/v1/content', {
      headers: { Accept: 'application/json' },
      signal: AbortSignal.timeout(5000),
    })
    status = response.status
    if (!response.ok) throw new Error('Content API returned an HTTP error')
    catalog = parseCatalog(await response.json())
  } catch (error) {
    console.warn('apps_content_request_failed', {
      status,
      kind: error instanceof Error ? error.name : 'UnknownError',
    })
  }
  return catalog
}
