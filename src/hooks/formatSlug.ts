import type { FieldHook } from 'payload'

export const formatSlug: FieldHook = ({ data, value }) => {
  if (value) return value

  if (data?.title) {
    return data.title
      .toLowerCase()
      .replace(/[^\w\s-]/g, '')
      .replace(/\s+/g, '-')
      .replace(/-+/g, '-')
      .trim()
  }

  return value
}
