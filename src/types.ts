export interface TreeNode {
  name: string
  children?: TreeNode[]
  readContent?: () => Promise<string>
}
