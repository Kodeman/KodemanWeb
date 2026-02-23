import type { GlobalConfig } from 'payload'

export const PortfolioSettings: GlobalConfig = {
  slug: 'portfolio-settings',
  label: 'Portfolio Settings',
  access: {
    read: () => true,
  },
  fields: [
    {
      name: 'tagline',
      type: 'text',
    },
    {
      name: 'heroHeading',
      type: 'text',
    },
    {
      name: 'heroSubtext',
      type: 'textarea',
    },
    {
      name: 'aboutText',
      type: 'richText',
    },
    {
      name: 'quoteText',
      type: 'textarea',
    },
    {
      name: 'philosophyPillars',
      type: 'array',
      maxRows: 3,
      fields: [
        { name: 'number', type: 'text' },
        { name: 'title', type: 'text' },
        { name: 'text', type: 'textarea' },
      ],
    },
    {
      name: 'socialLinks',
      type: 'array',
      fields: [
        { name: 'label', type: 'text' },
        { name: 'handle', type: 'text' },
        { name: 'url', type: 'text' },
      ],
    },
  ],
}
