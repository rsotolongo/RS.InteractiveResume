<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue'
import { applications } from 'virtual:application-folders'
import type { TreeNode } from './types'
import { useStoredSize } from './composables/useResizable'
import ActivityBar from './components/ActivityBar.vue'
import MenuBar from './components/MenuBar.vue'
import Explorer from './components/Explorer.vue'
import EditorArea from './components/EditorArea.vue'
import BottomPanel from './components/BottomPanel.vue'
import Splitter from './components/Splitter.vue'
import AboutDialog from './components/AboutDialog.vue'
import OpenFolderDialog from './components/OpenFolderDialog.vue'

const MOBILE_QUERY = '(max-width: 767px)'
const applicationNames = applications.map(application => application.name)

const folder = ref<TreeNode | null>(null)
const selectedFile = ref<TreeNode | null>(null)
const showFolderPicker = ref(false)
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

const openFolder = (index: number) => {
  folder.value = { ...applications[index].folder }
  selectedFile.value = null
  explorerOpen.value = true
}

const openFile = (file: TreeNode) => {
  selectedFile.value = file
  if (isMobile.value) explorerOpen.value = false
}
</script>

<template>
  <div class="app">
    <MenuBar @open-folder="showFolderPicker = true" @about="showAbout = true" />

    <div class="workspace">
      <ActivityBar :explorer-open="explorerOpen" @toggle-explorer="explorerOpen = !explorerOpen" />

      <div v-if="isMobile && explorerOpen" class="backdrop" @click="explorerOpen = false" />
      <div :hidden="!explorerOpen" class="side" :class="{ drawer: isMobile }" :style="{ width: `${isMobile ? Math.min(explorerWidth, 320) : explorerWidth}px` }">
        <Explorer :folder="folder" :selected-file="selectedFile" @select-file="openFile" />
      </div>
      <Splitter
        v-if="!isMobile && explorerOpen"
        orientation="vertical"
        :size="explorerWidth"
        :min="140"
        :max="600"
        @resize="setExplorerWidth"
      />

      <div class="right">
        <div class="main"><EditorArea :file="selectedFile" /></div>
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

    <OpenFolderDialog
      v-if="showFolderPicker"
      :folders="applicationNames"
      @select="openFolder"
      @close="showFolderPicker = false"
    />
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
