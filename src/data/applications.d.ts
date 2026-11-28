export interface ApplicationFolder {
  name: string
  type: 'folder'
  folder_content: (ApplicationFolder | { name: string; type: 'file'; file_content: string[] })[]
}

export interface Application {
  name: string
  folder_content: ApplicationFolder
}
