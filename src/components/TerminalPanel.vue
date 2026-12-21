<script setup lang="ts">
import { computed, type Component, onBeforeUnmount, ref, watch, watchPostEffect } from 'vue'
import {
  terminalCommands,
  type TerminalCommand,
  type TerminalOutputLine,
} from '../data/terminalCommands.js'
import BusinessCard from '../../vendor/RS.ResumeApps/BusinessCard/components/BusinessCard.vue'
import DevTools from '../../vendor/RS.ResumeApps/DevToolsComponents/components/DevTools.vue'
import { parseComponentOutput } from '../services/componentOutput'
import { saveBlob, saveLink } from '../services/download'
import { resolveOutput } from '../services/placeholders'
import { exportFullBio } from '../services/fullBioExport'
import { loadFullBioProfile } from '../services/fullBioProfile'
import { exportBio } from '../services/shortBioExport'
import { loadBioProfile } from '../services/shortBioProfile'
import { exportVCard } from '../services/vCardExport'
import DownloadButton from './DownloadButton.vue'
import SelectMenu from './SelectMenu.vue'
import FullBio from './FullBio.vue'
import PortfolioLanding from './PortfolioLanding.vue'
import ShortBio from './ShortBio.vue'
import TerminalOutputLineView from './TerminalOutputLine.vue'

type HelpRow = { name: string; description: string }
type OutputLine = TerminalOutputLine | HelpRow

const props = withDefaults(defineProps<{ application: string | null; autoFocus?: boolean }>(), {
  autoFocus: true,
})
const localeNames: Record<string, string> = { en: 'English', es: 'Spanish' }
const applicationEntry = computed(() =>
  terminalCommands.find((entry) => entry.application === props.application),
)
const commands = computed(() => applicationEntry.value?.commands ?? [])
const outputTitle = computed(() => applicationEntry.value?.name ?? props.application)
const locales = computed(() => applicationEntry.value?.locales ?? [])
const localeOptions = computed(() =>
  locales.value.map((code) => ({ value: code, label: localeNames[code] ?? code })),
)
const downloadFormats = computed(() => applicationEntry.value?.downloadFormats ?? [])
const selectedLocale = ref('en')
const outputComponents: Record<string, Component> = {
  BusinessCard,
  DevTools,
  FullBio,
  ShortBio,
  'portfolio-landing': PortfolioLanding,
}
const outputComponent = computed(() => {
  const parsed = parseComponentOutput(applicationEntry.value?.outputDialog ?? '', {
    selectedLocale: selectedLocale.value,
  })
  const component = parsed && outputComponents[parsed.tag]
  return component ? { component, props: parsed.props } : undefined
})
const generalCommands = {
  clear: 'Clear the terminal.',
  help: 'List the available commands.',
}
const helpRows = computed(() => [
  ...Object.entries(generalCommands).map(([name, description]) => ({ name, description })),
  ...commands.value.map(({ input, description }) => ({ name: input, description })),
])
const helpColumn = computed(() => Math.max(...helpRows.value.map(({ name }) => name.length)) + 'ch')

const input = ref('')
const commandInput = ref<HTMLInputElement>()
const lines = ref<(OutputLine | { command: string })[]>([])
const busy = ref(false)
const transcript = ref<HTMLDivElement>()
const outputDialog = ref<HTMLDialogElement>()
const outputCommand = ref<TerminalCommand>()
const businessCard = ref<InstanceType<typeof BusinessCard>>()
const setOutputComponent = (instance: unknown) => {
  businessCard.value = instance as InstanceType<typeof BusinessCard> | undefined
}
const downloading = ref(false)
const downloadError = ref(false)
let timer: number | undefined

watch(
  () => lines.value.length,
  () => {
    const log = transcript.value
    if (log && document.activeElement !== log) log.scrollTop = log.scrollHeight
  },
  { flush: 'post' },
)

function focusPrompt() {
  if (document.getSelection()?.isCollapsed !== false) {
    commandInput.value?.focus({ preventScroll: true })
  }
}

function closeOutputDialog() {
  outputCommand.value = undefined
  selectedLocale.value = 'en'
  downloadError.value = false
}

function dismissOutputBackdrop(event: MouseEvent) {
  const dialog = outputDialog.value
  const bounds = dialog?.getBoundingClientRect()
  if (
    bounds &&
    (event.clientX < bounds.left ||
      event.clientX > bounds.right ||
      event.clientY < bounds.top ||
      event.clientY > bounds.bottom)
  ) {
    dialog?.close()
  }
}

async function exportCard(format: string, fileName: string) {
  const card = businessCard.value?.downloadTarget
  if (!card) throw new Error('The business card is not ready to download')
  const { toJpeg, toPng } = await import('html-to-image')
  const options = { pixelRatio: 2, skipFonts: true, backgroundColor: '#ffffff' }
  saveLink(format === 'jpg' ? await toJpeg(card, options) : await toPng(card, options), fileName)
}

async function exportContact(fileName: string) {
  saveBlob(exportVCard(await loadBioProfile('rsotolongo', 'en')), fileName)
}

async function exportBioFile(format: string, fileName: string) {
  const blob =
    props.application === 'FullBio'
      ? await exportFullBio(format, await loadFullBioProfile('rsotolongo', selectedLocale.value))
      : await exportBio(format, await loadBioProfile('rsotolongo', selectedLocale.value))
  saveBlob(blob, fileName)
}

const downloadNames: Record<string, string> = { ShortBio: 'short-bio', FullBio: 'full-bio' }

async function downloadOutput(format: string) {
  if (!downloading.value) {
    downloadError.value = false
    downloading.value = true
    const bioName = props.application ? downloadNames[props.application] : undefined
    const base = 'Ricardo-Sotolongo-' + (bioName ?? 'business-card')
    try {
      if (bioName) {
        await exportBioFile(format, `${base}-${selectedLocale.value}.${format}`)
      } else if (format === 'vcf') {
        await exportContact(`${base}.${format}`)
      } else {
        await exportCard(format, `${base}.${format}`)
      }
    } catch (error) {
      console.error('output_download_failed', { format, error })
      downloadError.value = true
    } finally {
      downloading.value = false
    }
  }
}

defineExpose({
  execute(command: string) {
    if (!busy.value) {
      input.value = command
      submit()
    }
  },
})

watchPostEffect(() => {
  if (props.autoFocus) focusPrompt()
})
onBeforeUnmount(() => window.clearTimeout(timer))

function printOutput(output: OutputLine[], index: number, command?: TerminalCommand) {
  if (index < output.length) lines.value.push(output[index])

  if (index + 1 < output.length) {
    timer = window.setTimeout(() => printOutput(output, index + 1, command), 75)
  } else {
    if (lines.value.at(-1) !== '') lines.value.push('')
    busy.value = false
    if (command?.instructions?.includes('showOutputDialog = true')) {
      outputCommand.value = command
      outputDialog.value?.showModal()
    }
  }
}

function runCommand(name: string, output: OutputLine[], command?: TerminalCommand) {
  busy.value = true
  lines.value.push({ command: name })
  input.value = ''
  printOutput(output, 0, command)
}

function submit() {
  const entered = input.value.trim()

  if (!busy.value && entered) {
    const command = commands.value.find((item) => item.input === entered)
    if (entered === 'clear') {
      lines.value = []
      input.value = ''
    } else if (entered === 'help') {
      runCommand(entered, ['', [{ text: 'Available commands', bold: true }], '', ...helpRows.value])
    } else if (command) {
      const resolved = { ...command, output: resolveOutput(command.output, new Date()) }
      runCommand(resolved.input, resolved.output, resolved)
    } else {
      runCommand(entered, [
        [{ text: 'Command not available for ' + props.application + '.', color: 'red' }],
      ])
    }
  }
}
</script>

<template>
  <div class="terminal" @click="focusPrompt">
    <button type="button" class="terminal-title">Terminal</button>
    <div v-if="application" class="session">
      <div
        ref="transcript"
        class="transcript"
        role="log"
        :aria-busy="busy"
        aria-label="Terminal output"
        :tabindex="lines.length ? 0 : undefined"
        :style="{ '--help-column': helpColumn }"
      >
        <div v-for="(line, index) in lines" :key="index">
          <TerminalOutputLineView
            v-if="typeof line === 'string' || Array.isArray(line)"
            :line="line"
          />
          <template v-else-if="'command' in line"
            ><span class="prompt-label">{{ application }}&gt;</span
            >{{ ' ' + line.command }}</template
          >
          <div v-else class="help-row">
            <TerminalOutputLineView :line="[{ text: line.name, color: 'green' }]" />
            <span class="help-description">{{ line.description }}</span>
          </div>
        </div>
      </div>
      <form class="prompt" @submit.prevent="submit">
        <label class="prompt-label" for="terminal-command">{{
          busy ? 'Running…' : application + '>'
        }}</label>
        <input
          id="terminal-command"
          ref="commandInput"
          v-model="input"
          :aria-label="'Terminal command for ' + application"
          :readonly="busy"
          enterkeyhint="go"
          autocomplete="off"
          spellcheck="false"
        />
      </form>
    </div>
    <p v-else>Open an application to use the terminal.</p>
  </div>

  <dialog
    ref="outputDialog"
    :class="{
      'business-card-output': application === 'BusinessCard',
      'short-bio-output': application === 'ShortBio',
      'dev-tools-output': application === 'DevTools',
      'full-bio-output': application === 'FullBio',
      'portfolio-landing-output': application === 'PortfolioLanding',
    }"
    aria-labelledby="terminal-output-title"
    @click.self="dismissOutputBackdrop"
    @close="closeOutputDialog"
  >
    <div class="output-header">
      <h2 id="terminal-output-title">{{ outputTitle }}</h2>
      <div v-if="locales.length > 1" class="locale-picker">
        <label for="terminal-output-locale">Language:</label>
        <SelectMenu id="terminal-output-locale" v-model="selectedLocale" :options="localeOptions" />
      </div>
    </div>
    <div class="output-content" role="group" aria-label="Result contents" tabindex="0">
      <component
        :is="outputComponent.component"
        v-if="outputCommand && outputComponent"
        :ref="setOutputComponent"
        v-bind="outputComponent.props"
      />
      <pre
        v-else-if="outputCommand"
      ><template v-for="(line, index) in outputCommand.output" :key="index"><TerminalOutputLineView :line="line" />{{ index < outputCommand.output.length - 1 ? '\n' : '' }}</template></pre>
    </div>
    <p v-if="downloadError" class="error" role="alert">
      Could not download the {{ outputTitle?.toLowerCase() }}.
    </p>
    <form method="dialog" class="output-actions">
      <DownloadButton
        v-if="downloadFormats.length"
        :formats="downloadFormats"
        :busy="downloading"
        :disabled="application === 'BusinessCard' && !businessCard?.downloadTarget"
        @download="downloadOutput"
      />
      <button type="submit" autofocus>Close</button>
    </form>
  </dialog>
</template>

<style scoped>
.terminal {
  height: 100%;
  display: flex;
  flex-direction: column;
  font: 13px/1.5 monospace;
}
.terminal-title {
  align-self: flex-start;
  padding: 6px 14px;
  background: none;
  border: 0;
  border-bottom: 2px solid var(--accent);
  border-radius: 0;
  font:
    11px/1.4 'Segoe UI',
    system-ui,
    sans-serif;
  text-transform: uppercase;
}
.session {
  display: flex;
  flex-direction: column;
  flex: 1;
  min-height: 0;
}
.transcript {
  min-height: 0;
  overflow: auto;
  scrollbar-color: var(--scroll-thumb) var(--bg);
  scrollbar-width: thin;
  white-space: pre-wrap;
  overflow-wrap: anywhere;
}
.transcript:not(:empty) {
  padding: 6px 10px 0;
}
.help-row {
  display: grid;
  grid-template-columns: min(var(--help-column), 54%) minmax(0, 1fr);
  column-gap: 2ch;
  white-space: normal;
}
.transcript > div {
  min-height: 1.5em;
}
.prompt {
  display: flex;
  flex: none;
  align-items: center;
  gap: 8px;
  padding: 4px 10px;
}
.prompt-label {
  color: var(--terminal-prompt);
}
.prompt:focus-within .prompt-label {
  text-decoration: underline;
  text-underline-offset: 0.25em;
}
.prompt input {
  flex: 1;
  min-width: 0;
  min-height: 28px;
  font: inherit;
  color: inherit;
  padding: 0;
  background: transparent;
  border: 0;
  outline: none;
}
button {
  min-height: 28px;
  padding: 0 10px;
  color: inherit;
  background: var(--bg-hover);
  border: 1px solid var(--control-border);
  border-radius: var(--control-radius);
  cursor: pointer;
}
p {
  margin: 8px 10px;
}
.error {
  color: var(--terminal-error);
}
dialog {
  width: min(480px, calc(100% - 32px));
  max-height: calc(100% - 32px);
  padding: 16px;
  color: var(--fg);
  background: var(--bg-panel);
  border: 1px solid var(--control-border);
  border-radius: 8px;
}
.business-card-output {
  width: min(800px, calc(100% - 32px));
}
.short-bio-output,
.dev-tools-output,
.full-bio-output,
.portfolio-landing-output {
  width: min(900px, calc(100% - 32px));
}
dialog[open] {
  display: flex;
  flex-direction: column;
}
.output-content {
  min-height: 0;
  overflow: auto;
  scrollbar-color: var(--scroll-thumb) transparent;
  scrollbar-width: thin;
}
dialog::backdrop {
  background: rgb(0 0 0 / 60%);
}
h2 {
  margin: 0;
  font-size: 16px;
}
.output-header {
  display: flex;
  flex: none;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  margin-bottom: 12px;
  padding-bottom: 12px;
  border-bottom: 1px solid var(--border);
}
.locale-picker {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-left: auto;
}
pre {
  white-space: pre-wrap;
  overflow-wrap: anywhere;
}
.output-actions {
  display: flex;
  flex: none;
  flex-wrap: wrap;
  justify-content: flex-end;
  gap: 8px;
  margin-top: 12px;
}
.output-actions button {
  min-width: var(--control-min-width);
  min-height: var(--control-height);
}
.output-actions button[type='submit'] {
  background: var(--accent);
  color: #fff;
}
.output-actions button:disabled {
  opacity: 0.55;
  cursor: default;
}
@media (max-width: 767px) {
  button,
  .prompt input {
    min-height: 44px;
  }
  .prompt input {
    font-size: 16px;
  }
}
</style>
