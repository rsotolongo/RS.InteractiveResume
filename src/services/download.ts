export function saveLink(href: string, fileName: string): void {
  const link = document.createElement('a')
  link.href = href
  link.download = fileName
  link.click()
}

export function saveBlob(blob: Blob, fileName: string): void {
  const url = URL.createObjectURL(blob)
  try {
    saveLink(url, fileName)
  } finally {
    URL.revokeObjectURL(url)
  }
}
