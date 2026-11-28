import { computed, shallowRef, toValue, watch } from 'vue'
import { profileResponse as fallbackProfile } from '../data/profileResponse.js'

/** @typedef {{ fullName: string, contact: { email: string | null, phone: string | null, websiteUrl: string | null } }} CardProfile */
/** @typedef {'missing' | 'http' | 'server' | 'invalid' | 'timeout' | 'network'} Failure */

/** @param {unknown} value */
function text(value) {
  return typeof value === 'string' && value.trim() ? value.trim() : null
}

/** @param {unknown} value @returns {value is Record<string, unknown>} */
function isRecord(value) {
  return value !== null && typeof value === 'object' && !Array.isArray(value)
}

/** @param {unknown} value @returns {CardProfile | null} */
function toCardProfile(value) {
  const fullName = isRecord(value) ? text(value.fullName) : null
  const contact = isRecord(value) && isRecord(value.contact) ? value.contact : {}
  return fullName
    ? {
        fullName,
        contact: {
          email: text(contact.email),
          phone: text(contact.phone),
          websiteUrl: text(contact.websiteUrl),
        },
      }
    : null
}

/** @param {string} base @param {string} slug @param {AbortSignal} cancellation */
async function requestProfile(base, slug, cancellation) {
  const started = performance.now()
  const timeout = AbortSignal.timeout(5000)
  const signal = AbortSignal.any([cancellation, timeout])
  let status = 0
  /** @type {Failure | null} */
  let failure = null
  /** @type {CardProfile | null} */
  let profile = null

  try {
    const response = await fetch(base.replace(/\/+$/, '') + '/v1/profile/' + encodeURIComponent(slug), {
      headers: { Accept: 'application/json' },
      signal,
    })
    status = response.status
    if (response.ok) {
      profile = toCardProfile(await response.json())
      failure = profile ? null : 'invalid'
    } else {
      failure = status === 404 ? 'missing' : status >= 500 ? 'server' : 'http'
    }
  } catch (error) {
    if (!cancellation.aborted) {
      if (timeout.aborted || (error instanceof DOMException && error.name === 'TimeoutError')) {
        failure = 'timeout'
      } else {
        failure = status >= 200 && status < 300 ? 'invalid' : 'network'
      }
    }
  }

  if (failure && !cancellation.aborted) {
    console.warn('business_card_profile_request_failed', {
      kind: failure,
      status,
      durationMs: Math.round(performance.now() - started),
    })
  }
  return profile
}

/** @param {import('vue').MaybeRefOrGetter<string>} slug */
export function useProfile(slug) {
  /** @type {import('vue').ShallowRef<CardProfile | null>} */
  const profile = shallowRef(null)
  const pending = shallowRef(true)
  const status = computed(() => {
    return profile.value ? 'ready' : pending.value ? 'loading' : 'unavailable'
  })

  watch(
    () => toValue(slug),
    async (currentSlug, _, onCleanup) => {
      const cancellation = new AbortController()
      onCleanup(() => cancellation.abort())
      profile.value = currentSlug === fallbackProfile.slug ? toCardProfile(fallbackProfile) : null
      const base = import.meta.env.VITE_PROFILE_API_BASE_URL?.trim()
      pending.value = Boolean(base)

      if (base) {
        const result = await requestProfile(base, currentSlug, cancellation.signal)
        if (!cancellation.signal.aborted) {
          profile.value = result ?? profile.value
          pending.value = false
        }
      }
    },
    { immediate: true },
  )

  return { profile, status }
}
