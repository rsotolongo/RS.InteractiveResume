<script setup lang="ts">
import { onMounted, ref } from 'vue'

defineProps<{ folders: { name: string; label: string }[]; loading: boolean }>()
const emit = defineEmits<{ select: [index: number]; close: [] }>()

const dialog = ref<HTMLDialogElement>()
const selected = ref<number | null>(null)

onMounted(() => dialog.value?.showModal())

const openFolder = (index: number | null) => {
  if (index !== null) {
    emit('select', index)
    dialog.value?.close()
  }
}
function dismissFromBackdrop(event: MouseEvent) {
  const bounds = dialog.value?.getBoundingClientRect()
  if (
    bounds &&
    (event.clientX < bounds.left ||
      event.clientX > bounds.right ||
      event.clientY < bounds.top ||
      event.clientY > bounds.bottom)
  ) {
    dialog.value?.close()
  }
}
</script>

<template>
  <dialog
    ref="dialog"
    aria-labelledby="open-folder-title"
    @click.self="dismissFromBackdrop"
    @close="emit('close')"
  >
    <form @submit.prevent="openFolder(selected)">
      <h2 id="open-folder-title">Open Folder</h2>
      <p v-if="loading" role="status">Loading applications…</p>
      <p v-else-if="!folders.length">No applications are available.</p>
      <fieldset v-else>
        <legend>Applications</legend>
        <label v-for="(folder, index) in folders" :key="folder.name" @dblclick="openFolder(index)">
          <input
            v-model="selected"
            type="radio"
            name="folder"
            :value="index"
            :autofocus="index === 0"
          />
          <svg class="folder-icon" aria-hidden="true" viewBox="0 0 20 16" width="20" height="16">
            <path
              fill="currentColor"
              d="M1 2h7l2 2h8a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1H2a1 1 0 0 1-1-1Z"
            />
          </svg>
          <span>{{ folder.label }}</span>
          <svg class="selection-mark" aria-hidden="true" viewBox="0 0 16 16" width="16" height="16">
            <path d="m3 8 3 3 7-7" fill="none" stroke="currentColor" stroke-width="2" />
          </svg>
        </label>
      </fieldset>
      <div class="actions">
        <button type="button" @click="dialog?.close()">Cancel</button>
        <button type="submit" :disabled="selected === null">Select Folder</button>
      </div>
    </form>
  </dialog>
</template>

<style scoped>
dialog {
  width: min(460px, calc(100% - 32px));
  max-height: calc(100% - 32px);
  margin: auto;
  padding: 20px;
  color: var(--fg);
  background: var(--bg-panel);
  border: 1px solid var(--control-border);
  border-radius: 8px;
}
dialog::backdrop {
  background: rgb(0 0 0 / 60%);
}
h2 {
  margin: 0 0 12px;
  font-size: 18px;
}
fieldset {
  min-width: 0;
  margin: 0;
  padding: 6px;
  border: 1px solid var(--control-border);
  border-radius: var(--control-radius);
}
legend {
  padding: 0 6px;
}
label {
  display: flex;
  align-items: center;
  gap: 8px;
  min-height: var(--control-height);
  padding: 0 8px;
  border-radius: var(--control-radius);
  cursor: pointer;
}
label:has(:checked) {
  background: var(--picker-selection);
}
@media (hover: hover) {
  label:hover {
    background: var(--picker-selection);
  }
}
label:has(:focus-visible) {
  outline: 2px solid var(--focus-ring);
  outline-offset: -2px;
}
.folder-icon {
  flex: none;
  color: #f5c85c;
}
.selection-mark {
  flex: none;
  margin-inline-start: auto;
  visibility: hidden;
}
label:has(:checked) .selection-mark {
  visibility: visible;
}
label span {
  overflow-wrap: anywhere;
}
input {
  position: absolute;
  width: 1px;
  height: 1px;
  margin: 0;
  clip-path: inset(50%);
}
.actions {
  display: flex;
  justify-content: flex-end;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 16px;
}
button {
  min-width: var(--control-min-width);
  min-height: var(--control-height);
  padding: 0 12px;
  background: var(--bg-hover);
  border: 1px solid var(--control-border);
  border-radius: var(--control-radius);
  cursor: pointer;
}
button[type='submit']:enabled {
  color: #fff;
  background: var(--accent);
}
button:disabled {
  opacity: 0.55;
  cursor: default;
}
</style>
