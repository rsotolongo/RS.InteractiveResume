export type ExportFormat = 'pdf' | 'docx' | 'json' | 'xml' | 'md'

export const NL = '\n'

function xmlEscape(value: string): string {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
}

function xmlItemName(name: string): string {
  return name.replace(/s$/, '')
}

export function xmlNode(name: string, value: unknown, depth: number): string {
  const pad = '  '.repeat(depth)
  const children = (nodes: [string, unknown][]) =>
    nodes.map(([key, child]) => xmlNode(key, child, depth + 1)).join(NL)
  const wrap = (body: string) =>
    body ? `${pad}<${name}>${NL}${body}${NL}${pad}</${name}>` : `${pad}<${name}/>`

  if (Array.isArray(value)) return wrap(children(value.map((item) => [xmlItemName(name), item])))
  if (value !== null && typeof value === 'object') return wrap(children(Object.entries(value)))
  return `${pad}<${name}>${value === null ? '' : xmlEscape(String(value))}</${name}>`
}

function markupUtilsUrl(): string {
  const configured =
    import.meta.env.MARKUP_UTILS_BASE_URL || 'https://markup-utils-aymg466r6q-uc.a.run.app'
  return configured.replace(/\/+$/, '')
}

export function xmlDocument(size: 'short' | 'full', profile: { locale: string }): string {
  const baseUrl = markupUtilsUrl()
  const stylesheet = `${baseUrl}/xslt/${size}-bio-${profile.locale}`
  const root =
    '<profile xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"' +
    ` xsi:noNamespaceSchemaLocation="${baseUrl}/xsd/${size}-bio">`
  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    `<?xml-stylesheet type="text/xsl" href="${stylesheet}"?>`,
    xmlNode('profile', profile, 0).replace('<profile>', root),
    '',
  ].join(NL)
}

const markdownUrl = /(https?:\/\/[^\s<>]*[^\s<>.,;:!?)\]]|[\w.+-]+@[\w-]+(?:\.[\w-]+)+)/

export function markdownEscape(value: string): string {
  return value
    .replace(/\r\n?/g, NL)
    .replace(/\n(?:[ \t]*\n){2,}/g, NL + NL)
    .split(markdownUrl)
    .map((part, index) =>
      index % 2 ? `<${part}>` : part.replace(/[\\`*_[\]<>]/g, (char) => `\\${char}`),
    )
    .join('')
}

export function joinMarkdown<TBlock extends { kind: string }>(
  blocks: TBlock[],
  toChunk: (block: TBlock) => string,
): string {
  const chunks: string[] = []
  let previous: string | null = null
  for (const block of blocks) {
    const chunk = toChunk(block)
    if (block.kind === 'bullet' && previous === 'bullet') {
      chunks[chunks.length - 1] += NL + chunk
    } else {
      chunks.push(chunk)
    }
    previous = block.kind
  }
  return chunks.join(NL + NL) + NL
}

interface Writers<TProfile> {
  pdf: (profile: TProfile) => Promise<Blob>
  docx: (profile: TProfile) => Promise<Blob>
  xml: (profile: TProfile) => string
  md: (profile: TProfile) => string
}

const textBlob = (text: string, type: string) => Promise.resolve(new Blob([text], { type }))

export function exportProfile<TProfile>(
  format: string,
  profile: TProfile,
  writers: Writers<TProfile>,
): Promise<Blob> {
  const formats: Record<ExportFormat, () => Promise<Blob>> = {
    pdf: () => writers.pdf(profile),
    docx: () => writers.docx(profile),
    json: () => textBlob(JSON.stringify(profile, null, 2) + NL, 'application/json'),
    xml: () => textBlob(writers.xml(profile), 'application/xml'),
    md: () => textBlob(writers.md(profile), 'text/markdown'),
  }
  if (!Object.hasOwn(formats, format)) {
    return Promise.reject(new RangeError('Unsupported download format: ' + format))
  }
  return formats[format as ExportFormat]()
}
