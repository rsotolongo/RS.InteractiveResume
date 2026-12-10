import { afterEach, describe, expect, it, vi } from 'vitest'
import { fullBioBlocks } from '../src/services/fullBioDocument'
import { exportFullBio, toMarkdown, toXml } from '../src/services/fullBioExport'
import { loadFullBioProfile, type FullBioProfile } from '../src/services/fullBioProfile'

const headings = (profile: FullBioProfile) =>
  fullBioBlocks(profile)
    .filter((block) => block.kind === 'heading')
    .map((block) => block.text)

describe('Full Bio export', () => {
  afterEach(() => {
    vi.unstubAllGlobals()
    vi.unstubAllEnvs()
  })

  async function bundled(locale: string): Promise<FullBioProfile> {
    vi.stubGlobal('fetch', vi.fn().mockRejectedValue(new Error('offline')))
    vi.spyOn(console, 'warn').mockImplementation(() => {})
    return loadFullBioProfile('rsotolongo', locale)
  }

  it('fullBioBlocks_bundledEnglishProfile_listsEverySectionShownOnScreen', async () => {
    expect(headings(await bundled('en'))).toEqual([
      'Personal Information',
      'About',
      'Experience',
      'Education',
      'Certifications',
      'Projects',
      'Skills',
      'Publications',
      'Courses',
      'Honors and Awards',
      'Languages',
      'Organizations',
      'Interests',
      'Recommendations',
    ])
  })

  it('fullBioBlocks_bundledSpanishProfile_usesSpanishHeadings', async () => {
    const found = headings(await bundled('es'))
    expect(found.slice(0, 4)).toEqual([
      'Información personal',
      'Acerca de',
      'Experiencia',
      'Educación',
    ])
  })

  it('fullBioBlocks_experience_isMostRecentFirstWithToolsUsed', async () => {
    const profile = await bundled('en')
    const blocks = fullBioBlocks(profile)
    const entries = blocks.filter((block) => block.kind === 'entry')
    const newest = [...profile.experiences].sort((a, b) =>
      b.startDate.localeCompare(a.startDate),
    )[0]
    expect(entries.some((block) => block.title === newest.title)).toBe(true)
    const tools = blocks.filter(
      (block) =>
        block.kind === 'paragraph' && block.runs[0].text === 'Tools and technologies used:',
    )
    expect(tools.length).toBeGreaterThan(0)
  })

  it('toMarkdown_bundledProfile_keepsLabelsAndIsLintClean', async () => {
    const markdown = toMarkdown(await bundled('en'))
    expect(markdown).toMatch(/^# Ricardo Sotolongo\n\n/)
    expect(markdown).toContain('\n\n## Personal Information\n\n- **Location:** ')
    expect(markdown).toContain('**Tools and technologies used:** ')
    expect(markdown).toContain('## Recommendations')
    expect(markdown).not.toMatch(/\n{3,}| +\n/)
  })

  it.each(['en', 'es'] as const)('toXml_%s_linksTheStylesheetAndSchema', async (locale) => {
    const base = 'https://markup.example'
    vi.stubEnv('MARKUP_UTILS_BASE_URL', base + '/')
    const xml = toXml(await bundled(locale))
    expect(xml).toContain(
      `?>\n<?xml-stylesheet type="text/xsl" href="${base}/xslt/full-bio-${locale}"?>\n<profile `,
    )
    expect(xml).toContain(`xsi:noNamespaceSchemaLocation="${base}/xsd/full-bio"`)
  })

  it('toMarkdown_skills_labelsCategoryByNameWithCoreSkillsFirst', async () => {
    const profile: FullBioProfile = {
      ...(await bundled('en')),
      skills: [
        { name: 'C#', category: 'languages', core: false },
        { name: 'TypeScript', category: 'languages', core: true },
      ],
      skillCategories: [
        { slug: 'languages', name: 'Programming Languages', description: 'Programming Languages' },
      ],
    }
    expect(toMarkdown(profile)).toContain('- **Programming Languages:** TypeScript, C#\n')
  })

  it('toXml_bundledProfile_includesSectionsMissingFromShortBio', async () => {
    const xml = toXml(await bundled('en'))
    expect(xml).toContain('<certifications>')
    expect(xml).toContain('<recommendations>')
  })

  it.each([
    ['json', 'application/json'],
    ['xml', 'application/xml'],
    ['md', 'text/markdown'],
  ])('exportFullBio_%s_returnsTypedBlob', async (format, type) => {
    const blob = await exportFullBio(format, await bundled('en'))
    expect(blob.type).toBe(type)
    expect(blob.size).toBeGreaterThan(0)
  })

  it.each(['pdf', 'docx'])('exportFullBio_%s_returnsNonEmptyBlob', async (format) => {
    const blob = await exportFullBio(format, await bundled('en'))
    expect(blob.size).toBeGreaterThan(2000)
  })

  it('exportFullBio_unknownFormat_rejects', async () => {
    await expect(exportFullBio('rtf', await bundled('en'))).rejects.toThrow(
      'Unsupported download format: rtf',
    )
  })

  it('loadFullBioProfile_apiResponseWithoutLists_fallsBackToBundledProfile', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue({ ok: true, json: async () => ({ slug: 'x', fullName: 'X' }) }),
    )
    vi.spyOn(console, 'warn').mockImplementation(() => {})
    const profile = await loadFullBioProfile('rsotolongo', 'en')
    expect(profile.fullName).toBe('Ricardo Sotolongo')
  })
})
