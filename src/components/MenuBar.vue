<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue'
import profile from '../images/profile.jpg'

const emit = defineEmits<{ openFolder: []; preferences: []; about: [] }>()

const open = ref<'file' | 'help' | null>(null)
const root = ref<HTMLElement>()
const fileButton = ref<HTMLButtonElement>()

const toggle = (name: 'file' | 'help') => (open.value = open.value === name ? null : name)
const run = (action: () => void) => {
  open.value = null
  action()
}

const runFile = (action: () => void) => {
  fileButton.value?.focus()
  run(action)
}

const onDocPointer = (e: PointerEvent) => {
  if (root.value && !root.value.contains(e.target as Node)) open.value = null
}
const onKey = (e: KeyboardEvent) => {
  if (e.key === 'Escape') open.value = null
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
  <nav ref="root" class="menubar" role="menubar">
    <img class="logo" :src="profile" alt="Profile" />
    <div class="menu">
      <button
        ref="fileButton"
        class="top"
        :class="{ active: open === 'file' }"
        aria-haspopup="true"
        :aria-expanded="open === 'file'"
        @click="toggle('file')"
      >
        File
      </button>
      <ul v-if="open === 'file'" class="dropdown" role="menu">
        <li>
          <button role="menuitem" @click="runFile(() => emit('openFolder'))">Open Folder</button>
        </li>
        <li>
          <button role="menuitem" @click="runFile(() => emit('preferences'))">Preferences</button>
        </li>
      </ul>
    </div>

    <div class="menu">
      <button
        class="top"
        :class="{ active: open === 'help' }"
        aria-haspopup="true"
        :aria-expanded="open === 'help'"
        @click="toggle('help')"
      >
        Help
      </button>
      <ul v-if="open === 'help'" class="dropdown" role="menu">
        <li><button role="menuitem" @click="run(() => emit('about'))">About</button></li>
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
.top:hover,
.top.active {
  background: var(--bg-hover);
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
.dropdown button {
  width: 100%;
  text-align: left;
  padding: 6px 20px;
}
.dropdown button:hover {
  background: var(--accent);
  color: #fff;
}
@media (max-width: 767px) {
  .menubar {
    height: 44px;
  }
  .top {
    padding: 0 16px;
  }
  .dropdown button {
    padding: 12px 20px;
  }
}
</style>
