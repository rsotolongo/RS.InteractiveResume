<script setup lang="ts">
import { computed, nextTick, ref } from 'vue'
import type { TreeNode } from '../types'
import FileIcon from './FileIcon.vue'
import FilePreview from './FilePreview.vue'

const props = defineProps<{
  application: string | null
  files: TreeNode[]
  file: TreeNode | null
}>()
const emit = defineEmits<{ select: [file: TreeNode]; close: [file: TreeNode] }>()
const tabList = ref<HTMLDivElement>()
const editor = ref<HTMLElement>()
const filePath = computed(() =>
  props.file
    ? [props.application, ...(props.file.path ?? props.file.name).split('/')].filter(Boolean)
    : [],
)

function focusTab(index: number) {
  tabList.value?.querySelectorAll<HTMLButtonElement>('[role=tab]')[index]?.focus()
}

function selectTab(index: number) {
  emit('select', props.files[index])
  focusTab(index)
}

async function closeTab(file: TreeNode) {
  emit('close', file)
  await nextTick()
  if (props.file) focusTab(props.files.indexOf(props.file))
  else editor.value?.focus()
}
</script>

<template>
  <main ref="editor" class="editor" aria-label="Main panel" tabindex="-1">
    <div v-if="files.length" ref="tabList" class="tab-bar" role="tablist" aria-label="Open files">
      <div
        v-for="(item, index) in files"
        :key="item.path ?? item.name"
        class="file-tab"
        role="presentation"
      >
        <button
          :id="'file-tab-' + index"
          type="button"
          role="tab"
          :title="item.path ?? item.name"
          :aria-selected="item === file"
          :aria-controls="'file-panel-' + index"
          :tabindex="item === file ? 0 : -1"
          @click="emit('select', item)"
          @keydown.left.prevent="selectTab((index - 1 + files.length) % files.length)"
          @keydown.right.prevent="selectTab((index + 1) % files.length)"
          @keydown.home.prevent="selectTab(0)"
          @keydown.end.prevent="selectTab(files.length - 1)"
          @keydown.delete.prevent="closeTab(item)"
        >
          <FileIcon :name="item.name" />
          <span class="tab-name">{{ item.name }}</span>
        </button>
        <button
          type="button"
          class="close-tab"
          :aria-label="'Close ' + item.name"
          :title="'Close ' + (item.path ?? item.name)"
          tabindex="-1"
          @click="closeTab(item)"
        >
          ×
        </button>
      </div>
    </div>
    <div
      v-for="(item, index) in files"
      :id="'file-panel-' + index"
      :key="item.path ?? item.name"
      class="file-panel"
      role="tabpanel"
      :aria-labelledby="'file-tab-' + index"
      :hidden="item !== file"
    >
      <div class="breadcrumb" :title="filePath.join(' / ')">
        <template v-for="(part, index) in filePath" :key="index">
          <span v-if="index" class="breadcrumb-divider" aria-hidden="true">›</span>
          <span>{{ part }}</span>
        </template>
      </div>
      <FilePreview :file="item" />
    </div>
  </main>
</template>

<style scoped>
.editor {
  display: flex;
  flex-direction: column;
  height: 100%;
  background: var(--editor-surface);
  border: 1px solid var(--border);
  border-radius: 6px;
}
.tab-bar {
  display: flex;
  flex: none;
  gap: 4px;
  padding: 3px 6px 0;
  background: var(--editor-strip);
  overflow-x: auto;
  border-bottom: 1px solid var(--border);
  scrollbar-color: var(--scroll-thumb) var(--bg);
  scrollbar-width: thin;
}
.file-tab {
  display: flex;
  flex: none;
  align-items: stretch;
  border-top: 2px solid transparent;
  border-radius: 7px 7px 0 0;
  background: var(--editor-tab);
  color: var(--editor-secondary);
}
.file-tab:has([aria-selected='true']) {
  background: var(--editor-surface);
  border-top-color: var(--accent);
  color: var(--fg);
}
.file-tab:hover:has([aria-selected='false']) {
  color: var(--fg-strong);
}
.file-tab button {
  background: transparent;
  border: 0;
  cursor: pointer;
}
.file-tab button:focus-visible {
  outline-offset: -2px;
}
[role='tab'] {
  --file-icon-size: 18px;
  --file-icon-font-size: 11px;
  display: flex;
  align-items: center;
  gap: 6px;
  border-top-left-radius: 5px;
  min-height: 34px;
  padding: 4px 8px 4px 12px;
}
.close-tab {
  align-self: center;
  min-width: 28px;
  min-height: 28px;
  margin-right: 3px;
  border-radius: 4px;
  font-size: 17px;
}
.file-panel {
  flex: 1;
  min-height: 0;
  display: flex;
  flex-direction: column;
}
.breadcrumb {
  flex: none;
  overflow: hidden;
  padding: 4px 12px;
  color: var(--editor-secondary);
  font-size: 12px;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.breadcrumb-divider {
  padding: 0 5px;
}
.file-panel[hidden] {
  display: none;
}
@media (max-width: 767px) {
  [role='tab'],
  .close-tab {
    min-height: 44px;
  }
}
</style>
