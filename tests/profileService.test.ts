import { effectScope } from 'vue'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { useProfile } from '../src/services/profileService'

afterEach(() => vi.restoreAllMocks())

describe('profile API configuration', () => {
  it('encodes the profile slug for the same-origin request', async () => {
    const fetch = vi
      .spyOn(globalThis, 'fetch')
      .mockResolvedValue(Response.json({ fullName: 'Live Profile' }))
    const scope = effectScope()
    try {
      const { profile } = scope.run(() => useProfile('team/member'))!
      expect(fetch).toHaveBeenCalledWith('/v1/profile/team%2Fmember', expect.any(Object))
      await vi.waitFor(() => expect(profile.value?.fullName).toBe('Live Profile'))
    } finally {
      scope.stop()
    }
  })

  it.each([true, false])(
    'retains the bundled profile until the API responds successfully (%s)',
    async (ok) => {
      const warn = vi.spyOn(console, 'warn').mockImplementation(() => {})
      const fetch = vi
        .spyOn(globalThis, 'fetch')
        .mockResolvedValue(
          ok
            ? new Response(JSON.stringify({ fullName: 'Live Profile' }), { status: 200 })
            : new Response(null, { status: 503 }),
        )
      const scope = effectScope()
      try {
        const { profile } = scope.run(() => useProfile('rsotolongo'))!
        expect(profile.value?.fullName).toBe('Ricardo Sotolongo')
        expect(fetch).toHaveBeenCalledWith('/v1/profile/rsotolongo', expect.any(Object))
        if (!ok) await vi.waitFor(() => expect(warn).toHaveBeenCalled())
        await vi.waitFor(() =>
          expect(profile.value?.fullName).toBe(ok ? 'Live Profile' : 'Ricardo Sotolongo'),
        )
      } finally {
        scope.stop()
      }
    },
  )
})
