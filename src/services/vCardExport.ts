import type { BioProfile } from './shortBioProfile'

const CRLF = '\r\n'
const MAX_LINE_BYTES = 75

function escapeText(value: string): string {
  return value
    .replaceAll('\\', '\\\\')
    .replace(/\r\n|\r|\n/g, '\\n')
    .replace(/[,;]/g, '\\$&')
}

function foldLine(line: string): string {
  const encoder = new TextEncoder()
  let bytes = 0
  let folded = ''
  for (const character of line) {
    const length = encoder.encode(character).length
    if (bytes + length > MAX_LINE_BYTES) {
      folded += CRLF + ' '
      bytes = 1
    }
    folded += character
    bytes += length
  }
  return folded
}

function telephoneLine(phone: string | null): string {
  const digits = phone?.replace(/[^\d+]/g, '') ?? ''
  const international = digits.startsWith('+')
  return !digits ? '' : international ? `TEL;VALUE=uri:tel:${digits}` : `TEL:${digits}`
}

export function serializeVCard({ fullName, contact }: BioProfile): string {
  const lines = [
    'BEGIN:VCARD',
    'VERSION:4.0',
    'FN:' + escapeText(fullName),
    contact.email ? 'EMAIL:' + escapeText(contact.email) : '',
    telephoneLine(contact.phone),
    contact.websiteUrl ? 'URL:' + contact.websiteUrl : '',
    'END:VCARD',
  ]
  return lines.filter(Boolean).map(foldLine).join(CRLF) + CRLF
}

export function exportVCard(profile: BioProfile): Blob {
  return new Blob([serializeVCard(profile)], { type: 'text/vcard;charset=utf-8' })
}
