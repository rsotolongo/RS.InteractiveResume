<script setup lang="ts">
import { clamp } from '../composables/useResizable'

defineOptions({ name: 'PanelSplitter' })

const props = defineProps<{
  orientation: 'vertical' | 'horizontal'
  label: string
  controls: string
  size: number
  min: number
  max: number
  invert?: boolean
}>()
const emit = defineEmits<{ resize: [size: number] }>()

const isVertical = () => props.orientation === 'vertical'

function onPointerDown(event: PointerEvent) {
  const target = event.currentTarget as HTMLElement
  target.setPointerCapture(event.pointerId)
  const origin = isVertical() ? event.clientX : event.clientY
  const startSize = props.size
  const sign = props.invert ? -1 : 1

  const move = (e: PointerEvent) => {
    const delta = ((isVertical() ? e.clientX : e.clientY) - origin) * sign
    emit('resize', clamp(startSize + delta, props.min, props.max))
  }
  const up = () => {
    target.removeEventListener('pointermove', move)
    target.removeEventListener('pointerup', up)
    target.removeEventListener('pointercancel', up)
  }
  target.addEventListener('pointermove', move)
  target.addEventListener('pointerup', up)
  target.addEventListener('pointercancel', up)
}

function onKeydown(event: KeyboardEvent) {
  const grow = isVertical() ? 'ArrowRight' : 'ArrowDown'
  const shrink = isVertical() ? 'ArrowLeft' : 'ArrowUp'
  const sign = props.invert ? -1 : 1
  const step = 16
  if (event.key === grow) emit('resize', clamp(props.size + step * sign, props.min, props.max))
  else if (event.key === shrink)
    emit('resize', clamp(props.size - step * sign, props.min, props.max))
  else return
  event.preventDefault()
}
</script>

<template>
  <div
    class="splitter"
    :class="orientation"
    role="separator"
    :aria-label="label"
    :aria-controls="controls"
    :aria-orientation="orientation"
    :aria-valuenow="Math.round(size)"
    :aria-valuemin="min"
    :aria-valuemax="max"
    tabindex="0"
    @pointerdown.prevent="onPointerDown"
    @keydown="onKeydown"
  />
</template>

<style scoped>
.splitter {
  --line: var(--border);
  --dots: #6b6b6b;
  touch-action: none;
  flex: none;
  position: relative;
  z-index: 2;
  background-repeat: no-repeat;
}
.splitter:active {
  --line: var(--accent);
  --dots: var(--accent);
}
@media (hover: hover) {
  .splitter:hover {
    --line: var(--accent);
    --dots: var(--accent);
  }
}
.vertical {
  width: 8px;
  cursor: col-resize;
  background-image:
    linear-gradient(var(--line), var(--line)), linear-gradient(var(--line), var(--line));
  background-size: 1px 100%;
  background-position:
    1px 0,
    6px 0;
}
.horizontal {
  height: 8px;
  cursor: row-resize;
  background-image:
    linear-gradient(var(--line), var(--line)), linear-gradient(var(--line), var(--line));
  background-size: 100% 1px;
  background-position:
    0 1px,
    0 6px;
}
.splitter::before {
  content: '';
  position: absolute;
  left: 50%;
  top: 50%;
  transform: translate(-50%, -50%);
  background-image: radial-gradient(circle, var(--dots) 1px, transparent 1.5px);
  background-size: 4px 4px;
}
.vertical::before {
  width: 4px;
  height: 16px;
  background-repeat: repeat-y;
}
.horizontal::before {
  width: 16px;
  height: 4px;
  background-repeat: repeat-x;
}
.splitter::after {
  content: '';
  position: absolute;
}
.vertical::after {
  inset: 0 -4px;
}
.horizontal::after {
  inset: -4px 0;
}
@media (pointer: coarse) {
  .vertical::after {
    inset: 0 -12px;
  }
  .horizontal::after {
    inset: -12px 0;
  }
}
</style>
