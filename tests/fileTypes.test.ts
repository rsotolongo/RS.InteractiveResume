import { describe, expect, it } from 'vitest'
import { fileType } from '../src/fileTypes'

describe('fileType', () => {
  it.each([
    ['Dockerfile', 'docker'],
    ['.dockerignore', 'docker'],
    ['apache.conf', 'settings'],
    ['ports.conf', 'settings'],
    ['.env', 'settings'],
    ['.env.example', 'settings'],
    ['.editorconfig', 'settings'],
    ['TestCase.php', 'elephant'],
    ['artisan', 'elephant'],
    ['index.phtml', 'elephant'],
    ['phpunit.xml', 'feed'],
    ['web.config.xml', 'feed'],
    ['php.ini', '≡'],
    ['.phpunit.result.cache', '≡'],
  ])('maps %s to the %s icon', (name, icon) => {
    expect(fileType(name).icon).toBe(icon)
  })

  it('provides a drawn symbol for the docker icon', () => {
    expect(fileType('Dockerfile').symbol).toBeTruthy()
    expect(fileType('a.php').symbol).toBeTruthy()
    expect(fileType('a.xml').symbol).toBeTruthy()
  })
})
