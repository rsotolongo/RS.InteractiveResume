import type { BioEntry, BioProfile } from './shortBioProfile'

export type BioFormat = 'pdf' | 'docx' | 'json' | 'xml' | 'md'

type Block =
  | { kind: 'title' | 'subtitle' | 'text' | 'bullet'; text: string }
  | { kind: 'heading'; text: string }
  | { kind: 'entry'; text: string; detail: string }

const headings: Record<
  string,
  Record<'summary' | 'skills' | 'experience' | 'projects' | 'education', string>
> = {
  en: {
    summary: 'Summary',
    skills: 'Skills',
    experience: 'Experience',
    projects: 'Projects',
    education: 'Education',
  },
  es: {
    summary: 'Resumen',
    skills: 'Habilidades',
    experience: 'Experiencia',
    projects: 'Proyectos',
    education: 'Educación',
  },
}

function entryBlocks(entries: BioEntry[]): Block[] {
  return entries.flatMap((entry) => [
    {
      kind: 'entry' as const,
      text: [entry.title, entry.organization].filter(Boolean).join(' - '),
      detail: [entry.period, entry.location].filter(Boolean).join(' | '),
    },
    ...entry.details.map((detail) => ({ kind: 'bullet' as const, text: detail })),
  ])
}

function section(heading: string, body: Block[]): Block[] {
  return body.length ? [{ kind: 'heading', text: heading }, ...body] : []
}

export function documentBlocks(profile: BioProfile): Block[] {
  const labels = headings[profile.locale] ?? headings.en
  const contact = [
    profile.location,
    profile.contact.email,
    profile.contact.phone,
    profile.contact.websiteUrl,
  ].filter((item): item is string => item !== null)
  const summary: Block[] = profile.summary ? [{ kind: 'text', text: profile.summary }] : []
  const skills: Block[] = profile.skills.length
    ? [{ kind: 'text', text: profile.skills.join(', ') }]
    : []
  const header: Block[] = [{ kind: 'title', text: profile.fullName }]
  if (profile.headline) header.push({ kind: 'subtitle', text: profile.headline })
  if (contact.length) header.push({ kind: 'text', text: contact.join(' | ') })

  return [
    ...header,
    ...section(labels.summary, summary),
    ...section(labels.skills, skills),
    ...section(labels.experience, entryBlocks(profile.experiences)),
    ...section(labels.projects, entryBlocks(profile.projects)),
    ...section(labels.education, entryBlocks(profile.educations)),
  ]
}

function xmlEscape(value: string): string {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
}

const NL = '\n'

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

export function toJson(profile: BioProfile): string {
  return JSON.stringify(profile, null, 2) + '\n'
}

export function toXml(profile: BioProfile): string {
  return '<?xml version="1.0" encoding="UTF-8"?>\n' + xmlNode('profile', profile, 0) + '\n'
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

function markdownChunk(block: Block): string {
  const text = markdownEscape(block.text)
  const detail = 'detail' in block && block.detail ? NL + NL + markdownEscape(block.detail) : ''
  const chunks: Record<Block['kind'], string> = {
    title: `# ${text}`,
    subtitle: text,
    heading: `## ${text}`,
    entry: `### ${text}${detail}`,
    bullet: `- ${text}`,
    text,
  }
  return chunks[block.kind]
}

export function toMarkdown(profile: BioProfile): string {
  const chunks: string[] = []
  let previous: Block['kind'] | null = null
  for (const block of documentBlocks(profile)) {
    const chunk = markdownChunk(block)
    if (block.kind === 'bullet' && previous === 'bullet') {
      chunks[chunks.length - 1] += NL + chunk
    } else {
      chunks.push(chunk)
    }
    previous = block.kind
  }
  return chunks.join(NL + NL) + NL
}

async function toPdf(profile: BioProfile): Promise<Blob> {
  const { jsPDF } = await import('jspdf')
  const pdf = new jsPDF({ unit: 'pt', format: 'a4' })
  const margin = 48
  const width = pdf.internal.pageSize.getWidth() - margin * 2
  const bottom = pdf.internal.pageSize.getHeight() - margin
  let y = margin

  const write = (
    line: string,
    size: number,
    style: 'normal' | 'bold',
    indent = 0,
    gap = 4,
    color = 0,
  ) => {
    pdf.setFont('helvetica', style)
    pdf.setFontSize(size)
    pdf.setTextColor(color)
    for (const part of pdf.splitTextToSize(line, width - indent) as string[]) {
      if (y + size > bottom) {
        pdf.addPage()
        y = margin
      }
      pdf.text(part, margin + indent, y + size)
      y += size * 1.3
    }
    y += gap
  }

  for (const block of documentBlocks(profile)) {
    if (block.kind === 'title') write(block.text, 22, 'bold', 0, 2)
    else if (block.kind === 'subtitle') write(block.text, 13, 'normal', 0, 2, 70)
    else if (block.kind === 'heading') {
      y += 8
      write(block.text.toUpperCase(), 11, 'bold', 0, 4)
      pdf.setDrawColor(150)
      pdf.line(margin, y - 4, margin + width, y - 4)
    } else if (block.kind === 'entry') {
      write(block.text, 11, 'bold', 0, 0)
      write(block.detail, 9, 'normal', 0, 3, 90)
    } else if (block.kind === 'bullet') write('- ' + block.text, 10, 'normal', 10, 2)
    else write(block.text, 10, 'normal')
  }
  return pdf.output('blob')
}

async function toDocx(profile: BioProfile): Promise<Blob> {
  const { Document, HeadingLevel, Packer, Paragraph, TextRun } = await import('docx')
  const paragraphs = documentBlocks(profile).map((block) => {
    let paragraph: InstanceType<typeof Paragraph>
    if (block.kind === 'title') {
      paragraph = new Paragraph({ heading: HeadingLevel.TITLE, text: block.text })
    } else if (block.kind === 'heading') {
      paragraph = new Paragraph({ heading: HeadingLevel.HEADING_1, text: block.text })
    } else if (block.kind === 'subtitle') {
      paragraph = new Paragraph({ children: [new TextRun({ text: block.text, italics: true })] })
    } else if (block.kind === 'entry') {
      paragraph = new Paragraph({
        spacing: { before: 120 },
        children: [
          new TextRun({ text: block.text, bold: true }),
          new TextRun({ text: block.detail, break: 1, size: 18, color: '555555' }),
        ],
      })
    } else if (block.kind === 'bullet') {
      paragraph = new Paragraph({ text: block.text, bullet: { level: 0 } })
    } else {
      paragraph = new Paragraph({ text: block.text })
    }
    return paragraph
  })
  return Packer.toBlob(new Document({ sections: [{ children: paragraphs }] }))
}

export async function exportBio(format: string, profile: BioProfile): Promise<Blob> {
  let blob: Blob
  if (format === 'pdf') blob = await toPdf(profile)
  else if (format === 'docx') blob = await toDocx(profile)
  else if (format === 'json') blob = new Blob([toJson(profile)], { type: 'application/json' })
  else if (format === 'xml') blob = new Blob([toXml(profile)], { type: 'application/xml' })
  else if (format === 'md') blob = new Blob([toMarkdown(profile)], { type: 'text/markdown' })
  else throw new RangeError('Unsupported download format: ' + format)
  return blob
}
