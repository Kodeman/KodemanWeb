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
      name: 'heroTagline',
      type: 'text',
      admin: {
        description: 'Tagline displayed under the hero title (e.g. "ONE BOARD AT A TIME")',
      },
    },
    {
      name: 'buildingSection',
      type: 'group',
      fields: [
        { name: 'heading', type: 'text' },
        { name: 'content', type: 'richText' },
      ],
    },
    {
      name: 'communitySection',
      type: 'group',
      fields: [
        { name: 'heading', type: 'text' },
        { name: 'content', type: 'richText' },
      ],
    },
    {
      name: 'inspirationSection',
      type: 'group',
      fields: [
        { name: 'heading', type: 'text' },
        { name: 'content', type: 'richText' },
      ],
    },
    // Legacy flat fields — keep for backward compatibility during migration
    {
      name: 'buildingSectionText',
      type: 'richText',
      admin: {
        description: 'Legacy field — use buildingSection.content instead',
        hidden: true,
      },
    },
    {
      name: 'communitySectionText',
      type: 'richText',
      admin: {
        description: 'Legacy field — use communitySection.content instead',
        hidden: true,
      },
    },
    {
      name: 'inspirationSectionText',
      type: 'richText',
      admin: {
        description: 'Legacy field — use inspirationSection.content instead',
        hidden: true,
      },
    },
    {
      name: 'blogTeaserText',
      type: 'richText',
      admin: { hidden: true },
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
