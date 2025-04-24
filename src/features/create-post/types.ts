// Create post feature types

export interface PostFormData {
  title: string
  content: string
  published: boolean
  excerpt?: string
}

export interface PostFormErrors {
  title?: string
  content?: string
}

export interface PostFormState {
  data: PostFormData
  errors: PostFormErrors
  isSubmitting: boolean
  isDirty: boolean
}

export type PostFormAction =
  | { type: 'SET_TITLE'; payload: string }
  | { type: 'SET_CONTENT'; payload: string }
  | { type: 'SET_PUBLISHED'; payload: boolean }
  | { type: 'SET_EXCERPT'; payload: string }
  | { type: 'SET_ERROR'; field: keyof PostFormErrors; message: string }
  | { type: 'CLEAR_ERRORS' }
  | { type: 'SUBMIT_START' }
  | { type: 'SUBMIT_SUCCESS' }
  | { type: 'SUBMIT_ERROR' }
  | { type: 'RESET' }
