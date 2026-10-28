<script setup lang="ts">
import type { TreeNode } from '../types'
import ExplorerNode from './ExplorerNode.vue'

defineProps<{ folder: TreeNode | null }>()
</script>

<template>
  <aside class="explorer" aria-label="Explorer">
    <header>EXPLORER</header>
    <ul v-if="folder" role="tree" class="tree">
      <ExplorerNode :node="folder" :depth="0" />
    </ul>
    <p v-else class="empty">No folder opened.<br />Use File → Open Folder.</p>
  </aside>
</template>

<style scoped>
.explorer { height: 100%; background: var(--bg-side); overflow: auto; border: 1px solid var(--border); border-radius: 6px; }
header { padding: 10px 14px; font-size: 11px; letter-spacing: 0.08em; color: var(--fg-dim); }
.tree { list-style: none; margin: 0; padding: 0; }
.empty { padding: 0 14px; color: var(--fg-dim); }
</style>
