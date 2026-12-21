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
    ['main.tf', 'terraform'],
    ['.terraform.lock.hcl', 'terraform'],
    ['AdminEndpoint.java', 'java'],
    ['Bio.test.tsx', 'react'],
    ['data.sql', 'database'],
    ['coding-aloud.png', 'image'],
    ['favicon.ico', 'image'],
    ['Caddyfile.local', 'caddy'],
    ['.env.testing', 'settings'],
    ['php.ini', 'settings'],
    ['deploy.sh', 'SH'],
    ['jquery.LICENSE.txt', 'text'],
    ['uCatalogClient.pas', 'pascal'],
    ['Makefile', 'M'],
    ['.phpunit.result.cache', '≡'],
  ])('maps %s to the %s icon', (name, icon) => {
    expect(fileType(name).icon).toBe(icon)
  })

  it('provides a drawn symbol for the docker icon', () => {
    expect(fileType('Dockerfile').symbol).toBeTruthy()
    expect(fileType('a.php').symbol).toBeTruthy()
    expect(fileType('a.xml').symbol).toBeTruthy()
    expect(fileType('a.java').symbol).toBeTruthy()
    expect(fileType('a.png').symbol).toBeTruthy()
  })
})
