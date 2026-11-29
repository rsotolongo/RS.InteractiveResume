<script setup lang="ts">
import TerminalPanel from './TerminalPanel.vue'

defineProps<{ application: string | null; autoFocus: boolean }>()
</script>

<template>
  <section class="panel" aria-label="Terminal">
    <TerminalPanel
      :key="application ?? undefined"
      :application="application"
      :auto-focus="autoFocus"
    />
  </section>
</template>

<style scoped>
.panel {
  height: 100%;
  background: var(--bg-side);
  border: 1px solid var(--border);
  border-radius: 6px;
  overflow: hidden;
}
</style>
