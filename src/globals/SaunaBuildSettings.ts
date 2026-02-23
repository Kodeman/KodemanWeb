import type { GlobalConfig } from 'payload'

export const SaunaBuildSettings: GlobalConfig = {
  slug: 'sauna-build-settings',
  label: 'Sauna Build Settings',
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
      name: 'buildingSectionText',
      type: 'richText',
    },
    {
      name: 'communitySectionText',
      type: 'richText',
    },
    {
      name: 'inspirationSectionText',
      type: 'richText',
    },
    {
      name: 'blogTeaserText',
      type: 'richText',
    },
    {
      name: 'socialLinks',
      type: 'array',
      fields: [
        {
          name: 'platform',
          type: 'select',
          options: [
            { label: 'Discord', value: 'discord' },
            { label: 'Instagram', value: 'instagram' },
            { label: 'Facebook', value: 'facebook' },
            { label: 'TikTok', value: 'tiktok' },
          ],
        },
        { name: 'url', type: 'text' },
      ],
    },
  ],
}
