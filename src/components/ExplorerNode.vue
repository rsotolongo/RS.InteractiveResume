<script setup lang="ts">
import { ref } from 'vue'
import type { TreeNode } from '../types'

defineProps<{ node: TreeNode; depth: number }>()
const expanded = ref(true)
</script>

<template>
  <li role="treeitem" :aria-expanded="node.children ? expanded : undefined">
    <button
      class="row"
      :style="{ paddingLeft: `${depth * 14 + 8}px` }"
      @click="node.children && (expanded = !expanded)"
    >
      <span class="icon">{{ node.children ? (expanded ? '▾' : '▸') : '·' }}</span>
      <span class="name">{{ node.name }}</span>
    </button>
    <ul v-if="node.children && expanded" role="group">
      <ExplorerNode v-for="child in node.children" :key="child.name" :node="child" :depth="depth + 1" />
    </ul>
  </li>
</template>

<style scoped>
ul { list-style: none; margin: 0; padding: 0; }
.row {
  display: flex;
  align-items: center;
  gap: 6px;
  width: 100%;
  min-height: 24px;
  background: none;
  border: 0;
  text-align: left;
  cursor: pointer;
}
.row:hover { background: var(--bg-hover); }
.icon { width: 12px; color: var(--fg-dim); text-align: center; }
.name { white-space: nowrap; }
@media (max-width: 767px) { .row { min-height: 40px; } }
</style>
