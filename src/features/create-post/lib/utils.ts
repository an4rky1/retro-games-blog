// Post utility functions

import type { PostFormData, PostFormErrors } from '../types'

export function validatePostForm(data: PostFormData): PostFormErrors {
  const errors: PostFormErrors = {}
  
  if (!data.title || data.title.trim().length === 0) {
    errors.title = 'Title is required'
  } else if (data.title.length < 3) {
    errors.title = 'Title must be at least 3 characters'
  } else if (data.title.length > 200) {
    errors.title = 'Title must be less than 200 characters'
  }
  
  if (!data.content || data.content.trim().length === 0) {
    errors.content = 'Content is required'
  } else if (data.content.length < 50) {
    errors.content = 'Content must be at least 50 characters'
  }
  
  return errors
}

export function generateExcerpt(content: string, maxLength: number = 150): string {
  const plainText = content.replace(/[#*_~`]/g, '')
  
  if (plainText.length <= maxLength) {
    return plainText
  }
  
  return plainText.slice(0, maxLength).trim() + '...'
}

export function createEmptyPostData(): PostFormData {
  return {
    title: '',
    content: '',
    published: false,
    excerpt: ''
  }
}
