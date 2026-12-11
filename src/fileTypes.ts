const types: Record<string, readonly [icon: string, language: string, color: string]> = {
  cs: ['csharp', 'csharp', '#61b3d3'],
  php: ['elephant', 'php', '#b9a8ff'],
  phtml: ['elephant', 'php', '#b9a8ff'],
  phpt: ['elephant', 'php', '#b9a8ff'],
  js: ['JS', 'javascript', '#e5d763'],
  mjs: ['JS', 'javascript', '#e5d763'],
  ts: ['TS', 'typescript', '#5aa9e6'],
  css: ['css', 'css', '#7a8cf0'],
  pas: ['PAS', 'delphi', '#e8975e'],
  pp: ['PAS', 'delphi', '#e8975e'],
  inc: ['PAS', 'delphi', '#e8975e'],
  lpr: ['PAS', 'delphi', '#e8975e'],
  dpr: ['PAS', 'delphi', '#e8975e'],
  lfm: ['LFM', 'delphi', '#c291ef'],
  lpi: ['project', 'xml', '#fa8a4c'],
  'test.js': ['JS', 'javascript', '#ff945e'],
  'eslint.config.js': ['eslint', 'javascript', '#c291ef'],
  'vite.config.js': ['vite', 'javascript', '#d6db5f'],
  'tsconfig.json': ['tsconfig', 'json', '#6ab6e5'],
  vue: ['vue', 'xml', '#8bc657'],
  html: ['html', 'xml', '#fb8a52'],
  xml: ['feed', 'xml', '#ffad8a'],
  xsd: ['feed', 'xml', '#ffad8a'],
  csproj: ['project', 'xml', '#fa8a4c'],
  props: ['project', 'xml', '#fa8a4c'],
  slnx: ['project', 'xml', '#fa8a4c'],
  json: ['json', 'json', '#d4dd62'],
  lock: ['json', 'json', '#d4dd62'],
  md: ['markdown', 'markdown', '#70b8da'],
  editorconfig: ['settings', 'ini', '#839ca7'],
  caddyfile: ['caddy', '', '#63b6d5'],
  prettierignore: ['git', '', '#839ca7'],
  gitignore: ['git', '', '#839ca7'],
  gitattributes: ['git', '', '#839ca7'],
  yml: ['workflow', '', '#a8b7be'],
  yaml: ['workflow', '', '#a8b7be'],
  env: ['settings', 'ini', '#839ca7'],
  example: ['settings', 'ini', '#839ca7'],
  conf: ['settings', 'ini', '#839ca7'],
  dockerfile: ['docker', 'dockerfile', '#5eb4e8'],
  dockerignore: ['docker', '', '#5eb4e8'],
  artisan: ['elephant', 'php', '#b9a8ff'],
}

const symbols: Partial<Record<string, string>> = {
  vue: 'M1 2.8h4l3 5.1 3-5.1h4L8 14.7z M5.7 2.8h1.5L8 4.2l.8-1.4h1.5L8 6.7z',
  html: 'M5.4 4.5 2 8l3.4 3.5 M10.6 4.5 14 8l-3.4 3.5',
  markdown: 'M8 1.8a6.2 6.2 0 1 0 0 12.4 6.2 6.2 0 0 0 0-12.4z M8 7v4 M8 4.7h.1',
  caddy: 'M1.8 11.5 5 5l2.2 4.1L10 3.6l4.2 7.9z M5 5l1.1 2.1H4 M10 3.6l1.3 2.5H8.7',
  eslint: 'M8 1.8 13.3 4.9v6.2L8 14.2l-5.3-3.1V4.9z M8 5l2.6 1.5v3L8 11l-2.6-1.5v-3z',
  vite: 'M7.1 1.4h6.2l-3.5 5.4h3L5.3 15l1.8-5.9H3.6z',
  tsconfig:
    'M2.1 2.1h11.8v11.8H2.1z M4.2 7.3h3.5 M6 7.3v4.4 M11.8 7.3h-1.5a1.1 1.1 0 1 0 0 2.2h.5a1.1 1.1 0 1 1 0 2.2H9.2',
  csharp: 'M9.5 4.5a4 4 0 1 0 0 7 M12 6.5l-1 3.5 M14 6.5l-1 3.5 M10 7.6h5 M9.5 9h5',
  css: 'M6.5 2.5 5.7 13.5 M10.3 2.5 9.5 13.5 M3 6h10.5 M2.5 10h10.5',
  json: 'M5.8 2.8H5c-1 0-1.4.6-1.4 1.5v2c0 1-.6 1.7-1.4 1.7.8 0 1.4.7 1.4 1.7v2c0 .9.4 1.5 1.4 1.5h.8 M10.2 2.8h.8c1 0 1.4.6 1.4 1.5v2c0 1 .6 1.7 1.4 1.7-.8 0-1.4.7-1.4 1.7v2c0 .9-.4 1.5-1.4 1.5h-.8',
  project: 'M4 11.8h.1 M4 8.5a3.3 3.3 0 0 1 3.3 3.3 M4 5.2a6.6 6.6 0 0 1 6.6 6.6',
  settings:
    'M6.1 3.6 6.8 2h2.4l.7 1.6 1.8.4 1.5 2.2-.7 1.8.7 1.8-1.5 2.2-1.8.4-.7 1.6H6.8l-.7-1.6-1.8-.4-1.5-2.2.7-1.8-.7-1.8L4.3 4z M10 8a2 2 0 1 0-4 0 2 2 0 0 0 4 0z',
  git: 'M8 2.5 13.5 8 8 13.5 2.5 8z M6 4.5l4.5 4.5 M7.5 6v4 M7.5 10h.1 M10.5 9h.1',
  elephant:
    'M2.5 13V8C2.5 4.8 4.7 3 7.6 3h2.7c2 0 3.5 1.5 3.5 3.5V13h-2.1v-2.6H8.3V13H6.2v-2.6H4.6V13z M9.4 5.9a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3z M5.2 6h.1',
  feed: 'M3.5 12.5h.1 M3 7.5a5.5 5.5 0 0 1 5.5 5.5 M3 3a10 10 0 0 1 10 10',
  docker:
    'M1.5 8h12.5c.4-.8 1-1.2 1.4-1.3 M1.5 8c0 3 2.3 5.5 6 5.5 3.5 0 5.5-2 6.2-5.5 M3 5.5h2V8H3z M6 5.5h2V8H6z M9 5.5h2V8H9z M6 3h2v2.5H6z',
  workflow: 'M2 2.5h4v4H2z M10 9.5h4v4h-4z M4 6.5v3a2 2 0 0 0 2 2h4',
}

export function fileType(name: string) {
  const normalized = name.toLowerCase()
  const extension = normalized.split('.').pop() ?? ''
  const kind = Object.hasOwn(types, normalized)
    ? normalized
    : /\.(?:spec|test)\.js$/.test(normalized)
      ? 'test.js'
      : extension
  const [icon, language, color] = Object.hasOwn(types, kind) ? types[kind] : ['≡', '', '#c0c7cc']
  return { icon, language, color, symbol: symbols[icon] }
}
