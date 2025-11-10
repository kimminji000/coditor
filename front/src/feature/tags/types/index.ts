/**
 * Tag types for SSArchive
 */

export type TagCategory = 'tech' | 'domain' | 'feature'

export interface Tag {
  id: string
  name: string
  category: TagCategory
  description: string
  projectCount: number
  isPopular: boolean
  color?: string
}

export interface TagFilterOptions {
  category?: TagCategory
  search?: string
  popularOnly?: boolean
}
