<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, ref, watch, watchPostEffect } from 'vue'
import { interactions, type TerminalCommand, type TerminalOutputLine } from '../data/interactions.js'
import TerminalOutputLineView from './TerminalOutputLine.vue'

const props = defineProps<{ application: string | null }>()
const commands = computed(() =>
  interactions.find(entry => entry.application === props.application)?.commands ?? [],
)
const generalCommands = {
  clear: 'Clear the terminal.',
  help: 'List the available commands.',
}
const input = ref('')
const commandInput = ref<HTMLInputElement>()
const lines = ref<(TerminalOutputLine | { command: string })[]>([])
const error = ref('')
const busy = ref(false)
const session = ref<HTMLDivElement>()
const resultDialog = ref<HTMLDialogElement>()
const result = ref<TerminalCommand>()
let timer: number | undefined

watch([() => lines.value.length, busy], async ([, running], [, wasRunning]) => {
  await nextTick()
  if (session.value) session.value.scrollTop = session.value.scrollHeight
  const focused = document.activeElement
  if (wasRunning && !running && !resultDialog.value?.open &&
    (focused === document.body || session.value?.contains(focused))) {
    focusPrompt()
  }
}, { flush: 'post' })

function focusPrompt() {
  commandInput.value?.focus({ preventScroll: true })
}

watchPostEffect(focusPrompt)
onBeforeUnmount(() => window.clearTimeout(timer))

function printOutput(command: TerminalCommand, index: number) {
  if (index < command.output.length) lines.value.push(command.output[index])

  if (index + 1 < command.output.length) {
    timer = window.setTimeout(() => printOutput(command, index + 1), 75)
  } else {
    busy.value = false
    if (command.instructions?.includes('showResultDialog = true')) {
      result.value = command
      resultDialog.value?.showModal()
    }
  }
}

function submit() {
  const entered = input.value.trim()

  if (!busy.value && entered) {
    const command = entered === 'help'
      ? {
        input: 'help',
        description: generalCommands.help,
        output: [
          ...Object.entries(generalCommands).map(([name, description]) => name + ' — ' + description),
          ...commands.value.map(item => item.input + ' — ' + item.description),
        ],
      }
      : commands.value.find(item => item.input === entered)

    if (entered === 'clear') {
      lines.value = []
      input.value = ''
      error.value = ''
    } else if (command) {
      error.value = ''
      busy.value = true
      lines.value.push({ command: command.input })
      input.value = ''
      printOutput(command, 0)
    } else {
      error.value = 'Command not available for ' + props.application + '.'
    }
  }
}
</script>

<template>
  <div class="terminal" @click="focusPrompt">
    <button type="button" class="terminal-title">Terminal</button>
    <div v-if="application" ref="session" class="session">
      <div class="transcript" role="log" aria-label="Terminal output">
        <div v-for="(line, index) in lines" :key="index">
          <template v-if="typeof line !== 'string' && !Array.isArray(line)"><span class="prompt-label">{{ application }}&gt;</span>{{ ' ' + line.command }}</template>
          <TerminalOutputLineView v-else :line="line" />
        </div>
      </div>
      <form v-show="!busy" class="prompt" @submit.prevent="submit">
        <label class="prompt-label" for="terminal-command">{{ application }}&gt;</label>
        <input
          id="terminal-command"
          ref="commandInput"
          v-model="input"
          :aria-label="'Terminal command for ' + application"
          autocomplete="off"
          spellcheck="false"
          @input="error = ''"
        />
      </form>
      <p v-if="error" class="error" role="alert">{{ error }}</p>
    </div>
    <p v-else>Open an application to use the terminal.</p>
  </div>

  <dialog ref="resultDialog" aria-labelledby="terminal-result-title" @close="focusPrompt">
    <h2 id="terminal-result-title">{{ application }} simulated result</h2>
    <pre v-if="result"><template v-for="(line, index) in result.output" :key="index"><TerminalOutputLineView :line="line" />{{ index < result.output.length - 1 ? '\n' : '' }}</template></pre>
    <form method="dialog">
      <button autofocus>Close</button>
    </form>
  </dialog>
</template>

<style scoped>
.terminal { height: 100%; display: flex; flex-direction: column; font: 13px/1.5 monospace; }
.terminal-title { align-self: flex-start; padding: 6px 14px; background: none; border: 0; border-bottom: 2px solid var(--accent); border-radius: 0; font: 11px/1.4 'Segoe UI', system-ui, sans-serif; text-transform: uppercase; }
.session { flex: 1; min-height: 0; overflow: auto; scrollbar-color: var(--scroll-thumb) var(--bg); scrollbar-width: thin; }
.transcript { padding: 0 10px; white-space: pre-wrap; overflow-wrap: anywhere; }
.transcript:not(:empty) { padding-top: 6px; }
.transcript > div { min-height: 1.5em; }
.prompt { display: flex; align-items: center; gap: 8px; padding: 4px 10px; }
.prompt-label { color: var(--terminal-prompt); }
.prompt input { flex: 1; min-width: 0; min-height: 28px; font: inherit; color: inherit; padding: 0; background: transparent; border: 0; outline: none; }
button { min-height: 28px; padding: 0 10px; color: inherit; background: var(--bg-hover); border: 1px solid var(--control-border); border-radius: 3px; cursor: pointer; }
p { margin: 8px 10px; }
.error { color: var(--terminal-error); }
dialog { width: min(480px, calc(100% - 32px)); max-height: calc(100% - 32px); padding: 16px; color: var(--fg); background: var(--bg-panel); border: 1px solid var(--control-border); border-radius: 8px; }
dialog::backdrop { background: rgb(0 0 0 / 60%); }
h2 { margin: 0 0 10px; font-size: 16px; }
pre { white-space: pre-wrap; overflow-wrap: anywhere; }
dialog form { text-align: right; }
@media (max-width: 767px) { button, .prompt input { min-height: 44px; } }
</style>
