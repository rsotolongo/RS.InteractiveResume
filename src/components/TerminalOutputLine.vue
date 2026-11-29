<script setup lang="ts">
import type { TerminalColor, TerminalOutputLine } from '../data/terminalCommands.js'

defineProps<{ line: TerminalOutputLine }>()

const darkPalette: Record<TerminalColor, string> = {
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
const lightPalette: Record<TerminalColor, string> = {
  black: '#151515',
  red: '#a82735',
  green: '#24672a',
  yellow: '#765500',
  blue: '#174c9b',
  magenta: '#833b89',
  cyan: '#086077',
  white: '#343434',
  muted: '#556373',
}
</script>

<template>
  <template v-if="typeof line === 'string'">{{ line }}</template>
  <template v-else>
    <span
      v-for="(part, index) in line"
      :key="index"
      :data-color="part.color"
      :class="{ dim: part.dim, badge: part.background }"
      :style="{
        '--terminal-ink-dark':
          part.color && (part.color === 'black' ? '#ebebeb' : darkPalette[part.color]),
        '--terminal-ink-light': part.color && lightPalette[part.color],
        '--terminal-badge-ink': part.background === 'black' ? '#ebebeb' : '#151515',
        backgroundColor: part.background && darkPalette[part.background],
        fontWeight: part.bold ? 700 : undefined,
      }"
      >{{ part.text }}</span
    >
  </template>
</template>

<style scoped>
span {
  --terminal-ink: var(--terminal-ink-dark, var(--fg));
  color: var(--terminal-ink);
}
[data-theme='light'] span {
  --terminal-ink: var(--terminal-ink-light, var(--fg));
}
span.dim {
  color: color-mix(in srgb, var(--terminal-ink), var(--fg-dim) 35%);
}
span.badge {
  color: var(--terminal-badge-ink);
}
</style>
