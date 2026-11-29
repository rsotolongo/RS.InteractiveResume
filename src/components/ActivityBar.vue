<script setup lang="ts">
defineProps<{ explorerOpen: boolean }>()
defineEmits<{ toggleExplorer: [] }>()
</script>

<template>
  <div class="activity" role="toolbar" aria-orientation="vertical" aria-label="Activity bar">
    <button
      class="item"
      :class="{ active: explorerOpen }"
      title="Explorer"
      aria-label="Explorer"
      :aria-pressed="explorerOpen"
      @click="$emit('toggleExplorer')"
    >
      <svg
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
    </button>
  </div>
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
.item:hover,
.item.active {
  color: var(--fg-strong);
}
.item.active {
  border-left-color: var(--fg-strong);
}
</style>
