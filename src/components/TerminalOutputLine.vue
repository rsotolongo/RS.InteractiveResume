<script setup lang="ts">
import type { TerminalColor, TerminalOutputLine } from '../data/terminalCommands.js'

defineProps<{ line: TerminalOutputLine }>()

const palette: Record<TerminalColor, string> = {
  black: '#151515',
  red: '#f17c7c',
  green: '#65cc63',
  yellow: '#efd16e',
  blue: '#75adff',
  magenta: '#df85df',
  cyan: '#60bce8',
  white: '#ebebeb',
  muted: '#929292',
}
</script>

<template>
  <template v-if="typeof line === 'string'">{{ line }}</template>
  <template v-else>
    <span
      v-for="(part, index) in line"
      :key="index"
      :data-color="part.color"
      :style="{
        color:
          part.color &&
          (part.background
            ? palette[part.color]
            : 'color-mix(in srgb, ' + palette[part.color] + ', black var(--color-shade))'),
        backgroundColor: part.background && palette[part.background],
        fontWeight: part.bold ? 700 : undefined,
        opacity: part.dim ? 0.7 : undefined,
      }"
      >{{ part.text }}</span
    >
  </template>
</template>
