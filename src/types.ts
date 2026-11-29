export type Theme = 'dark' | 'light'

export interface TreeNode {
  name: string
  path?: string
  children?: TreeNode[]
  readContent?: () => Promise<string>
}

export interface ApplicationEntry {
  name: string
  folder: TreeNode
}
