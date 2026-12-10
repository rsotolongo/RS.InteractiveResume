import { profileResponse as fallbackProfileEn } from '../../vendor/RS.ResumeApps/BusinessCard/data/profileResponse.en.js'
import { profileResponse as fallbackProfileEs } from '../../vendor/RS.ResumeApps/BusinessCard/data/profileResponse.es.js'

export interface FullBioProfile {
  slug: string
  locale: string
  fullName: string
  headline: string | null
  sourceUrl: string | null
  location: string | null
  contact: {
    email: string | null
    phone: string | null
    websiteUrl: string | null
    address: string | null
    workAuthorization: string | null
  }
  about: { kind: string; body: string }[]
  experiences: {
    companyName: string
    title: string
    location: string | null
    summary: string | null
    type: string | null
    startDate: string
    endDate: string | null
    highlights: string[]
    technologies: string[]
  }[]
  educations: {
    schoolName: string
    degree: string
    fieldOfStudy: string | null
    gpa: string | null
    thesis: string | null
    activities: string | null
    startYear: number
    endYear: number | null
    details: string[]
  }[]
  skills: { name: string; category: string | null; core: boolean }[]
  // Optional while the bundled fallback in vendor/RS.ResumeApps predates the category slugs.
  skillCategories?: { slug: string; name: string; description: string }[]
  languages: { code: string; name: string | null; proficiency: string }[]
  certifications: {
    name: string
    issuerName: string | null
    issuedOn: string | null
    expiresOn: string | null
    credentialId: string | null
  }[]
  projects: {
    name: string
    associatedWith: string | null
    role: string | null
    description: string | null
    contributorsNote: string | null
    teamSize: number | null
    startDate: string
    endDate: string | null
  }[]
  publications: {
    title: string
    venue: string | null
    description: string | null
    url: string | null
    doi: string | null
  }[]
  honorAwards: {
    title: string
    issuerName: string | null
    description: string | null
    issuedOn: string | null
  }[]
  courses: { name: string; associatedWith: string | null; courseNumber: string | null }[]
  organizations: {
    role: string | null
    name: string | null
    startYear: number
    endYear: number | null
  }[]
  interests: string[]
  recommendations: {
    counterpartName: string
    counterpartHeadline: string | null
    relationship: string | null
    body: string
    recommendedOn: string | null
  }[]
}

const listFields = [
  'about',
  'experiences',
  'educations',
  'skills',
  'languages',
  'certifications',
  'projects',
  'publications',
  'honorAwards',
  'courses',
  'organizations',
  'interests',
  'recommendations',
] as const

const fallbackProfiles: Record<string, unknown> = { en: fallbackProfileEn, es: fallbackProfileEs }

function isRecord(value: unknown): value is Record<string, unknown> {
  return value !== null && typeof value === 'object' && !Array.isArray(value)
}

export function isFullBioProfile(value: unknown): value is FullBioProfile {
  return (
    isRecord(value) &&
    typeof value.slug === 'string' &&
    typeof value.fullName === 'string' &&
    isRecord(value.contact) &&
    listFields.every((field) => Array.isArray(value[field]))
  )
}

async function requestProfile(slug: string, locale: string): Promise<FullBioProfile> {
  const response = await fetch(
    '/v1/profile/' + encodeURIComponent(slug) + '?locale=' + encodeURIComponent(locale),
    { headers: { Accept: 'application/json' }, signal: AbortSignal.timeout(5000) },
  )
  if (!response.ok) throw new Error('Profile API returned HTTP ' + response.status)
  const body: unknown = await response.json()
  if (!isFullBioProfile(body)) throw new TypeError('Profile API returned an invalid profile')
  return body
}

function bundledProfile(slug: string, locale: string): FullBioProfile | null {
  const fallback = fallbackProfiles[locale] ?? fallbackProfileEn
  return isFullBioProfile(fallback) && fallback.slug === slug ? fallback : null
}

export async function loadFullBioProfile(slug: string, locale: string): Promise<FullBioProfile> {
  try {
    return await requestProfile(slug, locale)
  } catch (error) {
    console.warn('full_bio_profile_request_failed', {
      kind: error instanceof Error ? error.name : 'UnknownError',
    })
    const fallback = bundledProfile(slug, locale)
    if (!fallback) throw error
    return fallback
  }
}
