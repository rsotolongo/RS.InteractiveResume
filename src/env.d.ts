declare module '*.vue' {
  import type { DefineComponent } from 'vue'
  const component: DefineComponent<{}, {}, any>
  export default component
}

declare module 'virtual:application-folders' {
  export const applications: { name: string; folder: import('./types').TreeNode }[]
}

interface ImportMetaEnv {
  readonly VITE_PROFILE_API_BASE_URL?: string
}
