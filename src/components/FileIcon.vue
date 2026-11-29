<script setup lang="ts">
import { computed } from 'vue'
import { fileType } from '../fileTypes'

const props = defineProps<{ name: string }>()
const icon = computed(() => fileType(props.name))
const filled = computed(() => icon.value.icon === 'vue' || icon.value.icon === 'vite')
</script>

<template>
  <svg
    v-if="icon.symbol"
    class="file-icon"
    :class="'file-icon--' + icon.icon"
    :style="{ '--file-icon-color': icon.color }"
    viewBox="0 0 16 16"
    width="16"
    height="16"
    aria-hidden="true"
  >
    <path
      :d="icon.symbol"
      :fill="filled ? 'currentColor' : 'none'"
      :stroke="filled ? 'none' : 'currentColor'"
      stroke-width="1.5"
      stroke-linejoin="round"
      stroke-linecap="round"
    />
  </svg>
  <span v-else class="file-icon" :style="{ '--file-icon-color': icon.color }" aria-hidden="true">{{
    icon.icon
  }}</span>
</template>

<style scoped>
.file-icon {
  width: var(--file-icon-size, 16px);
  height: var(--file-icon-size, 16px);
  flex: 0 0 var(--file-icon-size, 16px);
  display: inline-grid;
  place-items: center;
  text-align: center;
  color: color-mix(in srgb, var(--file-icon-color), black var(--color-shade));
  font: bold var(--file-icon-font-size, 10px)/1 monospace;
}
</style>
