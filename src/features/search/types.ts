// Search feature types

export interface SearchState {
  query: string
  results: SearchResult[]
  isLoading: boolean
  error: string | null
  hasSearched: boolean
}

export interface SearchResult {
  id: number
  title: string
  excerpt: string
  publishedAt: string
  author?: {
    name: string | null
  }
}

export interface SearchParams {
  q: string
  page?: number
  limit?: number
}

export type SearchAction =
  | { type: 'SET_QUERY'; payload: string }
  | { type: 'SEARCH_START' }
  | { type: 'SEARCH_SUCCESS'; payload: SearchResult[] }
  | { type: 'SEARCH_ERROR'; payload: string }
  | { type: 'CLEAR_RESULTS' }
  | { type: 'RESET' }
