<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { loadFullBio } from '../services/fullBioElement'

defineProps<{ slug: string; locale: string }>()

const failed = ref(false)

onMounted(async () => {
  try {
    await loadFullBio()
  } catch (error) {
    console.error('full_bio_load_failed', error)
    failed.value = true
  }
})
</script>

<template>
  <p v-if="failed" class="error" role="alert">Could not load the full bio.</p>
  <full-bio v-else :slug="slug" :locale="locale" />
</template>
