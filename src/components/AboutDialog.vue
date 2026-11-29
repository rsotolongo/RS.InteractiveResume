<script setup lang="ts">
defineEmits<{ close: [] }>()
</script>

<template>
  <div class="backdrop" @click.self="$emit('close')" @keydown.esc="$emit('close')">
    <div class="dialog" role="dialog" aria-modal="true" aria-labelledby="about-title">
      <h2 id="about-title">Interactive Resume</h2>
      <p>Version 0.1.0</p>
      <p>A minimal Visual Studio-style shell built with Vue.</p>
      <button autofocus @click="$emit('close')">OK</button>
    </div>
  </div>
</template>

<style scoped>
.backdrop {
  position: fixed;
  inset: 0;
  z-index: 100;
  display: grid;
  place-items: center;
  background: rgba(0, 0, 0, 0.5);
  padding: 16px;
}
.dialog {
  width: min(380px, 100%);
  padding: 20px;
  background: var(--bg-menu);
  border: 1px solid var(--border);
}
h2 {
  margin: 0 0 8px;
  font-size: 16px;
}
button {
  margin-top: 8px;
  padding: 8px 20px;
  background: var(--accent);
  border: 0;
  color: #fff;
  cursor: pointer;
}
</style>
