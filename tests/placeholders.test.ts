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

  it('resolveOutput_httpdToken_formatsTheUtcApacheLogTimestamp', () => {
    const moment = new Date(Date.UTC(2026, 11, 9, 14, 1, 0, 644))
    expect(resolveOutput(['[{{httpd}}]'], moment)).toEqual(['[Wed Dec 09 14:01:00.644000 2026]'])
  })

  it('resolveOutput_isoFileToken_replacesColonsAndDotsWithUnderscores', () => {
    const moment = new Date(Date.UTC(2026, 11, 9, 16, 30, 11, 320))
    expect(resolveOutput(['{{isoFile}}'], moment)).toEqual(['2026-12-09T16_30_11_320Z'])
  })

  it('resolveOutput_unknownToken_isLeftUntouched', () => {
    expect(resolveOutput(['{{nope}}'], now)).toEqual(['{{nope}}'])
  })
})
