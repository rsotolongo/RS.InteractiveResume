import {
  computed,
  shallowRef,
  toValue,
  watch,
  type ComputedRef,
  type MaybeRefOrGetter,
  type ShallowRef,
} from 'vue'
import { profileResponse as fallbackProfileEn } from '../data/profileResponse.en.js'
import { profileResponse as fallbackProfileEs } from '../data/profileResponse.es.js'

interface CardProfile {
  fullName: string
  contact: {
    email: string | null
    phone: string | null
    websiteUrl: string | null
  }
}

type Failure = 'missing' | 'http' | 'server' | 'invalid' | 'timeout' | 'network'
type ProfileStatus = 'ready' | 'loading' | 'unavailable'

const fallbackProfiles: Record<string, typeof fallbackProfileEn> = {
  en: fallbackProfileEn,
  es: fallbackProfileEs,
}

function text(value: unknown): string | null {
  return typeof value === 'string' && value.trim() ? value.trim() : null
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return value !== null && typeof value === 'object' && !Array.isArray(value)
}

function toCardProfile(value: unknown): CardProfile | null {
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

async function requestProfile(
  slug: string,
  locale: string,
  cancellation: AbortSignal,
): Promise<CardProfile | null> {
  const started = performance.now()
  const timeout = AbortSignal.timeout(5000)
  const signal = AbortSignal.any([cancellation, timeout])
  let status = 0
  let failure: Failure | null = null
  let profile: CardProfile | null = null

  try {
    const response = await fetch(
      '/v1/profile/' + encodeURIComponent(slug) + '?locale=' + encodeURIComponent(locale),
      {
        headers: { Accept: 'application/json' },
        signal,
      },
    )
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

export function useProfile(
  slug: MaybeRefOrGetter<string>,
  locale: MaybeRefOrGetter<string> = 'en',
): {
  profile: Readonly<ShallowRef<CardProfile | null>>
  status: ComputedRef<ProfileStatus>
} {
  const profile = shallowRef<CardProfile | null>(null)
  const pending = shallowRef(true)
  const status = computed(() => {
    return profile.value ? 'ready' : pending.value ? 'loading' : 'unavailable'
  })

  watch(
    () => [toValue(slug), toValue(locale)] as const,
    async ([currentSlug, currentLocale], _, onCleanup) => {
      const cancellation = new AbortController()
      onCleanup(() => cancellation.abort())
      const fallbackProfile = fallbackProfiles[currentLocale] ?? fallbackProfileEn
      profile.value = currentSlug === fallbackProfile.slug ? toCardProfile(fallbackProfile) : null
      pending.value = true

      const result = await requestProfile(currentSlug, currentLocale, cancellation.signal)
      if (!cancellation.signal.aborted) {
        profile.value = result ?? profile.value
        pending.value = false
      }
    },
    { immediate: true },
  )

  return { profile, status }
}
