const types: Record<string, readonly [icon: string, language: string, color: string]> = {
  cs: ['csharp', 'csharp', '#61b3d3'],
  php: ['PHP', 'php', '#b9a8ff'],
  js: ['JS', 'javascript', '#f6d66f'],
  vue: ['Vue', 'xml', '#72d6ae'],
  html: ['<>', 'xml', '#ffad8a'],
  xml: ['XML', 'xml', '#ffad8a'],
  csproj: ['project', 'xml', '#fa8a4c'],
  props: ['project', 'xml', '#fa8a4c'],
  slnx: ['project', 'xml', '#fa8a4c'],
  json: ['json', 'json', '#d4dd62'],
  lock: ['json', 'json', '#d4dd62'],
  md: ['MD', 'markdown', '#84caff'],
  editorconfig: ['settings', 'ini', '#839ca7'],
  gitignore: ['git', '', '#839ca7'],
  gitattributes: ['git', '', '#839ca7'],
  yml: ['workflow', '', '#a8b7be'],
  yaml: ['workflow', '', '#a8b7be'],
  example: ['ENV', 'ini', '#c0c7cc'],
  artisan: ['PHP', 'php', '#b9a8ff'],
}

const symbols: Partial<Record<string, string>> = {
  csharp: 'M9.5 4.5a4 4 0 1 0 0 7 M12 6.5l-1 3.5 M14 6.5l-1 3.5 M10 7.6h5 M9.5 9h5',
  json: 'M5.8 2.8H5c-1 0-1.4.6-1.4 1.5v2c0 1-.6 1.7-1.4 1.7.8 0 1.4.7 1.4 1.7v2c0 .9.4 1.5 1.4 1.5h.8 M10.2 2.8h.8c1 0 1.4.6 1.4 1.5v2c0 1 .6 1.7 1.4 1.7-.8 0-1.4.7-1.4 1.7v2c0 .9-.4 1.5-1.4 1.5h-.8',
  project: 'M4 11.8h.1 M4 8.5a3.3 3.3 0 0 1 3.3 3.3 M4 5.2a6.6 6.6 0 0 1 6.6 6.6',
  settings: 'M6.1 3.6 6.8 2h2.4l.7 1.6 1.8.4 1.5 2.2-.7 1.8.7 1.8-1.5 2.2-1.8.4-.7 1.6H6.8l-.7-1.6-1.8-.4-1.5-2.2.7-1.8-.7-1.8L4.3 4z M10 8a2 2 0 1 0-4 0 2 2 0 0 0 4 0z',
  git: 'M8 2.5 13.5 8 8 13.5 2.5 8z M6 4.5l4.5 4.5 M7.5 6v4 M7.5 10h.1 M10.5 9h.1',
  workflow: 'M2 2.5h4v4H2z M10 9.5h4v4h-4z M4 6.5v3a2 2 0 0 0 2 2h4',
}

export function fileType(name: string) {
  const extension = (name.split('.').pop() ?? '').toLowerCase()
  const [icon, language, color] = Object.hasOwn(types, extension)
    ? types[extension]
    : ['≡', '', '#c0c7cc']
  return { icon, language, color, symbol: symbols[icon] }
}
