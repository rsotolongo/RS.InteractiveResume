export interface ComponentOutput {
  tag: string
  props: Record<string, string>
}

const elementPattern =
  /^<([A-Z][A-Za-z0-9]*|[a-z][a-z0-9]*(?:-[a-z0-9]+)+)((?:\s+:?[A-Za-z][\w-]*="[^"]*")*)\s*\/>$/
const attributePattern = /(:?)([A-Za-z][\w-]*)="([^"]*)"/g

export function parseComponentOutput(
  markup: string,
  scope: Record<string, string>,
): ComponentOutput | undefined {
  const element = elementPattern.exec(markup.trim())
  if (!element) return undefined
  const props: Record<string, string> = {}
  for (const [, bound, name, value] of element[2].matchAll(attributePattern)) {
    props[name] = bound ? (scope[value] ?? '') : value
  }
  return { tag: element[1], props }
}
