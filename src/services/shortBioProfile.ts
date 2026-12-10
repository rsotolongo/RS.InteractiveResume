import { profileResponse as fallbackProfileEn } from '../../vendor/RS.ResumeApps/BusinessCard/data/profileResponse.en.js'
import { profileResponse as fallbackProfileEs } from '../../vendor/RS.ResumeApps/BusinessCard/data/profileResponse.es.js'

export interface BioEntry {
  title: string
  organization: string | null
  location: string | null
  period: string
  details: string[]
}

export interface BioProfile {
  slug: string
  locale: string
  fullName: string
  headline: string | null
  location: string | null
  contact: { email: string | null; phone: string | null; websiteUrl: string | null }
  summary: string | null
  skills: string[]
  experiences: BioEntry[]
  projects: BioEntry[]
  educations: BioEntry[]
}

type JsonRecord = Record<string, unknown>

const fallbackProfiles: Record<string, unknown> = { en: fallbackProfileEn, es: fallbackProfileEs }

function isRecord(value: unknown): value is JsonRecord {
  return value !== null && typeof value === 'object' && !Array.isArray(value)
}

function text(value: unknown): string | null {
  return typeof value === 'string' && value.trim() ? value.trim() : null
}

function records(value: unknown): JsonRecord[] {
  return Array.isArray(value) ? value.filter(isRecord) : []
}

// The export must match the one page <short-bio> shows; these mirror the limits in its build.
const experienceLimit = 2
const highlightLimit = 3
const projectLimit = 1
const educationLimit = 1

function latest(value: unknown, key: string, limit: number): JsonRecord[] {
  return records(value)
    .sort((a, b) => String(b[key] ?? '').localeCompare(String(a[key] ?? '')))
    .slice(0, limit)
}

// Ordered as the element lists them: by category group, then ungrouped, keeping source order.
function coreSkillNames(source: JsonRecord): string[] {
  const groups = records(source.categoryGroups).map((group) =>
    Array.isArray(group.categories) ? group.categories : [],
  )
  const rank = (skill: JsonRecord) => {
    const index = groups.findIndex((categories) => categories.includes(skill.category))
    return index < 0 ? groups.length : index
  }
  return records(source.skills)
    .filter((skill) => skill.core === true)
    .sort((a, b) => rank(a) - rank(b))
    .map((skill) => text(skill.name))
    .filter((name): name is string => name !== null)
}

function monthYear(isoDate: string | null, locale: string): string | null {
  const date = isoDate ? new Date(isoDate + 'T00:00:00Z') : null
  return date && !Number.isNaN(date.getTime())
    ? date.toLocaleDateString(locale, { month: 'short', year: 'numeric', timeZone: 'UTC' })
    : null
}

function period(start: string | null, end: string | null, ongoing: string): string {
  return [start, end ?? ongoing].filter(Boolean).join(' - ')
}

const presentLabel: Record<string, string> = { en: 'Present', es: 'Actualidad' }

function toExperience(item: JsonRecord, locale: string): BioEntry {
  const ongoing = presentLabel[locale] ?? presentLabel.en
  return {
    title: text(item.title) ?? '',
    organization: text(item.companyName),
    location: text(item.location),
    period: period(
      monthYear(text(item.startDate), locale),
      monthYear(text(item.endDate), locale),
      ongoing,
    ),
    details: [
      item.summary,
      ...(Array.isArray(item.highlights) ? item.highlights.slice(0, highlightLimit) : []),
    ]
      .map(text)
      .filter((line): line is string => line !== null),
  }
}

function toProject(item: JsonRecord, locale: string): BioEntry {
  const ongoing = presentLabel[locale] ?? presentLabel.en
  return {
    title: text(item.name) ?? '',
    organization: text(item.associatedWith),
    location: null,
    period: period(
      monthYear(text(item.startDate), locale),
      monthYear(text(item.endDate), locale),
      ongoing,
    ),
    details: [text(item.description)].filter((line): line is string => line !== null),
  }
}

function toEducation(item: JsonRecord): BioEntry {
  const degree = [text(item.degree), text(item.fieldOfStudy)].filter(Boolean).join(' - ')
  const years = [item.startYear, item.endYear].filter((year) => typeof year === 'number')
  return {
    title: degree,
    organization: text(item.schoolName),
    location: null,
    period: years.join(' - '),
    details: [text(item.gpa), text(item.thesis)].filter((line): line is string => line !== null),
  }
}

export function toBioProfile(value: unknown, locale: string): BioProfile | null {
  const source = isRecord(value) ? value : {}
  const fullName = text(source.fullName)
  const contact = isRecord(source.contact) ? source.contact : {}
  const summary = records(source.about).find((entry) => entry.kind === 'Summary')

  return fullName
    ? {
        slug: text(source.slug) ?? '',
        locale,
        fullName,
        headline: text(source.headline),
        location: text(source.location),
        contact: {
          email: text(contact.email),
          phone: text(contact.phone),
          websiteUrl: text(contact.websiteUrl),
        },
        summary: summary ? text(summary.body) : null,
        skills: coreSkillNames(source),
        experiences: latest(source.experiences, 'startDate', experienceLimit).map((item) =>
          toExperience(item, locale),
        ),
        projects: latest(source.projects, 'startDate', projectLimit).map((item) =>
          toProject(item, locale),
        ),
        educations: latest(source.educations, 'startYear', educationLimit).map(toEducation),
      }
    : null
}

async function requestProfile(slug: string, locale: string): Promise<BioProfile> {
  const response = await fetch(
    '/v1/profile/' + encodeURIComponent(slug) + '?locale=' + encodeURIComponent(locale),
    { headers: { Accept: 'application/json' }, signal: AbortSignal.timeout(5000) },
  )
  if (!response.ok) throw new Error('Profile API returned HTTP ' + response.status)
  const profile = toBioProfile(await response.json(), locale)
  if (!profile) throw new TypeError('Profile API returned an invalid profile')
  return profile
}

function bundledProfile(slug: string, locale: string): BioProfile | null {
  const fallback = toBioProfile(fallbackProfiles[locale] ?? fallbackProfileEn, locale)
  return fallback?.slug === slug ? fallback : null
}

export async function loadBioProfile(slug: string, locale: string): Promise<BioProfile> {
  try {
    return await requestProfile(slug, locale)
  } catch (error) {
    console.warn('short_bio_profile_request_failed', {
      kind: error instanceof Error ? error.name : 'UnknownError',
    })
    const fallback = bundledProfile(slug, locale)
    if (!fallback) throw error
    return fallback
  }
}
