<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import type { TreeNode } from '../types'
import ExplorerNode from './ExplorerNode.vue'

defineOptions({ name: 'ApplicationExplorer' })

const props = defineProps<{ folder: TreeNode | null; selectedFile: TreeNode | null }>()
const emit = defineEmits<{ selectFile: [file: TreeNode] }>()

function nestedFolders(node: TreeNode): TreeNode[] {
  return (node.children ?? [])
    .filter((child) => child.children)
    .flatMap((child) => [child, ...nestedFolders(child)])
}

const folders = computed(() => (props.folder ? nestedFolders(props.folder) : []))
const expanded = ref(new Set<TreeNode>())
watch(
  () => props.folder,
  () => expanded.value.clear(),
  { flush: 'sync' },
)

const action = computed(() =>
  expanded.value.size ? 'Collapse Folders in Explorer' : 'Expand Folders in Explorer',
)

function toggleFolder(node: TreeNode) {
  if (expanded.value.has(node)) {
    expanded.value.delete(node)
    nestedFolders(node).forEach((child) => expanded.value.delete(child))
  } else {
    expanded.value.add(node)
  }
}

function toggleAll() {
  expanded.value = new Set(expanded.value.size ? [] : folders.value)
}
</script>

<template>
  <aside class="explorer" aria-label="Explorer">
    <header>EXPLORER</header>
    <template v-if="folder">
      <div class="root-row">
        <span class="chevron" aria-hidden="true">&gt;</span>
        <span class="root-name" :title="folder.name">{{ folder.name }}</span>
        <button
          v-if="folders.length"
          class="folder-action"
          type="button"
          :aria-label="action"
          :title="action"
          @click="toggleAll"
        >
          <span aria-hidden="true">{{ expanded.size ? '−' : '+' }}</span>
        </button>
      </div>
      <ul class="tree" :aria-label="folder.name">
        <ExplorerNode
          v-for="child in folder.children"
          :key="child.name"
          :node="child"
          :depth="1"
          :expanded="expanded"
          :selected-file="selectedFile"
          @toggle-folder="toggleFolder"
          @select-file="emit('selectFile', $event)"
        />
      </ul>
    </template>
    <p v-else class="empty">No folder opened.<br />Use File → Open Folder.</p>
  </aside>
</template>

<style scoped>
.explorer {
  height: 100%;
  background: var(--bg-side);
  overflow: auto;
  scrollbar-color: var(--scroll-thumb) var(--bg-side);
  scrollbar-width: thin;
  border: 1px solid var(--border);
  border-radius: 6px;
}
header {
  padding: 10px 14px;
  font-size: 11px;
  letter-spacing: 0.08em;
  color: var(--fg-dim);
}
.root-row {
  display: flex;
  align-items: center;
  gap: 6px;
  min-height: 28px;
  padding: 0 4px 0 8px;
  font-weight: 600;
}
.chevron {
  width: 14px;
  text-align: center;
  transform: rotate(90deg);
}
.root-name {
  flex: 1;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.folder-action {
  flex: none;
  min-width: 28px;
  min-height: 28px;
  background: none;
  border: 0;
  border-radius: var(--control-radius);
  cursor: pointer;
  font-size: 18px;
}
@media (hover: hover) {
  .folder-action:hover {
    background: var(--bg-hover);
  }
}
.tree {
  list-style: none;
  margin: 0;
  padding: 0;
}
.empty {
  padding: 0 14px;
  color: var(--fg-dim);
}
@media (max-width: 767px) {
  .folder-action {
    min-width: 44px;
    min-height: 44px;
  }
}
</style>
