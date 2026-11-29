<script setup lang="ts">
import { onMounted, ref } from 'vue'
import type { Theme } from '../types'

const props = defineProps<{ theme: Theme }>()
const emit = defineEmits<{ apply: [theme: Theme]; close: [] }>()
const selected = ref(props.theme)
const dialog = ref<HTMLDialogElement>()

onMounted(() => dialog.value?.showModal())

function apply() {
  emit('apply', selected.value)
  dialog.value?.close()
}
</script>

<template>
  <dialog ref="dialog" aria-labelledby="preferences-title" @close="emit('close')">
    <form @submit.prevent="apply">
      <h2 id="preferences-title">Preferences</h2>
      <div class="field">
        <label for="theme">Theme</label>
        <select id="theme" v-model="selected" autofocus>
          <option value="dark">Dark</option>
          <option value="light">Light</option>
        </select>
      </div>
      <div class="actions">
        <button type="button" @click="dialog?.close()">Cancel</button>
        <button type="submit">Apply</button>
      </div>
    </form>
  </dialog>
</template>

<style scoped>
dialog {
  width: min(400px, calc(100% - 32px));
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
  margin: 0 0 16px;
  font-size: 18px;
}
.field {
  display: grid;
  gap: 6px;
}
select,
button {
  min-height: 44px;
  font: inherit;
  color: inherit;
  background: var(--bg);
  border: 1px solid var(--control-border);
  border-radius: 4px;
  padding: 0 12px;
}
.actions {
  display: flex;
  justify-content: flex-end;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 16px;
}
button {
  cursor: pointer;
}
button[type='submit'] {
  background: var(--accent);
  color: #fff;
}
</style>
