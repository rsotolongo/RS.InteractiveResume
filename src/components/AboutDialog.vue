<script setup lang="ts">
import { onMounted, ref } from 'vue'

defineEmits<{ close: [] }>()
const dialog = ref<HTMLDialogElement>()
onMounted(() => dialog.value?.showModal())
</script>

<template>
  <dialog
    ref="dialog"
    aria-labelledby="about-title"
    @close="$emit('close')"
    @click.self="dialog?.close()"
  >
    <form method="dialog">
      <h2 id="about-title">Interactive Resume</h2>
      <p>Version 0.1.0</p>
      <p>A minimal Visual Studio-style shell built with Vue.</p>
      <p>
        <a
          href="https://github.com/rsotolongo/RS.InteractiveResume"
          target="_blank"
          rel="noopener noreferrer"
          >github.com/rsotolongo/RS.InteractiveResume</a
        >
      </p>
      <div class="actions">
        <button autofocus>OK</button>
      </div>
    </form>
  </dialog>
</template>

<style scoped>
dialog::backdrop {
  background: rgba(0, 0, 0, 0.5);
}
dialog {
  width: min(380px, calc(100% - 32px));
  max-height: calc(100% - 32px);
  margin: auto;
  padding: 0;
  color: var(--fg);
  background: var(--bg-menu);
  border: 1px solid var(--control-border);
  border-radius: 8px;
}
form {
  padding: 20px;
}
a {
  color: var(--accent);
  overflow-wrap: anywhere;
}
h2 {
  margin: 0 0 8px;
  font-size: 16px;
}
.actions {
  display: flex;
  justify-content: flex-end;
  margin-top: 16px;
}
button {
  min-width: var(--control-min-width);
  min-height: var(--control-height);
  padding: 0 20px;
  background: var(--accent);
  border: 0;
  border-radius: var(--control-radius);
  color: #fff;
  cursor: pointer;
}
</style>
