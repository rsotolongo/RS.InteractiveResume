<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, ref, shallowRef, watchEffect } from 'vue'
import { terminalCommands } from './data/terminalCommands.js'
import { loadApplications } from './services/contentService'
import type { ApplicationEntry, Theme, TreeNode } from './types'
import { clamp, useStoredSize } from './composables/useResizable'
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
const openableApplications = computed(
  () =>
    catalog.value?.flatMap((entry) => {
      const terminal = terminalCommands.find(({ application }) => application === entry.name)
      return terminal?.commands.length ? [{ ...entry, label: terminal.name ?? entry.name }] : []
    }) ?? [],
)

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

const browserBarColors: Record<Theme, string> = { dark: '#181818', light: '#eef0f3' }

watchEffect(() => {
  document
    .querySelector('meta[name="theme-color"]')
    ?.setAttribute('content', browserBarColors[theme.value])
})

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
const activityBar = ref<InstanceType<typeof ActivityBar>>()
const editor = ref<InstanceType<typeof EditorArea>>()
const bottomPanel = ref<InstanceType<typeof BottomPanel>>()
const runCommand = computed(() => {
  const commands =
    terminalCommands.find(({ application }) => application === folder.value?.name)?.commands ?? []
  const dialogCommand = commands.find(({ instructions }) =>
    instructions?.includes('showOutputDialog = true'),
  )
  return (dialogCommand ?? commands.find((command) => command.default))?.input
})

const { size: explorerWidth, set: setExplorerWidth } = useStoredSize('explorerWidth', 260)
const { size: storedBottomHeight, set: setBottomHeight } = useStoredSize('bottomHeight', 200)
const explorerLimits = { min: 140, max: 600 }
const terminalLimits = { min: 84, max: 600 }
const bottomHeight = computed(() =>
  clamp(storedBottomHeight.value, terminalLimits.min, terminalLimits.max),
)

function applyPreferences(value: Theme, width: number, height: number) {
  setTheme(value)
  if (!isMobile.value) {
    setExplorerWidth(width)
    setBottomHeight(height)
  }
}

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
  const application = openableApplications.value[index]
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

const closeFolder = () => {
  folder.value = null
  openFiles.value = []
  selectedFile.value = null
  try {
    localStorage.removeItem(LAST_APPLICATION_KEY)
  } catch {
    /* Preferences are optional when browser storage is unavailable. */
  }
}

async function runApplication() {
  const command = runCommand.value
  if (command) {
    // On mobile the open explorer hides the terminal, and a dialog inside a hidden parent never shows.
    if (isMobile.value) {
      explorerOpen.value = false
      await nextTick()
    }
    bottomPanel.value?.execute(command)
  }
}

const openFile = async (file: TreeNode) => {
  if (!openFiles.value.includes(file)) openFiles.value.push(file)
  selectedFile.value = file
  if (isMobile.value) {
    explorerOpen.value = false
    await nextTick()
    editor.value?.focusActiveTab()
  }
}

function closeMobileExplorer() {
  if (isMobile.value) {
    explorerOpen.value = false
    activityBar.value?.focusExplorer()
  }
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
    <a class="skip-link" :href="isMobile && explorerOpen ? '#explorer-panel' : '#file-editor'">
      Skip to workspace
    </a>
    <header>
      <h1 class="visually-hidden">Ricardo Sotolongo</h1>
      <MenuBar
        :can-close-folder="folder !== null"
        @close-folder="closeFolder"
        @open-folder="showFolderPicker = true"
        @preferences="showPreferences = true"
        @about="showAbout = true"
      />
    </header>

    <main class="workspace" aria-label="Workspace">
      <ActivityBar
        ref="activityBar"
        :explorer-open="explorerOpen"
        :can-run="runCommand !== undefined"
        @run="runApplication"
        @toggle-explorer="explorerOpen = !explorerOpen"
      />

      <div
        id="explorer-panel"
        :hidden="!explorerOpen"
        class="side"
        tabindex="-1"
        :style="{ width: isMobile ? '100%' : explorerWidth + 'px' }"
        @keydown.esc="closeMobileExplorer"
      >
        <Explorer :folder="folder" :selected-file="selectedFile" @select-file="openFile" />
      </div>
      <Splitter
        v-if="!isMobile && explorerOpen"
        orientation="vertical"
        label="Explorer width"
        controls="explorer-panel"
        :size="explorerWidth"
        v-bind="explorerLimits"
        @resize="setExplorerWidth"
      />

      <div class="right" :hidden="isMobile && explorerOpen">
        <div class="main">
          <EditorArea
            ref="editor"
            :application="folder?.name ?? null"
            :files="openFiles"
            :file="selectedFile"
            @select="selectedFile = $event"
            @close="closeFile"
          />
        </div>
        <Splitter
          v-if="!isMobile"
          orientation="horizontal"
          label="Terminal height"
          controls="terminal-panel"
          :size="bottomHeight"
          v-bind="terminalLimits"
          invert
          @resize="setBottomHeight"
        />
        <div
          id="terminal-panel"
          class="bottom"
          :style="isMobile ? undefined : { height: bottomHeight + 'px' }"
        >
          <BottomPanel ref="bottomPanel" :application="folder?.name ?? null" :auto-focus="false" />
        </div>
      </div>
    </main>

    <OpenFolderDialog
      v-if="showFolderPicker"
      :folders="openableApplications"
      :loading="catalog === null"
      @select="openFolder"
      @close="showFolderPicker = false"
    />
    <PreferencesDialog
      v-if="showPreferences"
      :theme="theme"
      :explorer-width="explorerWidth"
      :terminal-height="bottomHeight"
      :explorer-limits="explorerLimits"
      :terminal-limits="terminalLimits"
      :show-layout="!isMobile"
      @apply="applyPreferences"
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
.right[hidden] {
  display: none;
}
.skip-link {
  position: absolute;
  z-index: 30;
  top: 4px;
  left: 4px;
  padding: 10px;
  transform: translateY(-150%);
  color: var(--fg-strong);
  background: var(--bg-menu);
}
.skip-link:focus {
  transform: none;
}
@media (max-width: 767px) {
  .app {
    height: 100dvh;
  }
  .workspace {
    flex-direction: column;
    padding-bottom: env(safe-area-inset-bottom);
  }
  .side {
    flex: 1;
    min-height: 0;
  }
  .right {
    min-height: 0;
  }
  .bottom {
    height: clamp(122px, 32dvh, 240px);
    max-height: max(122px, 48%);
  }
}
</style>
