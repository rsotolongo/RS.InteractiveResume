<script setup lang="ts">
import { computed, ref } from 'vue'

interface SelectOption {
  value: string
  label: string
}

const props = defineProps<{ id: string; options: SelectOption[]; autofocus?: boolean }>()
const model = defineModel<string>({ required: true })

const open = ref(false)
const active = ref(0)
const root = ref<HTMLElement>()

const listId = computed(() => props.id + '-listbox')
const optionId = (index: number) => props.id + '-option-' + index
const selectedIndex = computed(() =>
  Math.max(
    props.options.findIndex((option) => option.value === model.value),
    0,
  ),
)
const selectedLabel = computed(() => props.options[selectedIndex.value]?.label ?? '')

function show() {
  active.value = selectedIndex.value
  open.value = true
}

function choose(index: number) {
  model.value = props.options[index].value
  open.value = false
}

function move(step: number) {
  active.value = (active.value + step + props.options.length) % props.options.length
}

function toggle() {
  if (open.value) open.value = false
  else show()
}

function activate() {
  if (open.value) choose(active.value)
  else show()
}

function navigate(step: number) {
  if (open.value) move(step)
  else show()
}

function jump(index: number) {
  if (open.value) active.value = index
}

function closeOnEscape(event: KeyboardEvent) {
  if (open.value) {
    event.preventDefault()
    event.stopPropagation()
    open.value = false
  }
}

function closeOnFocusLeave(event: FocusEvent) {
  if (!root.value?.contains(event.relatedTarget as Node | null)) open.value = false
}
</script>

<template>
  <div ref="root" class="select-menu" @focusout="closeOnFocusLeave">
    <button
      :id="id"
      type="button"
      role="combobox"
      class="select-trigger"
      :autofocus="autofocus"
      aria-haspopup="listbox"
      :aria-expanded="open"
      :aria-controls="listId"
      :aria-activedescendant="open ? optionId(active) : undefined"
      @click="toggle"
      @keydown.down.prevent="navigate(1)"
      @keydown.up.prevent="navigate(-1)"
      @keydown.home="jump(0)"
      @keydown.end="jump(options.length - 1)"
      @keydown.enter.prevent="activate"
      @keydown.space.prevent="activate"
      @keyup.space.prevent
      @keydown.esc="closeOnEscape"
    >
      <span>{{ selectedLabel }}</span>
    </button>
    <ul v-show="open" :id="listId" class="select-list" role="listbox" :aria-labelledby="id">
      <li
        v-for="(option, index) in options"
        :id="optionId(index)"
        :key="option.value"
        role="option"
        :aria-selected="option.value === model"
        :class="{ active: index === active }"
        @mousedown.prevent
        @mouseenter="active = index"
        @click="choose(index)"
      >
        {{ option.label }}
      </li>
    </ul>
  </div>
</template>

<style scoped>
.select-menu {
  position: relative;
}
.select-trigger {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  width: 100%;
  min-height: var(--control-height);
  padding: 0 12px;
  font: inherit;
  color: inherit;
  text-align: left;
  background: var(--bg);
  border: 1px solid var(--control-border);
  border-radius: var(--control-radius);
  cursor: pointer;
}
.select-trigger::after {
  content: '';
  flex: none;
  width: 7px;
  height: 7px;
  margin: -4px 4px 0 0;
  border-right: 2px solid currentColor;
  border-bottom: 2px solid currentColor;
  transform: rotate(45deg);
}
.select-trigger[aria-expanded='true']::after {
  margin: 4px 4px 0 0;
  transform: rotate(225deg);
}
.select-list {
  position: absolute;
  z-index: 10;
  top: 100%;
  left: 0;
  min-width: 100%;
  margin: 4px 0 0;
  padding: 4px;
  list-style: none;
  color: var(--fg);
  background: var(--bg-menu);
  border: 1px solid var(--control-border);
  border-radius: var(--control-radius);
  box-shadow: 0 6px 16px rgb(0 0 0 / 40%);
}
.select-list li {
  min-height: var(--control-height);
  display: flex;
  align-items: center;
  padding: 0 8px;
  border-radius: var(--control-radius);
  white-space: nowrap;
  cursor: pointer;
}
.select-list li.active {
  background: var(--bg-hover);
}
.select-list li[aria-selected='true'] {
  background: var(--picker-selection);
}
</style>
