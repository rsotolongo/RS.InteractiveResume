import { describe, expect, it } from 'vitest'
import { resolveOutput } from '../src/services/placeholders'

const now = new Date(2026, 11, 6, 21, 3, 5)

describe('resolveOutput', () => {
  it('resolveOutput_stringAndSegmentTokens_usesTheGivenMoment', () => {
    const output = resolveOutput(
      ['at {{time}}', [{ text: '{{time24}}', dim: true }, { text: ' - {{iso}}' }]],
      now,
    )
    expect(output).toEqual([
      'at 9:03:05 PM',
      [{ text: '21:03:05', dim: true }, { text: ` - ${now.toISOString()}` }],
    ])
  })

  it.each([
    [0, '12:00:00 AM'],
    [12, '12:00:00 PM'],
    [13, '1:00:00 PM'],
  ])('resolveOutput_hour%i_formatsTwelveHourClock', (hour, expected) => {
    expect(resolveOutput(['{{time}}'], new Date(2026, 0, 1, hour))).toEqual([expected])
  })

  it('resolveOutput_epochToken_usesTheGivenMomentInMilliseconds', () => {
    expect(resolveOutput(['{{epoch}}'], now)).toEqual([String(now.getTime())])
  })

  it('resolveOutput_unknownToken_isLeftUntouched', () => {
    expect(resolveOutput(['{{nope}}'], now)).toEqual(['{{nope}}'])
  })
})
