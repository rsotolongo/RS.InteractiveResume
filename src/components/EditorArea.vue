<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import hljs from 'highlight.js/lib/core'
import csharp from 'highlight.js/lib/languages/csharp'
import css from 'highlight.js/lib/languages/css'
import ini from 'highlight.js/lib/languages/ini'
import javascript from 'highlight.js/lib/languages/javascript'
import json from 'highlight.js/lib/languages/json'
import markdown from 'highlight.js/lib/languages/markdown'
import php from 'highlight.js/lib/languages/php'
import xml from 'highlight.js/lib/languages/xml'
import 'highlight.js/styles/vs2015.css'
import type { TreeNode } from '../types'
import { fileType } from '../fileTypes'

for (const [name, grammar] of Object.entries({ csharp, css, ini, javascript, json, markdown, php, xml })) {
  hljs.registerLanguage(name, grammar)
}

const props = defineProps<{ file: TreeNode | null }>()
const content = ref<string | null>(null)
const loadFailed = ref(false)

watch(() => props.file, async (file, _previous, onCleanup) => {
  let current = true
  onCleanup(() => { current = false })
  content.value = null
  loadFailed.value = false

  if (file?.readContent) {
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
})

const highlighted = computed(() => {
  const language = props.file ? fileType(props.file.name).language : ''
  // Highlight.js escapes source text before adding its syntax spans.
  return content.value !== null && language ? hljs.highlight(content.value, { language }).value : null
})
</script>

<template>
  <main class="editor" aria-label="Main panel">
    <template v-if="file">
      <h2>{{ file.name }}</h2>
      <p v-if="loadFailed" role="alert">Could not load this file.</p>
      <p v-else-if="content === null" role="status">Loading file…</p>
      <pre v-else tabindex="0" :aria-label="file.name"><code v-if="highlighted !== null" v-html="highlighted"></code><code v-else>{{ content }}</code></pre>
    </template>
  </main>
</template>

<style scoped>
.editor { display: flex; flex-direction: column; height: 100%; background: var(--bg); border: 1px solid var(--border); border-radius: 6px; }
h2 { margin: 0; padding: 8px 12px; border-bottom: 1px solid var(--border); font-size: 13px; overflow-wrap: anywhere; }
p { margin: 12px; }
pre { flex: 1; overflow: auto; margin: 0; padding: 12px; tab-size: 4; }
pre:focus-visible { outline-offset: -2px; }
</style>
