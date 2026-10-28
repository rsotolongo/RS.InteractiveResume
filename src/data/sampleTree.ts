import type { TreeNode } from '../types'

export const sampleTree: TreeNode = {
  name: 'MyResume',
  children: [
    {
      name: 'src',
      children: [
        { name: 'about.md' },
        { name: 'experience.md' },
        { name: 'education.md' },
        { name: 'skills', children: [{ name: 'backend.md' }, { name: 'frontend.md' }] },
      ],
    },
    { name: 'projects', children: [{ name: 'project-a.md' }, { name: 'project-b.md' }] },
    { name: 'contact.json' },
    { name: 'README.md' },
  ],
}
