<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { loadShortBio } from '../services/shortBioElement'

defineProps<{ slug: string; locale: string }>()

const failed = ref(false)

onMounted(async () => {
  try {
    await loadShortBio()
  } catch (error) {
    console.error('short_bio_load_failed', error)
    failed.value = true
  }
})
</script>

<template>
  <p v-if="failed" class="error" role="alert">Could not load the short bio.</p>
  <short-bio v-else :slug="slug" :locale="locale" />
</template>
