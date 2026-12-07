<script setup lang="ts">
import { computed, nextTick, ref, useId } from 'vue'
import { ChevronDown } from '@lucide/vue'

const props = defineProps<{ formats: string[]; busy: boolean; disabled: boolean }>()
const emit = defineEmits<{ download: [format: string] }>()

const open = ref(false)
const root = ref<HTMLElement>()
const toggleButton = ref<HTMLButtonElement>()
const items = ref<HTMLButtonElement[]>([])
const menuId = useId()

const primary = computed(() => props.formats[0])
const label = (format: string) => format.toUpperCase()

async function show(index = 0) {
  open.value = true
  await nextTick()
  items.value[index]?.focus()
}

function toggle() {
  if (open.value) open.value = false
  else void show()
}

function choose(format: string) {
  open.value = false
  toggleButton.value?.focus()
  emit('download', format)
}

function move(step: number) {
  const current = items.value.findIndex((item) => item === document.activeElement)
  items.value[(current + step + items.value.length) % items.value.length]?.focus()
}

function closeOnEscape(event: KeyboardEvent) {
  if (open.value) {
    event.preventDefault()
    event.stopPropagation()
    open.value = false
    toggleButton.value?.focus()
  }
}

function closeOnFocusLeave(event: FocusEvent) {
  if (!root.value?.contains(event.relatedTarget as Node | null)) open.value = false
}
</script>

<template>
  <div
    ref="root"
    class="download"
    role="presentation"
    @focusout="closeOnFocusLeave"
    @keydown.esc="closeOnEscape"
  >
    <button
      type="button"
      class="download-main"
      :class="{ split: formats.length > 1 }"
      :disabled="disabled || busy"
      :aria-label="'Download as ' + label(primary)"
      @click="emit('download', primary)"
    >
      {{ busy ? 'Preparing…' : 'Download' }}
    </button>
    <button
      v-if="formats.length > 1"
      ref="toggleButton"
      type="button"
      class="download-toggle"
      :disabled="disabled || busy"
      aria-label="Choose download format"
      aria-haspopup="menu"
      :aria-expanded="open"
      :aria-controls="menuId"
      @click="toggle"
      @keydown.down.prevent="show(0)"
      @keydown.up.prevent="show(formats.length - 1)"
    >
      <ChevronDown :size="16" aria-hidden="true" />
    </button>
    <ul v-show="open" :id="menuId" class="download-menu" role="menu" aria-label="Download format">
      <li v-for="format in formats" :key="format" role="none">
        <button
          ref="items"
          type="button"
          role="menuitem"
          :aria-label="'Download as ' + label(format)"
          @click="choose(format)"
          @keydown.down.prevent="move(1)"
          @keydown.up.prevent="move(-1)"
          @keydown.home.prevent="items[0]?.focus()"
          @keydown.end.prevent="items[items.length - 1]?.focus()"
          @keydown.tab="open = false"
        >
          {{ label(format) }}
        </button>
      </li>
    </ul>
  </div>
</template>

<style scoped>
.download {
  position: relative;
  display: flex;
}
.download-main,
.download-toggle {
  min-height: var(--control-height);
  background: var(--bg);
  border: 1px solid var(--control-border);
  cursor: pointer;
}
.download-main {
  min-width: var(--control-min-width);
  border-radius: var(--control-radius);
}
.download-main.split {
  border-right: 0;
  border-radius: var(--control-radius) 0 0 var(--control-radius);
}
.download-toggle {
  display: flex;
  align-items: center;
  justify-content: center;
  min-width: var(--control-height);
  padding: 0;
  border-radius: 0 var(--control-radius) var(--control-radius) 0;
}
.download-toggle[aria-expanded='true'] svg {
  transform: rotate(180deg);
}
button:disabled {
  opacity: 0.55;
  cursor: default;
}
.download-menu {
  position: absolute;
  z-index: 10;
  right: 0;
  bottom: 100%;
  min-width: 100%;
  margin: 0 0 4px;
  padding: 4px;
  list-style: none;
  color: var(--fg);
  background: var(--bg-menu);
  border: 1px solid var(--control-border);
  border-radius: var(--control-radius);
  box-shadow: 0 6px 16px rgb(0 0 0 / 40%);
}
.download-menu button {
  width: 100%;
  min-height: var(--control-height);
  padding: 0 12px;
  text-align: left;
  background: none;
  border: 0;
  border-radius: var(--control-radius);
  cursor: pointer;
}
.download-menu button:hover {
  background: var(--bg-hover);
}
</style>
