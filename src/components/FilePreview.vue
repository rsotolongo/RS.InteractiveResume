<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import hljs from 'highlight.js/lib/core'
import csharp from 'highlight.js/lib/languages/csharp'
import css from 'highlight.js/lib/languages/css'
import delphi from 'highlight.js/lib/languages/delphi'
import dockerfile from 'highlight.js/lib/languages/dockerfile'
import ini from 'highlight.js/lib/languages/ini'
import javascript from 'highlight.js/lib/languages/javascript'
import json from 'highlight.js/lib/languages/json'
import markdown from 'highlight.js/lib/languages/markdown'
import php from 'highlight.js/lib/languages/php'
import typescript from 'highlight.js/lib/languages/typescript'
import xml from 'highlight.js/lib/languages/xml'
import 'highlight.js/styles/vs2015.css'
import type { TreeNode } from '../types'
import { fileType, imageMimeType } from '../fileTypes'
import { reindent } from '../services/indent'

for (const [name, grammar] of Object.entries({
  csharp,
  css,
  delphi,
  dockerfile,
  ini,
  javascript,
  json,
  markdown,
  php,
  typescript,
  xml,
})) {
  hljs.registerLanguage(name, grammar)
}

const props = defineProps<{ file: TreeNode }>()
const content = ref<string | null>(null)
const loadFailed = ref(false)

watch(
  () => props.file,
  async (file, _previous, onCleanup) => {
    let current = true
    onCleanup(() => {
      current = false
    })
    content.value = null
    loadFailed.value = false

    if (file.readContent) {
      try {
        const source = await file.readContent()
        if (current) content.value = source
      } catch (error) {
        if (current) {
          console.error('Unable to load file content', error)
          loadFailed.value = true
        }
      }
    }
  },
  { immediate: true },
)

const text = computed(() =>
  content.value === null ? null : reindent(props.file.name, content.value),
)

const imageSource = computed(() => {
  const mime = imageMimeType(props.file.name)
  return mime && content.value !== null ? `data:${mime};base64,${content.value.trim()}` : null
})

const lineCount = computed(() => text.value?.split('\n').length ?? 0)

const highlighted = computed(() => {
  const language = fileType(props.file.name).language
  // Highlight.js escapes source text before adding its syntax spans.
  return text.value !== null && hljs.getLanguage(language)
    ? hljs.highlight(text.value, { language }).value
    : null
})
</script>

<template>
  <p v-if="loadFailed" role="alert">Could not load this file.</p>
  <p v-else-if="content === null" role="status">Loading file…</p>
  <div v-else-if="imageSource !== null" class="file-scroll image-view" tabindex="0">
    <img :src="imageSource" :alt="file.name" />
  </div>
  <div v-else class="file-scroll" tabindex="0" :aria-label="file.name">
    <div class="source">
      <div class="line-numbers" aria-hidden="true">
        <div v-for="number in lineCount" :key="number">{{ number }}</div>
      </div>
      <pre><code v-if="highlighted !== null" v-html="highlighted"></code><code v-else>{{ text }}</code></pre>
    </div>
  </div>
</template>

<style scoped>
p {
  margin: 12px;
}
.file-scroll {
  flex: 1;
  min-height: 0;
  overflow: auto;
  scrollbar-color: var(--scroll-thumb) var(--bg);
  scrollbar-width: thin;
}
.file-scroll:focus-visible {
  outline-offset: -2px;
}
.image-view {
  display: flex;
  padding: 12px;
}
.image-view img {
  max-width: 100%;
  height: auto;
  margin: auto;
  object-fit: contain;
  align-self: flex-start;
}
.source {
  display: flex;
  min-width: 100%;
  width: max-content;
  font:
    13px/1.5 Consolas,
    monospace;
}
.line-numbers {
  position: sticky;
  left: 0;
  flex: none;
  min-width: 4ch;
  padding: 6px 10px 6px 12px;
  background: var(--editor-surface);
  color: var(--editor-secondary);
  text-align: right;
  user-select: none;
}
pre {
  margin: 0;
  padding: 6px 12px 6px 4px;
  tab-size: 4;
  font: inherit;
}
code {
  font: inherit;
}
</style>
