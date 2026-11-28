import { effectScope } from 'vue'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { useProfile } from '../src/services/profileService.js'

afterEach(() => {
  vi.unstubAllEnvs()
  vi.restoreAllMocks()
})

describe('profile API configuration', () => {
  it('uses the bundled profile when no API is configured', () => {
    vi.stubEnv('VITE_PROFILE_API_BASE_URL', '')
    const fetch = vi.spyOn(globalThis, 'fetch')
    const scope = effectScope()
    try {
      const { profile } = scope.run(() => useProfile('rsotolongo'))!
      expect(profile.value?.fullName).toBe('Ricardo Sotolongo')
      expect(fetch).not.toHaveBeenCalled()
    } finally {
      scope.stop()
    }
  })

  it.each([true, false])('retains the bundled profile until the API responds successfully (%s)', async (ok) => {
    vi.stubEnv('VITE_PROFILE_API_BASE_URL', 'https://profiles.example.com/api/')
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {})
    const fetch = vi.spyOn(globalThis, 'fetch').mockResolvedValue(ok
      ? new Response(JSON.stringify({ fullName: 'Live Profile' }), { status: 200 })
      : new Response(null, { status: 503 }))
    const scope = effectScope()
    try {
      const { profile } = scope.run(() => useProfile('rsotolongo'))!
      expect(profile.value?.fullName).toBe('Ricardo Sotolongo')
      expect(fetch).toHaveBeenCalledWith('https://profiles.example.com/api/v1/profile/rsotolongo', expect.any(Object))
      if (!ok) await vi.waitFor(() => expect(warn).toHaveBeenCalled())
      await vi.waitFor(() => expect(profile.value?.fullName).toBe(ok ? 'Live Profile' : 'Ricardo Sotolongo'))
    } finally {
      scope.stop()
    }
  })
})
