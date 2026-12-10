import { afterEach, describe, expect, it, vi } from 'vitest'
import { documentBlocks, exportBio, toMarkdown, toXml } from '../src/services/shortBioExport'
import { toBioProfile } from '../src/services/shortBioProfile'

const source = {
  slug: 'rsotolongo',
  fullName: 'Ricardo <Sotolongo> & Co',
  headline: 'Software Engineer',
  location: 'Miami',
  contact: { email: 'a@b.c', phone: null, websiteUrl: 'https://example.com' },
  about: [
    { kind: 'Summary', body: 'Builds things.' },
    { kind: 'Specialty', body: 'Ignored.' },
  ],
  skills: [
    { name: 'C#', core: true },
    { name: 'Vue', core: true },
  ],
  experiences: [
    {
      companyName: 'Zillow',
      title: 'Engineer',
      location: 'Remote',
      summary: null,
      startDate: '2021-04-01',
      endDate: null,
      highlights: ['Shipped', ' '],
    },
  ],
  educations: [
    {
      schoolName: 'Tokyo Tech',
      degree: 'Ph.D.',
      fieldOfStudy: 'CS',
      startYear: 2007,
      endYear: 2011,
    },
  ],
  projects: [],
}

const profile = () => {
  const parsed = toBioProfile(source, 'en')
  if (!parsed) throw new Error('profile expected')
  return parsed
}

describe('toBioProfile', () => {
  it('toBioProfile_missingFullName_returnsNull', () => {
    expect(toBioProfile({ contact: {} }, 'en')).toBeNull()
  })

  it('toBioProfile_validSource_keepsDisplayedSections', () => {
    const parsed = profile()
    expect(parsed.summary).toBe('Builds things.')
    expect(parsed.skills).toEqual(['C#', 'Vue'])
    expect(parsed.experiences[0]).toMatchObject({
      period: 'Apr 2021 - Present',
      details: ['Shipped'],
    })
    expect(parsed.educations[0]).toMatchObject({ title: 'Ph.D. - CS', period: '2007 - 2011' })
  })
})

describe('toBioProfile one-page limits', () => {
  const years = ['2019', '2023', '2021']
  const limited = toBioProfile(
    {
      fullName: 'A',
      categoryGroups: [
        { name: 'First', categories: ['a', 'c'] },
        { name: 'Second', categories: ['b'] },
      ],
      skills: [
        { name: 'two', category: 'b', core: true },
        { name: 'hidden', category: 'a', core: false },
        { name: 'ungrouped', category: 'x', core: true },
        { name: 'one', category: 'c', core: true },
        { name: 'one-b', category: 'a', core: true },
      ],
      experiences: years.map((year) => ({
        title: year,
        startDate: `${year}-01-01`,
        summary: 'Platform',
        highlights: ['h1', 'h2', 'h3', 'h4'],
      })),
      projects: years.map((year) => ({ name: year, startDate: `${year}-01-01` })),
      educations: years.map((year) => ({ degree: year, startYear: Number(year) })),
    },
    'en',
  )

  it('toBioProfile_manyExperiences_keepsTwoLatestWithThreeHighlights', () => {
    expect(limited?.experiences.map((entry) => entry.title)).toEqual(['2023', '2021'])
    expect(limited?.experiences[0].details).toEqual(['Platform', 'h1', 'h2', 'h3'])
  })

  it('toBioProfile_manyProjects_keepsLatest', () => {
    expect(limited?.projects.map((entry) => entry.title)).toEqual(['2023'])
  })

  it('toBioProfile_manyEducations_keepsLatest', () => {
    expect(limited?.educations.map((entry) => entry.title)).toEqual(['2023'])
  })

  it('toBioProfile_skills_keepsCoreSkillsInGroupOrder', () => {
    expect(limited?.skills).toEqual(['one', 'one-b', 'two', 'ungrouped'])
  })
})

describe('ShortBio export', () => {
  afterEach(() => vi.unstubAllEnvs())

  it.each(['en', 'es'])('toXml_%s_linksTheStylesheetAndSchema', (locale) => {
    const base = 'https://markup.example'
    vi.stubEnv('MARKUP_UTILS_BASE_URL', base + '/')
    const xml = toXml({ ...profile(), locale })
    expect(xml).toContain(
      `?>\n<?xml-stylesheet type="text/xsl" href="${base}/xslt/short-bio-${locale}"?>\n<profile `,
    )
    expect(xml).toContain(`xsi:noNamespaceSchemaLocation="${base}/xsd/short-bio"`)
  })

  it('toXml_specialCharacters_areEscaped', () => {
    const xml = toXml(profile())
    expect(xml).toContain('<fullName>Ricardo &lt;Sotolongo&gt; &amp; Co</fullName>')
    expect(xml).toContain('<phone></phone>')
    expect(xml).toContain('<skills>\n    <skill>C#</skill>')
  })

  it('toMarkdown_profile_isLintCleanMarkdown', () => {
    const markdown = toMarkdown(profile())
    expect(markdown).toContain('# Ricardo \\<Sotolongo\\> & Co\n\nSoftware Engineer\n\n')
    expect(markdown).toContain('<a@b.c> | <https://example.com>')
    expect(markdown).toContain(
      '\n\n## Experience\n\n### Engineer - Zillow\n\nApr 2021 - Present | Remote\n\n- Shipped\n',
    )
    expect(markdown).not.toMatch(/\n{3,}| +\n/)
    expect(markdown.endsWith('\n')).toBe(true)
  })

  it('toMarkdown_multiLineSummary_collapsesConsecutiveBlankLines', () => {
    const markdown = toMarkdown({ ...profile(), summary: 'One.\n\n\n\nTwo.' })
    expect(markdown).toContain('One.\n\nTwo.')
    expect(markdown).not.toMatch(/\n{3,}/)
  })

  it('toMarkdown_urlInsideParentheses_isWrappedWithoutTrailingPunctuation', () => {
    const markdown = toMarkdown({ ...profile(), summary: 'See (https://x.io/a_b), now.' })
    expect(markdown).toContain('See (<https://x.io/a_b>), now.')
  })

  it('documentBlocks_spanishLocale_usesSpanishHeadings', () => {
    const blocks = documentBlocks({ ...profile(), locale: 'es' })
    expect(blocks.filter((block) => block.kind === 'heading').map((block) => block.text)).toEqual([
      'Resumen',
      'Habilidades',
      'Experiencia',
      'Educación',
    ])
  })

  it.each([
    ['json', 'application/json'],
    ['xml', 'application/xml'],
    ['md', 'text/markdown'],
  ])('exportBio_%s_returnsTypedBlob', async (format, type) => {
    const blob = await exportBio(format, profile())
    expect(blob.type).toBe(type)
    expect(blob.size).toBeGreaterThan(0)
  })

  it.each(['pdf', 'docx'])('exportBio_%s_returnsNonEmptyBlob', async (format) => {
    const blob = await exportBio(format, profile())
    expect(blob.size).toBeGreaterThan(500)
  })

  it('exportBio_unknownFormat_rejects', async () => {
    await expect(exportBio('rtf', profile())).rejects.toThrow('Unsupported download format: rtf')
  })
})
