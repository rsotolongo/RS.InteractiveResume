<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref, shallowRef } from 'vue'
import { loadApplications } from './services/contentService'
import type { ApplicationEntry, Theme, TreeNode } from './types'
import { useStoredSize } from './composables/useResizable'
import ActivityBar from './components/ActivityBar.vue'
import MenuBar from './components/MenuBar.vue'
import Explorer from './components/Explorer.vue'
import EditorArea from './components/EditorArea.vue'
import BottomPanel from './components/BottomPanel.vue'
import Splitter from './components/Splitter.vue'
import AboutDialog from './components/AboutDialog.vue'
import OpenFolderDialog from './components/OpenFolderDialog.vue'
import PreferencesDialog from './components/PreferencesDialog.vue'

const MOBILE_QUERY = '(max-width: 767px)'
const LAST_APPLICATION_KEY = 'lastApplication'
const catalog = shallowRef<ApplicationEntry[] | null>(null)
const applicationNames = computed(() => catalog.value?.map((application) => application.name) ?? [])

function restoreFolder(applications: ApplicationEntry[]) {
  let rememberedName: string | null = null
  try {
    rememberedName = localStorage.getItem(LAST_APPLICATION_KEY)
  } catch {
    /* Preferences are optional when browser storage is unavailable. */
  }
  return applications.find((application) => application.name === rememberedName)?.folder ?? null
}

const folder = ref<TreeNode | null>(null)
const openFiles = ref<TreeNode[]>([])
const selectedFile = ref<TreeNode | null>(null)
const showFolderPicker = ref(false)
const showAbout = ref(false)
const showPreferences = ref(false)
const theme = ref<Theme>('dark')

try {
  if (localStorage.getItem('theme') === 'light') theme.value = 'light'
} catch {
  /* Preferences are optional when browser storage is unavailable. */
}

function setTheme(value: Theme) {
  theme.value = value
  try {
    localStorage.setItem('theme', value)
  } catch {
    /* Preferences are optional when browser storage is unavailable. */
  }
}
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
onMounted(async () => {
  media.addEventListener('change', syncMobile)
  const applications = await loadApplications()
  catalog.value = applications
  folder.value = restoreFolder(applications)
})
onBeforeUnmount(() => media.removeEventListener('change', syncMobile))

const openFolder = (index: number) => {
  const application = catalog.value?.[index]
  if (application) {
    folder.value = { ...application.folder }
    openFiles.value = []
    selectedFile.value = null
    explorerOpen.value = true
    try {
      localStorage.setItem(LAST_APPLICATION_KEY, application.name)
    } catch {
      /* Preferences are optional when browser storage is unavailable. */
    }
  }
}

const openFile = (file: TreeNode) => {
  if (!openFiles.value.includes(file)) openFiles.value.push(file)
  selectedFile.value = file
  if (isMobile.value) explorerOpen.value = false
}

const closeFile = (file: TreeNode) => {
  const index = openFiles.value.indexOf(file)
  openFiles.value.splice(index, 1)
  if (selectedFile.value === file) {
    selectedFile.value = openFiles.value[index] ?? openFiles.value[index - 1] ?? null
  }
}
</script>

<template>
  <div class="app" :data-theme="theme">
    <MenuBar
      @open-folder="showFolderPicker = true"
      @preferences="showPreferences = true"
      @about="showAbout = true"
    />

    <div class="workspace">
      <ActivityBar :explorer-open="explorerOpen" @toggle-explorer="explorerOpen = !explorerOpen" />

      <div v-if="isMobile && explorerOpen" class="backdrop" @click="explorerOpen = false" />
      <div
        :hidden="!explorerOpen"
        class="side"
        :class="{ drawer: isMobile }"
        :style="{ width: `${isMobile ? Math.min(explorerWidth, 320) : explorerWidth}px` }"
      >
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
        <div class="main">
          <EditorArea
            :application="folder?.name ?? null"
            :files="openFiles"
            :file="selectedFile"
            @select="selectedFile = $event"
            @close="closeFile"
          />
        </div>
        <Splitter
          orientation="horizontal"
          :size="bottomHeight"
          :min="60"
          :max="600"
          invert
          @resize="setBottomHeight"
        />
        <div class="bottom" :style="{ height: `${bottomHeight}px` }">
          <BottomPanel :application="folder?.name ?? null" />
        </div>
      </div>
    </div>

    <OpenFolderDialog
      v-if="showFolderPicker"
      :folders="applicationNames"
      :loading="catalog === null"
      @select="openFolder"
      @close="showFolderPicker = false"
    />
    <PreferencesDialog
      v-if="showPreferences"
      :theme="theme"
      @apply="setTheme"
      @close="showPreferences = false"
    />
    <AboutDialog v-if="showAbout" @close="showAbout = false" />
  </div>
</template>

<style scoped>
.app {
  display: flex;
  flex-direction: column;
  height: 100%;
  color: var(--fg);
  background: var(--bg);
}
.workspace {
  flex: 1;
  min-height: 0;
  display: flex;
  position: relative;
  padding: 0 0 6px;
  background: var(--bg-bar);
}
.side {
  flex: none;
  min-width: 0;
}
.right {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
}
.main {
  flex: 1;
  min-height: 0;
}
.bottom {
  flex: none;
  max-height: 70%;
}
.backdrop {
  position: absolute;
  inset: 0 0 0 48px;
  background: rgba(0, 0, 0, 0.4);
  z-index: 9;
}
.drawer {
  position: absolute;
  top: 0;
  bottom: 0;
  left: 48px;
  max-width: calc(85% - 48px);
  z-index: 10;
  box-shadow: 4px 0 12px rgba(0, 0, 0, 0.5);
}
</style>
