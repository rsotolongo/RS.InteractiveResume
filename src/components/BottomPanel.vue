<script setup lang="ts">
import { ref } from 'vue'

const tabs = ['Output', 'Terminal'] as const
const active = ref<(typeof tabs)[number]>('Output')
</script>

<template>
  <section class="panel" aria-label="Bottom panel">
    <div class="tabs" role="tablist">
      <button
        v-for="tab in tabs"
        :key="tab"
        role="tab"
        :aria-selected="active === tab"
        :class="{ active: active === tab }"
        @click="active = tab"
      >{{ tab }}</button>
    </div>
    <div class="body" role="tabpanel"></div>
  </section>
</template>

<style scoped>
.panel { height: 100%; display: flex; flex-direction: column; background: var(--bg-panel); border: 1px solid var(--border); border-radius: 6px; overflow: hidden; }
.tabs { display: flex; flex: none; background: var(--bg-panel); }
.tabs button {
  background: none;
  border: 0;
  border-bottom: 2px solid transparent;
  padding: 6px 14px;
  text-transform: uppercase;
  font-size: 11px;
  color: var(--fg-dim);
  cursor: pointer;
}
.tabs button.active { color: #fff; border-bottom-color: var(--accent); }
.body { flex: 1; overflow: auto; }
@media (max-width: 767px) { .tabs button { padding: 12px 16px; } }
</style>
