<script setup lang="ts">
import { computed } from 'vue'
import type { TreeNode } from '../types'
import { fileType } from '../fileTypes'

const props = defineProps<{ node: TreeNode; depth: number; expanded: Set<TreeNode>; selectedFile: TreeNode | null }>()
const emit = defineEmits<{ toggleFolder: [node: TreeNode]; selectFile: [node: TreeNode] }>()
const open = computed(() => props.expanded.has(props.node))
const icon = computed(() => fileType(props.node.name))
</script>

<template>
  <li>
    <button
      v-if="node.children"
      class="row"
      :style="{ paddingLeft: `${depth * 14 + 8}px` }"
      :aria-expanded="open"
      @click="emit('toggleFolder', node)"
    >
      <span class="chevron" :class="{ open }" aria-hidden="true">&gt;</span>
      <span class="name">{{ node.name }}</span>
    </button>
    <button
      v-else
      class="row"
      :style="{ paddingLeft: `${depth * 14 + 8}px` }"
      :aria-current="selectedFile === node ? 'true' : undefined"
      @click="emit('selectFile', node)"
    >
      <svg
        v-if="icon.symbol"
        class="file-icon"
        :class="'file-icon--' + icon.icon"
        :style="{ color: icon.color }"
        viewBox="0 0 16 16"
        width="16"
        height="16"
        aria-hidden="true"
      >
        <path :d="icon.symbol" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round" />
      </svg>
      <span v-else class="file-icon" :style="{ color: icon.color }" aria-hidden="true">{{ icon.icon }}</span>
      <span class="name">{{ node.name }}</span>
    </button>
    <ul v-if="node.children && open">
      <ExplorerNode
        v-for="child in node.children"
        :key="child.name"
        :node="child"
        :depth="depth + 1"
        :expanded="expanded"
        :selected-file="selectedFile"
        @toggle-folder="emit('toggleFolder', $event)"
        @select-file="emit('selectFile', $event)"
      />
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
.row:hover, .row[aria-current] { background: var(--bg-hover); }
.chevron { flex: 0 0 14px; text-align: center; }
.chevron.open { transform: rotate(90deg); }
.file-icon { flex: 0 0 16px; text-align: center; font: bold 8px/1 monospace; }
.name { min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.row:focus-visible, .row:hover { outline-offset: -2px; }
@media (max-width: 767px) { .row { min-height: 40px; } }
</style>
