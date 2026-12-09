<script setup lang="ts">
import { ref } from 'vue'
import TerminalPanel from './TerminalPanel.vue'

defineProps<{ application: string | null; autoFocus: boolean }>()

const terminal = ref<InstanceType<typeof TerminalPanel>>()

defineExpose({ execute: (command: string) => terminal.value?.execute(command) })
</script>

<template>
  <section class="panel" aria-label="Terminal">
    <TerminalPanel
      ref="terminal"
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
