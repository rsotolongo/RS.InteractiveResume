import { describe, expect, it } from 'vitest'
import { exportVCard, serializeVCard } from '../src/services/vCardExport'
import type { BioProfile } from '../src/services/shortBioProfile'

const profile = (fullName: string, contact: Partial<BioProfile['contact']> = {}): BioProfile => ({
  slug: 'rsotolongo',
  locale: 'en',
  fullName,
  headline: null,
  location: null,
  contact: { email: null, phone: null, websiteUrl: null, ...contact },
  summary: null,
  skills: [],
  experiences: [],
  projects: [],
  educations: [],
})

describe('serializeVCard', () => {
  it('serializeVCard_fullContact_writesVersion4CardWithCrlfLines', () => {
    const card = serializeVCard(
      profile('Ricardo Sotolongo', {
        email: 'a@b.c',
        phone: '+1 (305) 555-0100',
        websiteUrl: 'https://example.com',
      }),
    )
    expect(card).toBe(
      [
        'BEGIN:VCARD',
        'VERSION:4.0',
        'FN:Ricardo Sotolongo',
        'EMAIL:a@b.c',
        'TEL;VALUE=uri:tel:+13055550100',
        'URL:https://example.com',
        'END:VCARD',
        '',
      ].join('\r\n'),
    )
  })

  it('serializeVCard_missingContactFields_omitsThem', () => {
    expect(serializeVCard(profile('Alex'))).toBe(
      'BEGIN:VCARD\r\nVERSION:4.0\r\nFN:Alex\r\nEND:VCARD\r\n',
    )
  })

  it('serializeVCard_localPhone_usesPlainTelLine', () => {
    expect(serializeVCard(profile('Alex', { phone: '305 555 0100' }))).toContain(
      '\r\nTEL:3055550100\r\n',
    )
  })

  it('serializeVCard_specialCharactersAndLongName_escapesAndFoldsByUtf8Bytes', () => {
    const name = 'a'.repeat(70) + '📇,;\\\nName'
    const card = serializeVCard(profile(name))
    expect(card.split('\r\n').every((line) => new TextEncoder().encode(line).length <= 75)).toBe(
      true,
    )
    expect(card.replaceAll('\r\n ', '')).toContain(`FN:${'a'.repeat(70)}📇\\,\\;\\\\\\nName\r\n`)
  })
})

describe('exportVCard', () => {
  it('exportVCard_profile_returnsVCardBlob', async () => {
    const blob = exportVCard(profile('Alex'))
    expect(blob.type).toBe('text/vcard;charset=utf-8')
    expect(await blob.text()).toContain('FN:Alex')
  })
})
