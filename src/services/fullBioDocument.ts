import type { FullBioProfile } from './fullBioProfile'

export interface Run {
  text: string
  bold?: boolean
}

export type FullBioBlock =
  | { kind: 'title'; text: string }
  | { kind: 'headline'; text: string }
  | { kind: 'heading'; text: string }
  | { kind: 'entry'; title: string; meta: string }
  | { kind: 'paragraph'; runs: Run[]; italic?: boolean }
  | { kind: 'bullet'; runs: Run[] }

type Label =
  | 'personalInfo'
  | 'about'
  | 'location'
  | 'workAuthorization'
  | 'email'
  | 'phone'
  | 'linkedIn'
  | 'gitHub'
  | 'website'
  | 'role'
  | 'doi'
  | 'link'
  | 'partTime'
  | 'interests'
  | 'skills'
  | 'experience'
  | 'projects'
  | 'education'
  | 'certifications'
  | 'publications'
  | 'honorsAwards'
  | 'courses'
  | 'languages'
  | 'organizations'
  | 'recommendations'
  | 'gpa'
  | 'thesis'
  | 'present'
  | 'toolsUsed'
  | 'credentialId'
  | 'contributors'
  | 'teamSize'
  | 'otherSkills'

const labels: Record<string, Record<Label, string>> = {
  en: {
    personalInfo: 'Personal Information',
    about: 'About',
    location: 'Location',
    workAuthorization: 'Work authorization',
    email: 'Email',
    phone: 'Phone',
    linkedIn: 'LinkedIn',
    gitHub: 'GitHub',
    website: 'Website',
    role: 'Role',
    doi: 'DOI',
    link: 'Link',
    partTime: 'Part-time',
    interests: 'Interests',
    skills: 'Skills',
    experience: 'Experience',
    projects: 'Projects',
    education: 'Education',
    certifications: 'Certifications',
    publications: 'Publications',
    honorsAwards: 'Honors and Awards',
    courses: 'Courses',
    languages: 'Languages',
    organizations: 'Organizations',
    recommendations: 'Recommendations',
    gpa: 'GPA',
    thesis: 'Thesis',
    present: 'Present',
    toolsUsed: 'Tools and technologies used',
    credentialId: 'Credential ID',
    contributors: 'With',
    teamSize: 'Team size',
    otherSkills: 'Other',
  },
  es: {
    personalInfo: 'Información personal',
    about: 'Acerca de',
    location: 'Ubicación',
    workAuthorization: 'Autorización de trabajo',
    email: 'Correo electrónico',
    phone: 'Teléfono',
    linkedIn: 'LinkedIn',
    gitHub: 'GitHub',
    website: 'Sitio web',
    role: 'Rol',
    doi: 'DOI',
    link: 'Enlace',
    partTime: 'Tiempo parcial',
    interests: 'Intereses',
    skills: 'Habilidades',
    experience: 'Experiencia',
    projects: 'Proyectos',
    education: 'Educación',
    certifications: 'Certificaciones',
    publications: 'Publicaciones',
    honorsAwards: 'Honores y premios',
    courses: 'Cursos',
    languages: 'Idiomas',
    organizations: 'Organizaciones',
    recommendations: 'Recomendaciones',
    gpa: 'Promedio',
    thesis: 'Tesis',
    present: 'Actualidad',
    toolsUsed: 'Herramientas y tecnologías utilizadas',
    credentialId: 'ID de credencial',
    contributors: 'Con',
    teamSize: 'Tamaño del equipo',
    otherSkills: 'Otras',
  },
}

const proficiencies: Record<string, Record<string, string>> = {
  en: {
    Elementary: 'elementary proficiency',
    LimitedWorking: 'limited working proficiency',
    ProfessionalWorking: 'professional working proficiency',
    FullProfessional: 'full professional proficiency',
    NativeOrBilingual: 'native or bilingual proficiency',
  },
  es: {
    Elementary: 'competencia básica',
    LimitedWorking: 'competencia laboral limitada',
    ProfessionalWorking: 'competencia laboral profesional',
    FullProfessional: 'competencia profesional completa',
    NativeOrBilingual: 'nativo o bilingüe',
  },
}

type Nullable = string | null | undefined

function joinParts(parts: Nullable[], separator = ' | '): string {
  return parts.filter(Boolean).join(separator)
}

function yearRange(start: number, end: number | null): string {
  return end === null || end === start ? `${start}` : `${start} – ${end}`
}

function monthYear(isoDate: string, locale: string): string {
  return new Intl.DateTimeFormat(locale, {
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(new Date(isoDate))
}

function dateRange(start: string, end: string | null, locale: string, present: string): string {
  return `${monthYear(start, locale)} – ${end ? monthYear(end, locale) : present}`
}

function mostRecentFirst<T extends { startDate: string }>(entries: readonly T[]): T[] {
  return [...entries].sort((a, b) => b.startDate.localeCompare(a.startDate))
}

function languageName(language: { code: string; name: string | null }, locale: string): string {
  return (
    language.name ??
    new Intl.DisplayNames([locale], { type: 'language' }).of(language.code) ??
    language.code
  )
}

const labeled = (label: string, value: string): Run[] => [
  { text: `${label}:`, bold: true },
  { text: ` ${value}` },
]

const text = (value: string): Run[] => [{ text: value }]

function section(heading: string, body: FullBioBlock[]): FullBioBlock[] {
  return body.length ? [{ kind: 'heading', text: heading }, ...body] : []
}

function bullets(items: Run[][]): FullBioBlock[] {
  return items.map((runs) => ({ kind: 'bullet', runs }))
}

function entry(title: string, meta: Nullable[], body: FullBioBlock[] = []): FullBioBlock[] {
  return [{ kind: 'entry', title, meta: joinParts(meta) }, ...body]
}

function paragraph(value: Nullable, italic = false): FullBioBlock[] {
  return value ? [{ kind: 'paragraph', runs: text(value), italic }] : []
}

function labeledParagraph(label: string, value: Nullable): FullBioBlock[] {
  return value ? [{ kind: 'paragraph', runs: labeled(label, value) }] : []
}

class Builder {
  private readonly t: Record<Label, string>

  constructor(private readonly profile: FullBioProfile) {
    this.t = labels[profile.locale] ?? labels.en
  }

  build(): FullBioBlock[] {
    return [
      ...this.header(),
      ...this.personalInformation(),
      ...this.about(),
      ...this.experience(),
      ...this.education(),
      ...this.certifications(),
      ...this.projects(),
      ...this.skills(),
      ...this.publications(),
      ...this.courses(),
      ...this.honorAwards(),
      ...this.languages(),
      ...this.organizations(),
      ...this.interests(),
      ...this.recommendations(),
    ]
  }

  private header(): FullBioBlock[] {
    const { fullName, headline } = this.profile
    const blocks: FullBioBlock[] = [{ kind: 'title', text: fullName }]
    if (headline) blocks.push({ kind: 'headline', text: headline })
    return blocks
  }

  private personalInformation(): FullBioBlock[] {
    const { contact, location, sourceUrl } = this.profile
    const { t } = this
    const rows: [string, Nullable][] = [
      [t.location, contact.address ?? location],
      [t.workAuthorization, contact.workAuthorization],
      [t.email, contact.email],
      [t.phone, contact.phone],
      [t.linkedIn, sourceUrl],
      [contact.websiteUrl?.includes('github.com') ? t.gitHub : t.website, contact.websiteUrl],
    ]
    const present = rows.filter((row): row is [string, string] => Boolean(row[1]))
    return section(t.personalInfo, bullets(present.map(([label, value]) => labeled(label, value))))
  }

  private about(): FullBioBlock[] {
    const summary = this.profile.about.find((item) => item.kind === 'Summary')
    return section(this.t.about, summary ? paragraph(summary.body) : [])
  }

  private experience(): FullBioBlock[] {
    const { locale, experiences } = this.profile
    const { t } = this
    return section(
      t.experience,
      mostRecentFirst(experiences).flatMap((job) =>
        entry(
          job.title,
          [
            job.companyName,
            job.location,
            dateRange(job.startDate, job.endDate, locale, t.present),
            job.type === 'PartTime' ? t.partTime : null,
          ],
          [
            ...paragraph(job.summary, true),
            ...bullets(job.highlights.map(text)),
            ...labeledParagraph(t.toolsUsed, job.technologies.join(', ')),
          ],
        ),
      ),
    )
  }

  private education(): FullBioBlock[] {
    const { t } = this
    const educations = [...this.profile.educations].sort((a, b) => b.startYear - a.startYear)
    return section(
      t.education,
      educations.flatMap((item) =>
        entry(
          joinParts([item.degree, item.fieldOfStudy], ', '),
          [item.schoolName, yearRange(item.startYear, item.endYear)],
          [
            ...paragraph(item.details.join(', ')),
            ...labeledParagraph(t.gpa, item.gpa),
            ...paragraph(item.thesis ? `${t.thesis}: ${item.thesis}` : null, true),
            ...paragraph(item.activities),
          ],
        ),
      ),
    )
  }

  private certifications(): FullBioBlock[] {
    const { t } = this
    const { locale } = this.profile
    return section(
      t.certifications,
      this.profile.certifications.flatMap((item) =>
        entry(item.name, [
          item.issuerName,
          item.credentialId ? `${t.credentialId} ${item.credentialId}` : null,
          joinParts(
            [
              item.issuedOn ? monthYear(item.issuedOn, locale) : null,
              item.expiresOn ? monthYear(item.expiresOn, locale) : null,
            ],
            ' – ',
          ),
        ]),
      ),
    )
  }

  private projects(): FullBioBlock[] {
    const { t } = this
    const { locale } = this.profile
    return section(
      t.projects,
      mostRecentFirst(this.profile.projects).flatMap((project) =>
        entry(
          project.name,
          [
            project.associatedWith,
            dateRange(project.startDate, project.endDate, locale, t.present),
          ],
          [
            ...paragraph(
              joinParts([
                project.role ? `${t.role}: ${project.role}` : null,
                project.teamSize ? `${t.teamSize}: ${project.teamSize}` : null,
              ]),
            ),
            ...paragraph(project.description),
            ...paragraph(
              project.contributorsNote ? `${t.contributors}: ${project.contributorsNote}` : null,
            ),
          ],
        ),
      ),
    )
  }

  private skills(): FullBioBlock[] {
    const names = new Map((this.profile.skillCategories ?? []).map((c) => [c.slug, c.name]))
    const groups = new Map<string | null, FullBioProfile['skills']>()
    for (const skill of this.profile.skills) {
      groups.set(skill.category, [...(groups.get(skill.category) ?? []), skill])
    }
    return section(
      this.t.skills,
      bullets(
        [...groups].map(([category, members]) =>
          labeled(
            category === null ? this.t.otherSkills : (names.get(category) ?? category),
            [...members]
              .sort((a, b) => Number(b.core) - Number(a.core))
              .map((skill) => skill.name)
              .join(', '),
          ),
        ),
      ),
    )
  }

  private publications(): FullBioBlock[] {
    const { t } = this
    return section(
      t.publications,
      this.profile.publications.flatMap((item) =>
        entry(
          item.title,
          [],
          [
            ...paragraph(item.venue),
            ...paragraph(item.description),
            ...labeledParagraph(t.doi, item.doi),
            ...labeledParagraph(t.link, item.url),
          ],
        ),
      ),
    )
  }

  private courses(): FullBioBlock[] {
    return section(
      this.t.courses,
      bullets(
        this.profile.courses.map((course) =>
          text(
            course.name +
              (course.courseNumber ? ` (${course.courseNumber})` : '') +
              (course.associatedWith ? `, ${course.associatedWith}` : ''),
          ),
        ),
      ),
    )
  }

  private honorAwards(): FullBioBlock[] {
    const { locale } = this.profile
    return section(
      this.t.honorsAwards,
      this.profile.honorAwards.flatMap((award) =>
        entry(
          award.title,
          [award.issuerName, award.issuedOn ? monthYear(award.issuedOn, locale) : null],
          paragraph(award.description, true),
        ),
      ),
    )
  }

  private languages(): FullBioBlock[] {
    const { locale } = this.profile
    const levels = proficiencies[locale] ?? proficiencies.en
    return section(
      this.t.languages,
      bullets(
        this.profile.languages.map((language) => [
          { text: languageName(language, locale), bold: true },
          { text: ` (${levels[language.proficiency] ?? language.proficiency})` },
        ]),
      ),
    )
  }

  private organizations(): FullBioBlock[] {
    const organizations = [...this.profile.organizations].sort((a, b) => b.startYear - a.startYear)
    return section(
      this.t.organizations,
      bullets(
        organizations.map((organization) => [
          { text: String(organization.name), bold: true },
          {
            text: `. ${joinParts([organization.role, yearRange(organization.startYear, organization.endYear)], '. ')}`,
          },
        ]),
      ),
    )
  }

  private interests(): FullBioBlock[] {
    return section(
      this.t.interests,
      bullets(
        this.profile.interests.map((interest) => {
          const [label, ...rest] = interest.split(': ')
          return rest.length > 0 ? labeled(label, rest.join(': ')) : text(interest)
        }),
      ),
    )
  }

  private recommendations(): FullBioBlock[] {
    const { locale } = this.profile
    return section(
      this.t.recommendations,
      this.profile.recommendations.flatMap((item) =>
        entry(
          item.counterpartName,
          [
            item.counterpartHeadline,
            item.relationship,
            item.recommendedOn ? monthYear(item.recommendedOn, locale) : null,
          ],
          paragraph(item.body, true),
        ),
      ),
    )
  }
}

export function fullBioBlocks(profile: FullBioProfile): FullBioBlock[] {
  return new Builder(profile).build()
}
