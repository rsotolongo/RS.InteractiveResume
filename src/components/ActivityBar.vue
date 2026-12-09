<script setup lang="ts">
import { ref } from 'vue'

const explorerButton = ref<HTMLButtonElement>()

defineExpose({ focusExplorer: () => explorerButton.value?.focus() })

defineProps<{ explorerOpen: boolean; canRun: boolean }>()
defineEmits<{ toggleExplorer: []; run: [] }>()
</script>

<template>
  <nav class="activity" aria-label="Workspace panels">
    <button
      ref="explorerButton"
      class="item"
      :class="{ active: explorerOpen }"
      title="Explorer"
      aria-label="Explorer"
      :aria-expanded="explorerOpen"
      aria-controls="explorer-panel"
      @click="$emit('toggleExplorer')"
    >
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        width="24"
        height="24"
        fill="none"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-linejoin="round"
      >
        <path d="M8 3h7l4 4v10a1 1 0 0 1-1 1H8a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1z" />
        <path d="M15 3v4h4" />
        <path d="M5 7v13a1 1 0 0 0 1 1h10" />
      </svg>
      <span aria-hidden="true">Explorer</span>
    </button>
    <button
      type="button"
      class="item"
      title="Run"
      aria-label="Run"
      :disabled="!canRun"
      @click="$emit('run')"
    >
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        width="24"
        height="24"
        fill="none"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-linejoin="round"
      >
        <path d="M7 4l13 8-13 8z" />
      </svg>
      <span aria-hidden="true">Run</span>
    </button>
  </nav>
</template>

<style scoped>
.activity {
  flex: none;
  width: 48px;
  background: var(--bg-bar);
  border-right: 1px solid var(--border);
  display: flex;
  flex-direction: column;
  z-index: 11;
}
.item {
  height: 48px;
  background: none;
  border: 0;
  border-left: 2px solid transparent;
  color: var(--fg-dim);
  cursor: pointer;
  display: grid;
  place-items: center;
}
.item.active {
  color: var(--fg-strong);
}
@media (hover: hover) {
  .item:enabled:hover {
    color: var(--fg-strong);
  }
}
.item:disabled {
  opacity: 0.45;
  cursor: default;
}
.item.active {
  border-left-color: var(--fg-strong);
}
.item span {
  display: none;
}
@media (max-width: 767px) {
  .activity {
    width: 100%;
    flex-direction: row;
    border-right: 0;
    border-bottom: 1px solid var(--border);
  }
  .item {
    display: flex;
    gap: 8px;
    align-items: center;
    padding-inline: 12px;
  }
  .item span {
    display: inline;
  }
}
</style>
