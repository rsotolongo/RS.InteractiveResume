<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { loadPortfolioLanding } from '../services/portfolioLandingElement'

defineProps<{ slug: string }>()

// The element defaults to a localhost API; this origin routes it through the /v1/repositories proxy.
const apiUrl = window.location.origin
const failed = ref(false)

onMounted(async () => {
  try {
    await loadPortfolioLanding()
  } catch (error) {
    console.error('portfolio_landing_load_failed', error)
    failed.value = true
  }
})
</script>

<template>
  <p v-if="failed" class="error" role="alert">Could not load the portfolio landing.</p>
  <portfolio-landing v-else :slug="slug" :api-url="apiUrl" />
</template>
