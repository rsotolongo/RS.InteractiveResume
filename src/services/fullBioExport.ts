import { fullBioBlocks, type FullBioBlock, type Run } from './fullBioDocument'
import type { FullBioProfile } from './fullBioProfile'
import { markdownEscape, xmlNode } from './shortBioExport'

const NL = '\n'
const NAVY = [31, 56, 100] as const
const GREY = 64

export function toJson(profile: FullBioProfile): string {
  return JSON.stringify(profile, null, 2) + NL
}

export function toXml(profile: FullBioProfile): string {
  return '<?xml version="1.0" encoding="UTF-8"?>' + NL + xmlNode('profile', profile, 0) + NL
}

function markdownRuns(runs: Run[], italic: boolean): string {
  const body = runs
    .map((run) =>
      run.bold
        ? `**${markdownEscape(run.text.trimEnd())}**${run.text.slice(run.text.trimEnd().length)}`
        : markdownEscape(run.text),
    )
    .join('')
  return italic
    ? body
        .split(NL)
        .map((line) => (line.trim() ? `*${line.trim()}*` : line))
        .join(NL)
    : body
}

function markdownChunk(block: FullBioBlock): string {
  let chunk: string
  if (block.kind === 'title') chunk = `# ${markdownEscape(block.text)}`
  else if (block.kind === 'headline') chunk = markdownEscape(block.text)
  else if (block.kind === 'heading') chunk = `## ${markdownEscape(block.text)}`
  else if (block.kind === 'entry') {
    chunk = `### ${markdownEscape(block.title)}`
    if (block.meta) chunk += NL + NL + markdownEscape(block.meta)
  } else if (block.kind === 'bullet') chunk = `- ${markdownRuns(block.runs, false)}`
  else chunk = markdownRuns(block.runs, block.italic === true)
  return chunk
}

export function toMarkdown(profile: FullBioProfile): string {
  const chunks: string[] = []
  let previous: FullBioBlock['kind'] | null = null
  for (const block of fullBioBlocks(profile)) {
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

type Pdf = InstanceType<typeof import('jspdf').jsPDF>

function pdfStyle(run: Run, italic: boolean): 'bold' | 'italic' | 'normal' {
  return run.bold ? 'bold' : italic ? 'italic' : 'normal'
}

function wrapRuns(pdf: Pdf, runs: Run[], size: number, width: number, italic: boolean): Run[][] {
  const lines: Run[][] = [[]]
  let used = 0
  const newLine = () => {
    lines.push([])
    used = 0
  }
  pdf.setFontSize(size)
  for (const run of runs) {
    pdf.setFont('helvetica', pdfStyle(run, italic))
    for (const token of run.text.match(/\n|[^\S\n]+|\S+/g) ?? []) {
      const isSpace = /^\s/.test(token)
      const tokenWidth = pdf.getTextWidth(token)
      if (token === NL) newLine()
      else if (!(isSpace && used === 0)) {
        if (!isSpace && used > 0 && used + tokenWidth > width) newLine()
        lines.at(-1)?.push({ text: token, bold: run.bold })
        used += tokenWidth
      }
    }
  }
  return lines
}

async function toPdf(profile: FullBioProfile): Promise<Blob> {
  const { jsPDF } = await import('jspdf')
  const pdf = new jsPDF({ unit: 'pt', format: 'letter', compress: true })
  const margin = 54
  const pageWidth = pdf.internal.pageSize.getWidth()
  const width = pageWidth - margin * 2
  const bottom = pdf.internal.pageSize.getHeight() - margin
  let y = margin

  const ensure = (height: number) => {
    if (y + height > bottom) {
      pdf.addPage()
      y = margin
    }
  }

  const writeRuns = (
    runs: Run[],
    size: number,
    options: {
      indent?: number
      italic?: boolean
      color?: number
      gap?: number
      bullet?: boolean
    } = {},
  ) => {
    const { indent = 0, italic = false, color = 0, gap = 2, bullet = false } = options
    const lines = wrapRuns(pdf, runs, size, width - indent, italic)
    lines.forEach((line, index) => {
      ensure(size * 1.25)
      let x = margin + indent
      if (bullet && index === 0) {
        pdf.setFont('helvetica', 'normal')
        pdf.setFontSize(size)
        pdf.text('•', x - 12, y + size)
      }
      for (const segment of line) {
        pdf.setFont('helvetica', pdfStyle(segment, italic))
        pdf.setFontSize(size)
        pdf.setTextColor(color)
        pdf.text(segment.text, x, y + size)
        x += pdf.getTextWidth(segment.text)
      }
      y += size * 1.25
    })
    y += gap
  }

  const writeCentered = (value: string, size: number, bold: boolean, rgb: readonly number[]) => {
    pdf.setFont('helvetica', bold ? 'bold' : 'normal')
    pdf.setFontSize(size)
    pdf.setTextColor(rgb[0] ?? 0, rgb[1] ?? 0, rgb[2] ?? 0)
    for (const line of pdf.splitTextToSize(value, width) as string[]) {
      ensure(size * 1.25)
      pdf.text(line, pageWidth / 2, y + size, { align: 'center' })
      y += size * 1.25
    }
    y += 3
  }

  for (const block of fullBioBlocks(profile)) {
    if (block.kind === 'title') writeCentered(block.text, 20, true, [0, 0, 0])
    else if (block.kind === 'headline') writeCentered(block.text, 12, false, NAVY)
    else if (block.kind === 'heading') {
      ensure(60)
      y += 12
      pdf.setFont('helvetica', 'bold')
      pdf.setFontSize(13)
      pdf.setTextColor(...NAVY)
      pdf.text(block.text.toUpperCase(), margin, y + 13)
      y += 17
      pdf.setDrawColor(...NAVY)
      pdf.setLineWidth(0.75)
      pdf.line(margin, y, margin + width, y)
      y += 6
    } else if (block.kind === 'entry') {
      ensure(40)
      y += 8
      writeRuns([{ text: block.title, bold: true }], 12, { gap: 1 })
      if (block.meta) writeRuns([{ text: block.meta }], 11, { color: GREY })
    } else if (block.kind === 'bullet') {
      writeRuns(block.runs, 11, { indent: 36, bullet: true })
    } else writeRuns(block.runs, 11, { italic: block.italic })
  }
  return pdf.output('blob')
}

async function toDocx(profile: FullBioProfile): Promise<Blob> {
  const { AlignmentType, BorderStyle, Document, Packer, Paragraph, TextRun } = await import('docx')
  const navy = '1F3864'
  const runsOf = (runs: Run[], italics = false, color?: string) =>
    runs.flatMap((run) =>
      run.text
        .split(NL)
        .map(
          (part, index) =>
            new TextRun({ text: part, bold: run.bold, italics, color, break: index > 0 ? 1 : 0 }),
        ),
    )

  const paragraphs = fullBioBlocks(profile).map((block) => {
    let paragraph: InstanceType<typeof Paragraph>
    if (block.kind === 'title') {
      paragraph = new Paragraph({
        alignment: AlignmentType.CENTER,
        children: [new TextRun({ text: block.text, bold: true, size: 40 })],
      })
    } else if (block.kind === 'headline') {
      paragraph = new Paragraph({
        alignment: AlignmentType.CENTER,
        spacing: { after: 120 },
        children: [new TextRun({ text: block.text, color: navy, size: 24 })],
      })
    } else if (block.kind === 'heading') {
      paragraph = new Paragraph({
        spacing: { before: 280, after: 120 },
        border: { bottom: { style: BorderStyle.SINGLE, size: 6, color: navy, space: 1 } },
        keepNext: true,
        children: [
          new TextRun({ text: block.text.toUpperCase(), bold: true, color: navy, size: 26 }),
        ],
      })
    } else if (block.kind === 'entry') {
      paragraph = new Paragraph({
        spacing: { before: 200 },
        keepNext: true,
        children: [
          new TextRun({ text: block.title, bold: true, size: 24 }),
          ...(block.meta ? [new TextRun({ text: block.meta, color: '404040', break: 1 })] : []),
        ],
      })
    } else if (block.kind === 'bullet') {
      paragraph = new Paragraph({ bullet: { level: 0 }, children: runsOf(block.runs) })
    } else {
      paragraph = new Paragraph({
        spacing: { after: 40 },
        children: runsOf(block.runs, block.italic === true),
      })
    }
    return paragraph
  })
  return Packer.toBlob(
    new Document({
      styles: { default: { document: { run: { font: 'Calibri', size: 22 } } } },
      sections: [{ children: paragraphs }],
    }),
  )
}

export async function exportFullBio(format: string, profile: FullBioProfile): Promise<Blob> {
  let blob: Blob
  if (format === 'pdf') blob = await toPdf(profile)
  else if (format === 'docx') blob = await toDocx(profile)
  else if (format === 'json') blob = new Blob([toJson(profile)], { type: 'application/json' })
  else if (format === 'xml') blob = new Blob([toXml(profile)], { type: 'application/xml' })
  else if (format === 'md') blob = new Blob([toMarkdown(profile)], { type: 'text/markdown' })
  else throw new RangeError('Unsupported download format: ' + format)
  return blob
}
