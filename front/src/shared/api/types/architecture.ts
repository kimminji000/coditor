export interface MermaidDiagramResponse {
  content: string
  contentType: 'mermaid'
  title: string
  description?: string
}

export interface ArchitectureResponse {
  diagramId: string
  name: string
  description: string
  diagram: MermaidDiagramResponse
  version: string
  createdAt: string
  updatedAt: string
}

export interface ArchitectureListResponse {
  items: ArchitectureResponse[]
  total: number
  page: number
  size: number
  hasNext: boolean
}
