<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue'
import { sampleTree } from './data/sampleTree'
import type { TreeNode } from './types'
import { useStoredSize } from './composables/useResizable'
import ActivityBar from './components/ActivityBar.vue'
import MenuBar from './components/MenuBar.vue'
import Explorer from './components/Explorer.vue'
import EditorArea from './components/EditorArea.vue'
import BottomPanel from './components/BottomPanel.vue'
import Splitter from './components/Splitter.vue'
import AboutDialog from './components/AboutDialog.vue'

const MOBILE_QUERY = '(max-width: 767px)'

const folder = ref<TreeNode | null>(null)
const showAbout = ref(false)
const explorerOpen = ref(false)
const isMobile = ref(false)

const { size: explorerWidth, set: setExplorerWidth } = useStoredSize('explorerWidth', 260)
const { size: bottomHeight, set: setBottomHeight } = useStoredSize('bottomHeight', 200)

const media = window.matchMedia(MOBILE_QUERY)
const syncMobile = () => {
  isMobile.value = media.matches
  explorerOpen.value = !media.matches
}
syncMobile()
onMounted(() => media.addEventListener('change', syncMobile))
onBeforeUnmount(() => media.removeEventListener('change', syncMobile))

const openFolder = () => {
  folder.value = sampleTree
  explorerOpen.value = true
}
</script>

<template>
  <div class="app">
    <MenuBar @open-folder="openFolder" @about="showAbout = true" />

    <div class="workspace">
      <ActivityBar :explorer-open="explorerOpen" @toggle-explorer="explorerOpen = !explorerOpen" />

      <template v-if="explorerOpen">
        <div v-if="isMobile" class="backdrop" @click="explorerOpen = false" />
        <div class="side" :class="{ drawer: isMobile }" :style="{ width: `${isMobile ? Math.min(explorerWidth, 320) : explorerWidth}px` }">
          <Explorer :folder="folder" />
        </div>
        <Splitter
          v-if="!isMobile"
          orientation="vertical"
          :size="explorerWidth"
          :min="140"
          :max="600"
          @resize="setExplorerWidth"
        />
      </template>

      <div class="right">
        <div class="main"><EditorArea /></div>
        <Splitter
          orientation="horizontal"
          :size="bottomHeight"
          :min="60"
          :max="600"
          invert
          @resize="setBottomHeight"
        />
        <div class="bottom" :style="{ height: `${bottomHeight}px` }"><BottomPanel /></div>
      </div>
    </div>

    <AboutDialog v-if="showAbout" @close="showAbout = false" />
  </div>
</template>

<style scoped>
.app { display: flex; flex-direction: column; height: 100%; }
.workspace { flex: 1; min-height: 0; display: flex; position: relative; padding: 0 0 6px; background: var(--bg-bar); }
.side { flex: none; min-width: 0; }
.right { flex: 1; min-width: 0; display: flex; flex-direction: column; }
.main { flex: 1; min-height: 0; }
.bottom { flex: none; max-height: 70%; }
.backdrop { position: absolute; inset: 0 0 0 48px; background: rgba(0, 0, 0, 0.4); z-index: 9; }
.drawer { position: absolute; top: 0; bottom: 0; left: 48px; max-width: calc(85% - 48px); z-index: 10; box-shadow: 4px 0 12px rgba(0, 0, 0, 0.5); }
</style>
