import type { ComputedRef, MaybeRefOrGetter, ShallowRef } from 'vue'

interface CardProfile {
  fullName: string
  contact: {
    email: string | null
    phone: string | null
    websiteUrl: string | null
  }
}

export function useProfile(slug: MaybeRefOrGetter<string>): {
  profile: Readonly<ShallowRef<CardProfile | null>>
  status: ComputedRef<'ready' | 'loading' | 'unavailable'>
}
