<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue'
import profile from '../images/profile.jpg'

defineProps<{ canCloseFolder: boolean }>()
const emit = defineEmits<{ openFolder: []; closeFolder: []; preferences: []; about: [] }>()

const helpLinks = [
  { label: 'Blog', href: 'https://blog.ricardosotolongo.com' },
  { label: 'GitHub', href: 'https://github.com/rsotolongo' },
  { label: 'LinkedIn', href: 'https://linkedin.com/in/rsotolongo' },
]

const open = ref<'file' | 'help' | null>(null)
const root = ref<HTMLElement>()
const fileButton = ref<HTMLButtonElement>()
const helpButton = ref<HTMLButtonElement>()

const toggle = (name: 'file' | 'help') => (open.value = open.value === name ? null : name)
const run = (action: () => void) => {
  const trigger = open.value === 'file' ? fileButton.value : helpButton.value
  trigger?.focus()
  open.value = null
  action()
}

const onDocPointer = (e: PointerEvent) => {
  if (root.value && !root.value.contains(e.target as Node)) open.value = null
}
const onKey = (e: KeyboardEvent) => {
  if (e.key === 'Escape' && open.value) run(() => e.preventDefault())
}
const onFocusOut = (e: FocusEvent) => {
  if (e.relatedTarget instanceof Node && !root.value?.contains(e.relatedTarget)) open.value = null
}

onMounted(() => {
  document.addEventListener('pointerdown', onDocPointer)
  document.addEventListener('keydown', onKey)
})
onBeforeUnmount(() => {
  document.removeEventListener('pointerdown', onDocPointer)
  document.removeEventListener('keydown', onKey)
})
</script>

<template>
  <nav ref="root" class="menubar" aria-label="Workspace menu" @focusout="onFocusOut">
    <img class="logo" :src="profile" alt="" />
    <div class="menu">
      <button
        ref="fileButton"
        class="top"
        :class="{ active: open === 'file' }"
        :aria-expanded="open === 'file'"
        :aria-controls="open === 'file' ? 'file-menu' : undefined"
        @click="toggle('file')"
      >
        File
      </button>
      <ul v-if="open === 'file'" id="file-menu" class="dropdown">
        <li>
          <button @click="run(() => emit('openFolder'))">Open Folder</button>
        </li>
        <li>
          <button :disabled="!canCloseFolder" @click="run(() => emit('closeFolder'))">
            Close Folder
          </button>
        </li>
        <li>
          <button @click="run(() => emit('preferences'))">Preferences</button>
        </li>
      </ul>
    </div>

    <div class="menu">
      <button
        ref="helpButton"
        class="top"
        :class="{ active: open === 'help' }"
        :aria-expanded="open === 'help'"
        :aria-controls="open === 'help' ? 'help-menu' : undefined"
        @click="toggle('help')"
      >
        Help
      </button>
      <ul v-if="open === 'help'" id="help-menu" class="dropdown">
        <li v-for="link in helpLinks" :key="link.label">
          <a :href="link.href" target="_blank" rel="noopener noreferrer" @click="open = null">{{
            link.label
          }}</a>
        </li>
        <li class="separator" role="separator"></li>
        <li><button @click="run(() => emit('about'))">About</button></li>
      </ul>
    </div>
  </nav>
</template>

<style scoped>
.menubar {
  display: flex;
  align-items: stretch;
  height: 32px;
  background: var(--bg-bar);
  border-bottom: 1px solid var(--border);
  flex: none;
  position: relative;
  z-index: 20;
}
.logo {
  width: 20px;
  height: 20px;
  margin: 0 14px 0 14px;
  align-self: center;
  border-radius: 50%;
  object-fit: cover;
}
.menu {
  position: relative;
}
button {
  background: none;
  border: 0;
  cursor: pointer;
}
.top {
  height: 100%;
  padding: 0 12px;
}
.top.active {
  background: var(--bg-hover);
}
@media (hover: hover) {
  .top:hover {
    background: var(--bg-hover);
  }
}
.dropdown {
  position: absolute;
  top: 100%;
  left: 0;
  min-width: 180px;
  margin: 0;
  padding: 4px 0;
  list-style: none;
  background: var(--bg-menu);
  border: 1px solid var(--border);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.5);
}
.separator {
  height: 1px;
  margin: 4px 0;
  background: var(--border);
}
.dropdown button,
.dropdown a {
  display: block;
  width: 100%;
  box-sizing: border-box;
  text-align: left;
  padding: 6px 20px;
  color: inherit;
  text-decoration: none;
}
@media (hover: hover) {
  .dropdown button:enabled:hover,
  .dropdown a:hover {
    background: var(--accent);
    color: #fff;
  }
}
.dropdown button:disabled {
  color: var(--fg-dim);
  cursor: default;
}
@media (max-width: 767px) {
  .menubar {
    height: 44px;
  }
  .top {
    padding: 0 16px;
  }
  .dropdown button,
  .dropdown a {
    padding: 12px 20px;
  }
}
</style>
