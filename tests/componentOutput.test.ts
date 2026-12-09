import { describe, expect, it } from 'vitest'
import { parseComponentOutput } from '../src/services/componentOutput'

describe('parseComponentOutput', () => {
  it('parseComponentOutput_StaticAttributes_ReturnsTagAndProps', () => {
    expect(
      parseComponentOutput('<BusinessCard slug="a" portfolioUrl="https://x.y" />', {}),
    ).toEqual({
      tag: 'BusinessCard',
      props: { slug: 'a', portfolioUrl: 'https://x.y' },
    })
  })

  it('parseComponentOutput_BoundAttribute_ResolvesFromScope', () => {
    expect(
      parseComponentOutput('<ShortBio slug="a" :locale="selectedLocale" />', {
        selectedLocale: 'es',
      })?.props,
    ).toEqual({ slug: 'a', locale: 'es' })
  })

  it('parseComponentOutput_CustomElement_ReturnsTagAndProps', () => {
    expect(parseComponentOutput('<portfolio-landing slug="a" />', {})).toEqual({
      tag: 'portfolio-landing',
      props: { slug: 'a' },
    })
  })

  it.each(['', 'plain text', '<div />', '<ShortBio><b/></ShortBio>'])(
    'parseComponentOutput_NotASelfClosingComponent_ReturnsUndefined',
    (markup) => {
      expect(parseComponentOutput(markup, {})).toBeUndefined()
    },
  )
})
