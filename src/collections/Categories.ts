import type { CollectionConfig } from 'payload'
import { formatSlug } from '../hooks/formatSlug'

export const Categories: CollectionConfig = {
  slug: 'categories',
  admin: {
    useAsTitle: 'name',
  },
  access: {
    read: () => true,
  },
  fields: [
    {
      name: 'name',
      type: 'text',
      required: true,
    },
    {
      name: 'slug',
      type: 'text',
      required: true,
      unique: true,
      hooks: {
        beforeValidate: [formatSlug],
      },
    },
    {
      name: 'site',
      type: 'select',
      required: true,
      options: [
        { label: 'kochaver.com', value: 'portfolio' },
        { label: 'The Sauna Build', value: 'sauna-build' },
      ],
    },
    {
      name: 'description',
      type: 'textarea',
    },
  ],
}
