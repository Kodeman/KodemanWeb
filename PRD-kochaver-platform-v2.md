# Product Requirements Document
## Kochaver Platform — kochaver.com + thesaunabuild.com
**Version:** 2.0
**Date:** February 23, 2026
**Author:** Kody Kochaver
**For:** Claude Code Implementation

---

## Table of Contents

1. [Project Overview](#1-project-overview)
2. [Technical Architecture](#2-technical-architecture)
3. [Content Model](#3-content-model)
4. [Site 1: kochaver.com — Portfolio](#4-site-1-kochavercom)
5. [Site 2: thesaunabuild.com — Blog & Community](#5-site-2-thesaunabuildcom)
6. [Design System](#6-design-system)
7. [Domain & Routing Configuration](#7-domain--routing-configuration)
8. [SEO & Metadata](#8-seo--metadata)
9. [Deployment & Infrastructure](#9-deployment--infrastructure)
10. [Implementation Phases](#10-implementation-phases)
11. [Seed Data: Complete Content](#11-seed-data-complete-content)

---

## 1. Project Overview

### What We're Building
A multi-tenant content platform serving two distinct websites from a single Next.js + Payload CMS codebase, deployed on Vercel. One admin panel manages all content across both sites.

### The Two Sites

**kochaver.com** — Professional portfolio site for Kody Kochaver. Positions him as a leader in "Artificial Integration" — the thoughtful integration of AI into daily life and work. Clean, editorial, polished. Targets hiring managers, collaborators, and the professional AI community.

**thesaunabuild.com** — Personal blog and community site documenting a DIY sauna build and recovery journey. Warm, conversational, inviting. Targets people in recovery, DIY builders, sauna enthusiasts, and wellness community.

### Core Principles
- **Vision Before Tools** — Start with the user experience, technology follows
- **Enable, Don't Take Over** — Simple admin experience, no unnecessary complexity
- **Build It to Last** — Clean architecture, proper content modeling, maintainable code

---

## 2. Technical Architecture

### Stack

| Layer | Technology | Version |
|-------|-----------|---------|
| Framework | Next.js | 15+ (App Router) |
| CMS | Payload CMS | 3.x (latest) |
| Database | Neon PostgreSQL | Serverless |
| File Storage | Vercel Blob | For media uploads |
| Hosting | Vercel | Serverless deployment |
| Styling | Tailwind CSS | 4.x |
| Fonts | Google Fonts | Instrument Serif, Source Sans 3, JetBrains Mono, DM Serif Display |
| Email | Resend | Transactional / contact forms |
| Analytics | Vercel Analytics | Privacy-friendly |
| Repository | GitHub | CI/CD via Vercel integration |

### Project Structure

```
kochaver-platform/
├── src/
│   ├── app/
│   │   ├── (portfolio)/              # kochaver.com routes
│   │   │   ├── layout.tsx            # Portfolio layout + nav
│   │   │   ├── page.tsx              # Homepage (single scroll)
│   │   │   ├── writing/
│   │   │   │   └── page.tsx          # Writing index
│   │   │   ├── projects/
│   │   │   │   └── page.tsx          # Projects index
│   │   │   └── connect/
│   │   │       └── page.tsx          # Contact page
│   │   │
│   │   ├── (sauna-build)/            # thesaunabuild.com routes
│   │   │   ├── layout.tsx            # Sauna Build layout + nav
│   │   │   ├── page.tsx              # Homepage
│   │   │   ├── posts/
│   │   │   │   ├── page.tsx          # Blog listing
│   │   │   │   └── [slug]/
│   │   │   │       └── page.tsx      # Individual post
│   │   │   ├── categories/
│   │   │   │   └── [slug]/
│   │   │   │       └── page.tsx      # Category listing
│   │   │   ├── community/
│   │   │   │   └── page.tsx          # Community / Connect page
│   │   │   └── contact/
│   │   │       └── page.tsx          # Follow / Contact
│   │   │
│   │   ├── (payload)/                # Payload admin routes
│   │   │   └── admin/
│   │   │       └── [[...segments]]/
│   │   │           └── page.tsx
│   │   │
│   │   ├── api/                      # API routes (Payload REST/GraphQL)
│   │   ├── layout.tsx                # Root layout
│   │   └── not-found.tsx             # 404 page
│   │
│   ├── collections/                  # Payload collection configs
│   │   ├── Posts.ts
│   │   ├── Projects.ts
│   │   ├── Pages.ts
│   │   ├── Media.ts
│   │   ├── Authors.ts
│   │   └── Categories.ts
│   │
│   ├── globals/                      # Payload global configs
│   │   ├── PortfolioSettings.ts
│   │   └── SaunaBuildSettings.ts
│   │
│   ├── components/
│   │   ├── portfolio/                # kochaver.com components
│   │   │   ├── PortfolioNav.tsx
│   │   │   ├── PortfolioHero.tsx
│   │   │   ├── PillarCard.tsx
│   │   │   ├── ProjectRow.tsx
│   │   │   ├── WritingLink.tsx
│   │   │   ├── ConnectCard.tsx
│   │   │   ├── QuoteBlock.tsx
│   │   │   ├── FadeIn.tsx
│   │   │   └── PortfolioFooter.tsx
│   │   │
│   │   ├── sauna-build/              # thesaunabuild.com components
│   │   │   ├── SaunaNav.tsx
│   │   │   ├── SaunaHero.tsx
│   │   │   ├── PostCard.tsx
│   │   │   ├── PostBody.tsx
│   │   │   ├── CategoryFilter.tsx
│   │   │   ├── CommunitySection.tsx
│   │   │   ├── NewsletterSignup.tsx
│   │   │   └── SaunaFooter.tsx
│   │   │
│   │   └── shared/                   # Shared components
│   │       ├── RichText.tsx          # Rich text renderer
│   │       ├── SEOHead.tsx
│   │       ├── ContactForm.tsx
│   │       └── ImageWithBlur.tsx
│   │
│   ├── lib/
│   │   ├── payload.ts                # Payload client
│   │   └── utils.ts                  # Shared utilities
│   │
│   ├── seed/                         # Content seeding scripts
│   │   ├── index.ts                  # Master seed runner
│   │   ├── authors.ts
│   │   ├── categories.ts
│   │   ├── projects.ts
│   │   ├── posts.ts                  # All 6 blog posts
│   │   └── globals.ts                # Portfolio + Sauna Build settings
│   │
│   └── middleware.ts                 # Domain-based routing
│
├── payload.config.ts                 # Payload configuration
├── tailwind.config.ts
├── tsconfig.json
├── next.config.ts
├── .env.local                        # Environment variables
└── package.json
```

### Middleware — Domain-Based Routing

```typescript
// src/middleware.ts
import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

export function middleware(request: NextRequest) {
  const hostname = request.headers.get('host') || ''
  const url = request.nextUrl.clone()

  // Skip Payload admin and API routes
  if (url.pathname.startsWith('/admin') || url.pathname.startsWith('/api')) {
    return NextResponse.next()
  }

  // Route based on domain
  if (hostname.includes('thesaunabuild.com')) {
    url.pathname = `/sauna-build${url.pathname}`
    return NextResponse.rewrite(url)
  }

  if (hostname.includes('kochaver.com') || hostname.includes('localhost')) {
    url.pathname = `/portfolio${url.pathname}`
    return NextResponse.rewrite(url)
  }

  return NextResponse.next()
}

export const config = {
  matcher: ['/((?!_next|static|favicon.ico|admin|api).*)'],
}
```

---

## 3. Content Model

### Collection: Posts

```typescript
{
  slug: 'posts',
  admin: {
    useAsTitle: 'title',
    defaultColumns: ['title', 'site', 'category', 'status', 'publishedDate'],
  },
  fields: [
    { name: 'title', type: 'text', required: true },
    {
      name: 'slug',
      type: 'text',
      required: true,
      unique: true,
      admin: { position: 'sidebar' },
      hooks: { beforeValidate: [formatSlug] },
    },
    {
      name: 'site',
      type: 'select',
      required: true,
      options: [
        { label: 'kochaver.com', value: 'portfolio' },
        { label: 'The Sauna Build', value: 'sauna-build' },
      ],
      defaultValue: 'sauna-build',
      admin: { position: 'sidebar' },
    },
    {
      name: 'category',
      type: 'relationship',
      relationTo: 'categories',
      admin: { position: 'sidebar' },
    },
    { name: 'featuredImage', type: 'upload', relationTo: 'media' },
    { name: 'excerpt', type: 'textarea', maxLength: 300 },
    {
      name: 'content',
      type: 'richText',
      // Payload Lexical editor — supports: headings, bold, italic, links,
      // images, blockquotes, lists (ordered + unordered), code blocks, embeds
    },
    {
      name: 'tags',
      type: 'array',
      fields: [{ name: 'tag', type: 'text' }],
    },
    {
      name: 'author',
      type: 'relationship',
      relationTo: 'authors',
      admin: { position: 'sidebar' },
    },
    {
      name: 'status',
      type: 'select',
      options: [
        { label: 'Draft', value: 'draft' },
        { label: 'Published', value: 'published' },
      ],
      defaultValue: 'draft',
      admin: { position: 'sidebar' },
    },
    {
      name: 'publishedDate',
      type: 'date',
      admin: { position: 'sidebar' },
    },
    {
      name: 'featured',
      type: 'checkbox',
      defaultValue: false,
      admin: { position: 'sidebar' },
    },
    {
      name: 'seo',
      type: 'group',
      fields: [
        { name: 'title', type: 'text', label: 'SEO Title' },
        { name: 'description', type: 'textarea', label: 'Meta Description', maxLength: 160 },
        { name: 'image', type: 'upload', relationTo: 'media', label: 'OG Image' },
      ],
    },
  ],
}
```

### Collection: Projects

```typescript
{
  slug: 'projects',
  admin: { useAsTitle: 'title' },
  fields: [
    { name: 'title', type: 'text', required: true },
    { name: 'slug', type: 'text', required: true, unique: true },
    {
      name: 'statusLabel',
      type: 'select',
      options: [
        { label: 'Active Build', value: 'active' },
        { label: 'Growing', value: 'growing' },
        { label: 'Complete', value: 'complete' },
      ],
    },
    { name: 'description', type: 'richText' },
    { name: 'shortDescription', type: 'textarea', maxLength: 200 },
    {
      name: 'tags',
      type: 'array',
      fields: [{ name: 'tag', type: 'text' }],
    },
    {
      name: 'links',
      type: 'array',
      fields: [
        { name: 'label', type: 'text' },
        { name: 'url', type: 'text' },
      ],
    },
    { name: 'featuredImage', type: 'upload', relationTo: 'media' },
    { name: 'sortOrder', type: 'number', defaultValue: 0 },
  ],
}
```

### Collection: Pages

```typescript
{
  slug: 'pages',
  admin: { useAsTitle: 'title' },
  fields: [
    { name: 'title', type: 'text', required: true },
    { name: 'slug', type: 'text', required: true, unique: true },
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
      name: 'layout',
      type: 'blocks',
      blocks: [
        {
          slug: 'hero',
          fields: [
            { name: 'heading', type: 'text' },
            { name: 'subheading', type: 'textarea' },
            { name: 'backgroundImage', type: 'upload', relationTo: 'media' },
          ],
        },
        {
          slug: 'richText',
          fields: [{ name: 'content', type: 'richText' }],
        },
        {
          slug: 'quote',
          fields: [
            { name: 'text', type: 'textarea' },
            { name: 'attribution', type: 'text' },
          ],
        },
        {
          slug: 'image',
          fields: [
            { name: 'image', type: 'upload', relationTo: 'media' },
            { name: 'caption', type: 'text' },
            { name: 'size', type: 'select', options: ['small', 'medium', 'full'] },
          ],
        },
        {
          slug: 'cta',
          fields: [
            { name: 'heading', type: 'text' },
            { name: 'text', type: 'textarea' },
            { name: 'buttonLabel', type: 'text' },
            { name: 'buttonLink', type: 'text' },
          ],
        },
      ],
    },
    {
      name: 'seo',
      type: 'group',
      fields: [
        { name: 'title', type: 'text' },
        { name: 'description', type: 'textarea', maxLength: 160 },
        { name: 'image', type: 'upload', relationTo: 'media' },
      ],
    },
  ],
}
```

### Collection: Media

```typescript
{
  slug: 'media',
  upload: {
    staticDir: 'media',
    mimeTypes: ['image/png', 'image/jpeg', 'image/gif', 'image/webp', 'image/svg+xml'],
    imageSizes: [
      { name: 'thumbnail', width: 400, height: 300, position: 'centre' },
      { name: 'card', width: 768, height: 512, position: 'centre' },
      { name: 'hero', width: 1920, height: undefined, position: 'centre' },
    ],
  },
  fields: [
    { name: 'altText', type: 'text', required: true },
    { name: 'caption', type: 'text' },
    { name: 'credit', type: 'text' },
  ],
}
```

### Collection: Authors

```typescript
{
  slug: 'authors',
  admin: { useAsTitle: 'name' },
  fields: [
    { name: 'name', type: 'text', required: true },
    { name: 'bio', type: 'textarea' },
    { name: 'avatar', type: 'upload', relationTo: 'media' },
    {
      name: 'socialLinks',
      type: 'array',
      fields: [
        {
          name: 'platform',
          type: 'select',
          options: ['linkedin', 'github', 'instagram', 'twitter', 'website'],
        },
        { name: 'url', type: 'text' },
      ],
    },
  ],
}
```

### Collection: Categories

```typescript
{
  slug: 'categories',
  admin: { useAsTitle: 'name' },
  fields: [
    { name: 'name', type: 'text', required: true },
    { name: 'slug', type: 'text', required: true, unique: true },
    {
      name: 'site',
      type: 'select',
      required: true,
      options: [
        { label: 'kochaver.com', value: 'portfolio' },
        { label: 'The Sauna Build', value: 'sauna-build' },
      ],
    },
    { name: 'description', type: 'textarea' },
  ],
}
```

### Global: Portfolio Settings

```typescript
{
  slug: 'portfolio-settings',
  fields: [
    { name: 'tagline', type: 'text' },
    { name: 'heroHeading', type: 'text' },
    { name: 'heroSubtext', type: 'textarea' },
    { name: 'aboutText', type: 'richText' },
    { name: 'quoteText', type: 'textarea' },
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
```

### Global: Sauna Build Settings

```typescript
{
  slug: 'sauna-build-settings',
  fields: [
    { name: 'tagline', type: 'text' },
    { name: 'heroHeading', type: 'text' },
    { name: 'buildingSectionText', type: 'richText' },
    { name: 'communitySectionText', type: 'richText' },
    { name: 'inspirationSectionText', type: 'richText' },
    { name: 'blogTeaserText', type: 'richText' },
    {
      name: 'socialLinks',
      type: 'array',
      fields: [
        { name: 'platform', type: 'select', options: ['discord', 'instagram', 'facebook', 'tiktok'] },
        { name: 'url', type: 'text' },
      ],
    },
  ],
}
```

---

## 4. Site 1: kochaver.com — Portfolio

### Design Direction
Editorial, minimal, polished. Warm earth tones with confident typography. Feels like a high-end architecture firm's site, not a typical tech portfolio. Every element earns its place.

### Color Palette

```
Background Primary:    #FAFAF6  (warm off-white)
Background Secondary:  #FFFFFF  (white, alternating sections)
Background Dark:       #1A1510  (deep warm brown — hero, quote, footer)
Text Primary:          #1A1510  (near-black warm)
Text Secondary:        #4A3D2E  (medium brown — body text)
Text Muted:            #6B5D4D  (light brown — secondary text)
Text Subtle:           #8A7E6E  (grey-brown — captions, metadata)
Text On Dark:          #FAFAF6  (off-white on dark backgrounds)
Text Dimmed On Dark:   #A09482  (muted on dark backgrounds)
Accent:                #B77934  (warm copper/amber — labels, highlights, hover)
Accent Light:          rgba(183,121,52,0.08)  (subtle backgrounds)
Border:                rgba(44,36,22,0.05)  (barely visible structure)
Border Hover:          rgba(183,121,52,0.25) (accent border on hover)
Status Active:         #4C854C  (green for "Building" status)
Status Growing:        #B77934  (amber for "Growing" status)
```

### Typography

```
Headings:    'Instrument Serif', serif — weight 400, tracking -0.02em
Labels:      'JetBrains Mono', monospace — weight 400-500, size 0.62-0.7rem, uppercase, tracking 0.15em
Body:        'Source Sans 3', sans-serif — weight 300, size 1.05-1.15rem, line-height 1.8
Tags/Meta:   'JetBrains Mono', monospace — weight 400, size 0.62rem
```

### Pages & Components

#### Homepage (single scrolling page)

**Navbar** (fixed, transparent → solid on scroll)
- Left: "Kody Kochaver" in Instrument Serif
- Right: Philosophy | Work | Writing | Connect (Source Sans 3, uppercase, small)
- Scrolled state: white background with subtle border, backdrop blur

**Hero Section** (full viewport height, dark background #1A1510)
- Small mono label top: "ARTIFICIAL INTEGRATION" in accent color (#B77934)
- Large heading (Instrument Serif, ~3.5rem): "I bring complex systems together" on line 1, "and make them simple." on line 2 dimmed (#A09482)
- Subtext below (Source Sans 3, 1.15rem, #A09482): "Helping people and organizations integrate AI into real life — with intention, patience, and a focus on what actually lasts."
- Bottom left: vertical scroll indicator line (40px, accent color) + "Scroll to explore" in small mono text
- Subtle grid overlay at very low opacity (0.025)
- Animate in: heading fades up with 1s ease, sublabel and subtext stagger in after

**About Strip** (white background, horizontal rule top)
- Grid layout: "BACKGROUND" mono label left column (sticky on scroll), prose content right column
- Content (see Appendix A for exact copy)
- Bold company names: **Jydo**, **Blacktee**, **Avidex**
- Max width ~900px

**Philosophy Section** (#FAFAF6 background)
- Label: "PHILOSOPHY" (mono, accent color)
- Heading (Instrument Serif, 2.8rem): "Everyone's talking about Artificial Intelligence."
- Second line in italic with accent color: "*I'm focused on the integration.*"
- Three pillar cards in a row (equal width):
  - Number (mono, accent, 0.7rem): "01" / "02" / "03"
  - Title (Instrument Serif, 1.6rem)
  - Body text (Source Sans 3, light weight)
  - Default state: transparent bg, subtle border (rgba(44,36,22,0.05))
  - Hover state: white bg, left accent bar (4px #B77934, scaleY 0→1), card shifts right 4px, subtle shadow

**Work Section** (white background)
- Label: "CURRENT WORK" (mono, accent)
- Heading: "Building in the open." (Instrument Serif, 2.5rem)
- Project rows (NOT cards — clean horizontal layout):
  - Left: title (Instrument Serif 1.3rem) + status badge (colored dot + label) + description (Source Sans, light)
  - Right: tags (mono, small, pill-shaped)
  - Separator line between rows
  - Hover: indent left padding slightly
- See Section 11 for exact project data

**Pull Quote** (full-width dark section #1A1510)
- Centered italic (Instrument Serif, 1.8rem, #FAFAF6): "The best integration is invisible. When it works, people don't notice the technology. They just notice that things work."
- Small accent bar (40px wide, 2px tall, #B77934) below quote
- Generous vertical padding (120px+)

**Writing Section** (#FAFAF6 background)
- Label: "WRITING" (mono, accent)
- Heading: "Thinking out loud." (Instrument Serif, 2.5rem)
- Writing links as rows:
  - Left: source label (mono, accent, 0.62rem) — e.g., "LINKEDIN", "THE SAUNA BUILD"
  - Right: title (Instrument Serif 1.2rem) + excerpt (Source Sans 3, muted)
  - Hover: entire row shifts right 4px, bottom border turns accent
- Pulls from Posts collection where site = 'portfolio' OR featured = true

**Connect Section** (white background)
- Label: "CONNECT" (mono, accent)
- Heading: "Let's build something." (Instrument Serif, 2.5rem)
- Subtext: "Interested in AI integration, systems thinking, or just want to swap notes on what you're building — I'm always up for the conversation."
- 4 cards in a row (equal width):
  - Label top (mono, subtle gray): "LINKEDIN" / "GITHUB" / "BLOG" / "EMAIL"
  - Handle/value (mono, accent, clickable): "/in/kodykochaver" etc.
  - Minimal card with subtle border
  - Hover: lift -2px, border turns accent, subtle shadow

**Footer** (dark background #1A1510)
- Left: "One board at a time." (italic Instrument Serif, 1.3rem, #FAFAF6) + "© 2026 Kody Kochaver" (mono, muted)
- Right: "Built with intention" (mono, muted)

#### Global Animation Pattern
- FadeIn component (IntersectionObserver): opacity 0→1, translateY 24px→0
- Each section staggers children with 100-150ms delays
- Threshold: 0.1, triggerOnce: true
- Duration: 0.8s ease-out

---

## 5. Site 2: thesaunabuild.com — Blog & Community

### Design Direction
Warm, grounded, inviting. Like sitting by a wood fire. More personal than kochaver.com — still clean and well-crafted but with more breathing room and organic warmth. Feels like a trusted friend documenting their journey.

### Color Palette

```
Background Primary:    #FAF6F0  (warm cream)
Background Secondary:  #FFFFFF  (white, for cards)
Background Dark:       #2C2416  (dark warm brown — header, footer, hero)
Text Primary:          #2C2416  (warm near-black)
Text Secondary:        #4A3D2E  (brown body text)
Text Muted:            #8A7E6E  (captions, dates)
Accent Primary:        #C17F3E  (warm amber/copper)
Accent Hover:          #A86B2F  (darker amber)
Card Border:           rgba(193,127,62,0.12)
Category Colors:
  Recovery:            #6B8F71  (sage green)
  Design:              #B77934  (amber)
  Sauna:               #8B6F4E  (warm brown)
```

### Typography

```
Headings:     'DM Serif Display', serif (warmer, more personality than portfolio)
Body:         'Source Sans 3', sans-serif — weight 300-400, size 1.05rem, line-height 1.85
Metadata:     'JetBrains Mono', monospace — 0.7rem, for dates and categories
```

### Pages

#### Homepage

**Hero Section** (full-width, dark background #2C2416)
- "The Sauna Build" (DM Serif Display, large, centered, #FAF6F0)
- "ONE BOARD AT A TIME" (JetBrains Mono, small, uppercase, tracking wide, #C17F3E)
- "Learn More" button (outlined, cream text, hover fills accent)

**Building Section** (#FAF6F0 background)
- Section heading: "Building" or similar
- Full text from homepage export (see Section 11)
- Warm, readable layout — max width ~720px centered

**Community Section** (#FFFFFF background)
- Section heading: "Community"
- Full text from homepage export (see Section 11)

**Inspiration Section** (#FAF6F0 background)
- Section heading: "Inspiration"
- Full text from homepage export (see Section 11)
- Includes the recovery narrative — handle with warmth

**Blog Teaser / Latest Posts** (#FFFFFF background)
- Heading: "FOLLOW THE JOURNEY"
- Subtext: "Welcome to our blog, a space where we share inspiring stories of recovery, document progress, and reflect on the lessons learned along the way."
- Grid of 3-4 most recent published post cards

**Coming Soon Section**
- "Build Documents and Guides — Coming Soon"
- Subtle, muted styling — not a CTA, just a preview

**Newsletter Signup** (dark background or accent background)
- Email input + subscribe button
- "Join the journey" or similar copy

**Footer** (dark background #2C2416)
- Social links: Discord, Instagram, Facebook, TikTok
- Contact / copyright
- "One Board at a Time" tagline

#### Blog Listing Page (/posts)
- Page heading: "Blog" or "The Journey"
- Category filter tabs: All | Recovery | Design | Sauna (each with category color)
- Post cards in responsive grid (2 columns desktop, 1 mobile):
  - Featured image (if available)
  - Category badge (colored by category)
  - Title (DM Serif Display)
  - Excerpt (Source Sans 3)
  - Date + estimated read time (JetBrains Mono, muted)
  - Hover: subtle lift, shadow
- Sort: newest first

#### Individual Post Page (/posts/[slug])
- Featured image (full-width or contained)
- Title (DM Serif Display, large — 2.5-3rem)
- Metadata bar: Author name, published date, category badge, estimated read time
- Rich text content:
  - Proper heading hierarchy (h2, h3, h4)
  - Blockquotes styled with left accent bar
  - Ordered and unordered lists styled warmly
  - Bold text for emphasis
  - Good paragraph spacing (line-height 1.85)
- "Share your story" CTA at bottom
- Related posts (same category, max 3) at bottom
- Max content width: ~720px

#### Categories Page (/categories/[slug])
- Category name + description
- Filtered post grid (same card component as /posts)

#### Community Page (/community)
- Welcome text about the community
- Links to Discord, social channels
- "Share your story" invitation
- Future: embedded discussions

#### Contact Page (/contact)
- Heading: "Join the Journey"
- Contact form: First name, Last name, Email, Message
- Social links sidebar
- Resend integration for form delivery

### Navigation
- Left: "The Sauna Build" text logo (DM Serif Display)
- Right: Posts | Connect | Follow
- Mobile: hamburger menu with slide-out drawer

---

## 6. Design System

### Tailwind Configuration

```typescript
// tailwind.config.ts
{
  theme: {
    extend: {
      colors: {
        portfolio: {
          bg: '#FAFAF6',
          dark: '#1A1510',
          text: '#1A1510',
          'text-secondary': '#4A3D2E',
          'text-muted': '#6B5D4D',
          'text-subtle': '#8A7E6E',
          accent: '#B77934',
        },
        sauna: {
          bg: '#FAF6F0',
          dark: '#2C2416',
          text: '#2C2416',
          'text-secondary': '#4A3D2E',
          'text-muted': '#8A7E6E',
          accent: '#C17F3E',
          'accent-hover': '#A86B2F',
          recovery: '#6B8F71',
          design: '#B77934',
          category_sauna: '#8B6F4E',
        },
      },
      fontFamily: {
        instrument: ['"Instrument Serif"', 'serif'],
        'dm-serif': ['"DM Serif Display"', 'serif'],
        sans: ['"Source Sans 3"', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
    },
  },
}
```

### Responsive Breakpoints
- Mobile: < 768px (single column, hamburger nav)
- Tablet: 768px–1024px (adjusted grid)
- Desktop: > 1024px (full layout)
- Max content width: 900px (portfolio), 720px (sauna build blog content)

### Shared Components

| Component | Purpose |
|-----------|---------|
| FadeIn | IntersectionObserver reveal animation (opacity + translateY) |
| RichText | Payload Lexical content renderer with typography styles |
| SEOHead | Dynamic meta tags, OG images, structured data |
| ContactForm | Form with Resend email integration |
| ImageWithBlur | Next.js Image with blur placeholder |

---

## 7. Domain & Routing Configuration

### Vercel Domains

```
kochaver.com           → Vercel project (portfolio routes)
www.kochaver.com       → Redirect to kochaver.com
thesaunabuild.com      → Vercel project (sauna-build routes)
www.thesaunabuild.com  → Redirect to thesaunabuild.com
kodeman.tech           → Redirect to kochaver.com
```

### Admin Access
Payload admin panel at: `kochaver.com/admin`
Protected by Payload's built-in auth. First admin user created on initial deploy.

### Redirects (Wix → New URLs)

```
/post/the-journey-behind-the-sauna-build → /posts/the-journey-behind-the-sauna-build
/post/don-t-do-it-alone → /posts/dont-do-it-alone
/post/finding-clarity-in-chaos-the-power-of-intention → /posts/finding-clarity-in-chaos-the-power-of-intention
/post/sauna-intentions-a-guide-to-your-four-keywords → /posts/sauna-intentions-a-guide-to-your-four-keywords
/post/setback-crafting-a-better-path-forward → /posts/setbacks-crafting-a-better-path-forward
/post/building-strong-one-step-at-a-time-celebrating-the-foundation-of-our-diy-sauna → /posts/building-strong-one-step-at-a-time
/blog → /posts
/blog/categories/recovery → /categories/recovery
/blog/categories/design → /categories/design
/blog/categories/sauna → /categories/sauna
/group/the-sauna-build-group/discussion → /community
/contact → /contact
```

All redirects should be 301 (permanent).

---

## 8. SEO & Metadata

### Per-Page Defaults

| Page | Title | Description |
|------|-------|-------------|
| kochaver.com / | Kody Kochaver — Artificial Integration | I bring complex systems together and make them simple. Helping people and organizations integrate AI into real life with intention. |
| kochaver.com /writing | Writing — Kody Kochaver | Thinking out loud about AI integration, systems thinking, and building with intention. |
| kochaver.com /projects | Work — Kody Kochaver | What I'm building in the open — from AI agents to DIY saunas. |
| thesaunabuild.com / | The Sauna Build — One Board at a Time | A DIY sauna building journey documenting recovery, community, and the power of creating something with purpose. |
| thesaunabuild.com /posts | Blog — The Sauna Build | Stories of recovery, sauna design insights, and build progress. One board at a time. |

### Blog Post SEO (auto-generated from content if not overridden)
- Title: `{post.title} — The Sauna Build`
- Description: `{post.excerpt}` (first 160 chars)
- OG Image: `{post.featuredImage}` or site default

### Technical SEO Requirements
- XML sitemaps for both domains (generate via next-sitemap or Payload plugin)
- robots.txt for both domains (allow all, reference sitemap)
- Canonical URLs per domain
- Open Graph tags on all pages (og:title, og:description, og:image, og:url)
- Twitter card tags (summary_large_image)
- JSON-LD: Person schema (portfolio), Blog schema (sauna build), BlogPosting schema (each post)
- RSS feed at thesaunabuild.com/rss.xml
- Reading time calculated from word count (~200 wpm)

---

## 9. Deployment & Infrastructure

### Environment Variables

```bash
# Database
DATABASE_URI=postgresql://...@neon.tech/kochaver-platform

# Payload
PAYLOAD_SECRET=<generate-random-secret>
NEXT_PUBLIC_SITE_URL=https://kochaver.com

# Vercel Blob (media uploads)
BLOB_READ_WRITE_TOKEN=<vercel-blob-token>

# Email (Resend)
RESEND_API_KEY=<resend-api-key>

# Analytics
NEXT_PUBLIC_VERCEL_ANALYTICS_ID=<auto-set-by-vercel>

# Domains
NEXT_PUBLIC_PORTFOLIO_DOMAIN=kochaver.com
NEXT_PUBLIC_SAUNA_DOMAIN=thesaunabuild.com
```

### Vercel Configuration (vercel.json)

```json
{
  "redirects": [
    { "source": "/post/:slug", "destination": "/posts/:slug", "permanent": true },
    { "source": "/blog", "destination": "/posts", "permanent": true },
    { "source": "/blog/categories/:cat", "destination": "/categories/:cat", "permanent": true },
    { "source": "/group/the-sauna-build-group/discussion", "destination": "/community", "permanent": true }
  ],
  "headers": [
    {
      "source": "/(.*)",
      "headers": [
        { "key": "X-Content-Type-Options", "value": "nosniff" },
        { "key": "X-Frame-Options", "value": "DENY" },
        { "key": "X-XSS-Protection", "value": "1; mode=block" }
      ]
    }
  ]
}
```

### Initial Deploy Sequence

```bash
# 1. Create project
npx create-payload-app@latest kochaver-platform -t website

# 2. Set up Neon database (Vercel integration or neon.tech dashboard)
# 3. Set up Vercel Blob storage (Vercel dashboard)
# 4. Configure env vars in Vercel
# 5. Connect GitHub repo to Vercel
# 6. Add custom domains in Vercel dashboard
# 7. Deploy: git push origin main
# 8. Visit /admin → create admin user
# 9. Run seed script (see Section 11)
# 10. Verify both domains resolve correctly
```

### Cost Estimate

| Service | Free Tier | Paid (if needed) |
|---------|-----------|-------------------|
| Neon PostgreSQL | 0.5 GB storage, 190 compute hrs/mo | $19/mo (Pro) |
| Vercel Hosting | 100 GB bandwidth, 100K invocations | $20/mo (Pro) |
| Vercel Blob | 1 GB storage | Pay-as-you-go |
| Resend Email | 100 emails/day | $20/mo |
| **Total** | **$0/mo to start** | **~$20-40/mo at growth** |

---

## 10. Implementation Phases

### Phase 1: Foundation (Week 1-2) — CRITICAL
- [ ] Scaffold Next.js + Payload project from website template
- [ ] Configure Neon database + Vercel Blob
- [ ] Define all collections: Posts, Projects, Pages, Media, Authors, Categories
- [ ] Define globals: PortfolioSettings, SaunaBuildSettings
- [ ] Set up domain-based middleware routing
- [ ] Deploy to Vercel with kochaver.com
- [ ] Create admin user, verify admin panel

### Phase 2: Portfolio Site (Week 2-3) — HIGH
- [ ] Build portfolio layout with fixed nav
- [ ] Implement all homepage sections (hero → about → philosophy → work → quote → writing → connect → footer)
- [ ] Wire up dynamic content from Payload globals and collections
- [ ] Implement FadeIn animations and all hover interactions
- [ ] Responsive design (mobile, tablet, desktop)
- [ ] SEO metadata and OG tags
- [ ] Seed portfolio content (projects, settings)

### Phase 3: Sauna Build Site (Week 3-4) — HIGH
- [ ] Build sauna-build layout with nav
- [ ] Implement homepage with all content sections
- [ ] Build blog listing page with category filters
- [ ] Build individual post template with rich text rendering
- [ ] Build category pages
- [ ] Build community and contact pages
- [ ] Responsive design
- [ ] Run seed script for all 6 blog posts
- [ ] Set up Wix → new URL redirects
- [ ] Connect thesaunabuild.com domain

### Phase 4: Polish & Launch (Week 5) — HIGH
- [ ] Cross-browser testing (Chrome, Safari, Firefox, mobile Safari)
- [ ] Performance audit (Core Web Vitals, Lighthouse 90+ target)
- [ ] Custom 404 pages for both sites
- [ ] Contact form integration with Resend
- [ ] XML sitemaps for both domains
- [ ] RSS feed for sauna build
- [ ] robots.txt
- [ ] Final content review in admin panel
- [ ] DNS cutover from Wix to Vercel

### Phase 5: Growth Features (Post-Launch) — MEDIUM
- [ ] Vercel Analytics setup
- [ ] Newsletter signup (Resend or Buttondown)
- [ ] Blog comments (Giscus or Payload-native)
- [ ] "Build Documents and Guides" section
- [ ] Reading time display on posts
- [ ] Related posts component
- [ ] Search functionality
- [ ] Dynamic OG image generation (Vercel OG)
- [ ] kodeman.tech redirect

---

## 11. Seed Data: Complete Content

This section contains ALL content needed to populate both sites on initial deploy. Implement as a seed script (`src/seed/`) that can be run via `pnpm seed` or a Payload admin action.

---

### 11.1 Authors

```json
[
  {
    "name": "Kody Kochaver",
    "bio": "Builder, systems integrator, and recovery advocate documenting the intersection of technology, craftsmanship, and intentional living.",
    "socialLinks": [
      { "platform": "linkedin", "url": "https://linkedin.com/in/kodykochaver" },
      { "platform": "instagram", "url": "https://www.instagram.com/thesaunabuild/" },
      { "platform": "website", "url": "https://kochaver.com" }
    ]
  }
]
```

---

### 11.2 Categories

```json
[
  {
    "name": "Recovery",
    "slug": "recovery",
    "site": "sauna-build",
    "description": "Stories of healing, growth, and building a life in recovery."
  },
  {
    "name": "Design",
    "slug": "design",
    "site": "sauna-build",
    "description": "Sauna design principles, intentions, and creative decisions."
  },
  {
    "name": "Sauna",
    "slug": "sauna",
    "site": "sauna-build",
    "description": "Build progress, technical guides, and construction updates."
  },
  {
    "name": "AI Integration",
    "slug": "ai-integration",
    "site": "portfolio",
    "description": "Thoughts on integrating AI into real life and work."
  },
  {
    "name": "Building",
    "slug": "building",
    "site": "portfolio",
    "description": "What I'm building and what I'm learning."
  }
]
```

---

### 11.3 Projects

```json
[
  {
    "title": "Family Agent",
    "slug": "family-agent",
    "statusLabel": "active",
    "shortDescription": "A home AI system designed around a single principle: help my kids build good habits, not do their work for them. The hardest design decisions have nothing to do with the tech.",
    "tags": ["Agent Orchestration", "MCP", "Human-Centered AI"],
    "sortOrder": 1
  },
  {
    "title": "Patina",
    "slug": "patina",
    "statusLabel": "active",
    "shortDescription": "AI-powered tooling built to solve real workflow problems — exploring how automation can augment daily work without adding complexity.",
    "tags": ["AI Tooling", "Workflow Design"],
    "sortOrder": 2
  },
  {
    "title": "The Sauna Build",
    "slug": "the-sauna-build",
    "statusLabel": "growing",
    "shortDescription": "A DIY sauna project and community documenting the intersection of building with your hands and building a life in recovery. One board at a time.",
    "tags": ["Recovery", "Community", "thesaunabuild.com"],
    "links": [{ "label": "Visit Site", "url": "https://thesaunabuild.com" }],
    "sortOrder": 3
  }
]
```

---

### 11.4 Portfolio Settings (Global)

```json
{
  "tagline": "Artificial Integration",
  "heroHeading": "I bring complex systems together and make them simple.",
  "heroSubtext": "Helping people and organizations integrate AI into real life — with intention, patience, and a focus on what actually lasts.",
  "aboutText": "Over a decade of integrating technologies that weren't designed to work together — AV systems, enterprise platforms, operational workflows. I founded Jydo to build the interoperability layer an entire industry assumed existed. At Blacktee, I turned internal integration tools into a product. At Avidex, I made complex enterprise systems disappear behind simple experiences.\n\nNow I'm focused on what I believe is the most important integration challenge of our time: weaving AI into daily life and work so it makes people more capable — not more dependent.",
  "quoteText": "The best integration is invisible. When it works, people don't notice the technology. They just notice that things work.",
  "philosophyPillars": [
    {
      "number": "01",
      "title": "Vision Before Tools",
      "text": "Start with what the experience should feel like. The technology follows. When it works, you don't notice the tech at all — you just notice that things work."
    },
    {
      "number": "02",
      "title": "Enable, Don't Take Over",
      "text": "The best tools don't replace the work — they help you do the work better. AI should make the path clearer, not walk it for you."
    },
    {
      "number": "03",
      "title": "Build It to Last",
      "text": "Patience over hype. Process over shortcuts. Something that holds together when life gets hard — not just something that demos well today."
    }
  ],
  "socialLinks": [
    { "label": "LinkedIn", "handle": "/in/kodykochaver", "url": "https://linkedin.com/in/kodykochaver" },
    { "label": "GitHub", "handle": "Coming soon", "url": "#" },
    { "label": "Blog", "handle": "thesaunabuild.com", "url": "https://thesaunabuild.com" },
    { "label": "Email", "handle": "Say hello", "url": "mailto:kody@kochaver.com" }
  ]
}
```

---

### 11.5 Sauna Build Settings (Global)

```json
{
  "tagline": "One Board at a Time",
  "heroHeading": "The Sauna Build",
  "buildingSectionText": "Every great sauna begins with an idea, but it's the process—the research, the planning, the hands-on work—that turns that idea into reality. Here, I document every step of designing and building my own sauna. From exploring materials and techniques to planning the construction and troubleshooting challenges, this space is where I share it all. You'll find research, design tips, and step-by-step plans that make the complex feel achievable. I'm not a professional builder; I'm just someone who believes that with enough curiosity and persistence, anyone can create something meaningful. Mistakes? Guaranteed! But each one is an opportunity to learn, improve, and keep moving forward.",
  "communitySectionText": "No one builds alone—not really. This space is for those of us who dream about the heat, the steam, and the connection that saunas bring. It's not just about my story; it's about yours too. Here, we can share ideas, swap tips, and inspire each other with our experiences. Whether you're starting your first design, reminiscing about a sauna from your childhood, or just love the ritual, this is your place to belong. Together, we'll create more than just structures; we'll form a community united by creativity, resilience, and the healing power of shared stories.",
  "inspirationSectionText": "This project is personal. It's more than just a sauna—it's a symbol of recovery, focus, and the power of creating something with purpose. After years of battling alcohol addiction, I wanted something to anchor me, to remind me what discipline and focus can build. This project is my reminder. It's an act of replacing old, harmful habits with something constructive and meaningful. I'm sharing my highs and lows here—because maybe you'll find a piece of your own story in mine. My hope is to inspire others, whether they're on a similar recovery path or seeking fulfillment through creative work. If you're on your own path of healing or discovery, know that you're not alone.\n\nJoin in my journey. Build something. Share your story. You're in the right place.",
  "blogTeaserText": "Welcome to our blog, a space where we share inspiring stories of recovery, document progress, and reflect on the lessons learned along the way. Here, we'll take you on the journey of growth, resilience, and rebuilding, offering insights and updates as we navigate this path together.",
  "socialLinks": [
    { "platform": "discord", "url": "https://discord.gg/xyCDMNxW" },
    { "platform": "instagram", "url": "https://www.instagram.com/thesaunabuild/" },
    { "platform": "facebook", "url": "https://www.facebook.com/thesaunabuild" },
    { "platform": "tiktok", "url": "https://www.tiktok.com/@thesaunabuild" }
  ]
}
```

---

### 11.6 Blog Posts (Complete Content)

All posts below have:
- `site`: `"sauna-build"`
- `author`: Reference to "Kody Kochaver" author record
- `status`: `"published"`

The `content` field below is provided as structured text. When seeding, convert to Payload's Lexical rich text format. Preserve all heading levels, bold text, blockquotes, ordered lists, unordered lists, and paragraph breaks exactly as structured here.

---

#### POST 1

```json
{
  "title": "The Journey Behind The Sauna Build",
  "slug": "the-journey-behind-the-sauna-build",
  "publishedDate": "2025-02-13",
  "category": "recovery",
  "featured": true,
  "excerpt": "Six months sober. If you'd told me a year ago that I would be sitting here, reflecting on this milestone, I probably wouldn't have believed you. I had hit rock bottom and almost lost everything I love.",
  "tags": ["recovery", "sobriety", "beginning", "community"],
  "seo": {
    "title": "The Journey Behind The Sauna Build — The Sauna Build",
    "description": "The story of how six months of sobriety led to building a sauna, a community, and a new life. A personal journey of recovery, healing, and transformation."
  }
}
```

**Content (rich text):**

Six months ago, my life looked very different. I struggled with alcohol, and almost lost everything that mattered to me—my family, my health, and my sense of purpose. Six months sober. If you'd told me a year ago that I would be sitting here, reflecting on this milestone, I probably wouldn't have believed you. I had hit rock bottom and almost lost everything I love. The road to recovery has been messy, humbling, challenging, and not without failure. Along the way, I've learned more about myself than I ever thought possible. And it's been the most meaningful thing I've done in my life.

One of the hardest moments came recently, when I lost my dad to alcohol. He passed away at an early age, leaving a void that's impossible to fill. For years, I watched how addiction robbed him of the chance to truly experience life and be present. His absence, even while alive, cast a shadow over my adult life. I see now how deeply the cycles of addiction run in my family, generation after generation. And for a long time, I was following the same pattern that consumed him. Now I am redefining what my life looks like without alcohol, and it's been incredibly positive.

Today, I'm starting something new. This project—"The Sauna Build"— is more than just a construction endeavor; it's a journey of recovery, learning and growth. Saunas are envisioned as a place of solace and rejuvenation, crafted with care and intention. It stands as a metaphor for the recovery journey—requiring patience, dedication, and a commitment to creating something beautiful and meaningful. Through this build and website, I hope to inspire others to embark on their own paths of healing and transformation.

This blog post is an open window into my thoughts, my feelings, and my plans. This is something new for me, as is sobriety. I hope that by sharing both my story and the vision for this project, it'll resonate with you and create a sense of community.

## Recognizing Patterns and Breaking the Cycle

Addiction isn't just an individual struggle—it's often a family legacy. Growing up, I watched how alcohol consumed my father. At first, it was the occasional drink after work. But over the years, it took hold of him, stealing his health, his relationships, and eventually, his life.

For a long time, I thought I was immune to it. I could handle it, or so I told myself. But addiction has a way of creeping in quietly, until one day you look around and realize it's about to take everything.

The hardest part for me wasn't just quitting alcohol—it was facing the emotional patterns that kept me trapped. I've always struggled to face emotions head-on. Sharing my feelings? Forget it. Asking for help? Never. My instinct was to isolate, to handle things on my own. Writing this is my pushing hard against these patterns.

Here's what recovery has taught me: healing is not a solo journey. It takes courage to ask for help and strength to embrace vulnerability. Recognizing the patterns that hold us back is the first step toward breaking free from them.

## Starting The Sauna Build

When you set out on the path to sobriety, you need an anchor—something to help ground you. For some, it's a hobby. For some, it's journaling, staying active, or spending quality time with loved ones. For me, it's all of the above—and that's exactly what this project represents.

Through this project, I'm sharing my journey, not as an expert, but as someone who's learning alongside you. I want to create a resource for building, a space for learning, and above all, a community.

At its core, The Sauna Build is an initiative to share stories, resources, and encouragement with the community. It's a space where I can give voice to my experiences and shine a light on the importance of staying committed, even when the road gets difficult. Here's how I'm approaching it:

1. **Creating and Sharing Resources** — This site will serve as a living library of resources, tailored for anyone who dreams of building their own sauna or embarking on a similar project. Along the way, I'll document every step of my sauna design and build process—not just the victories, but the challenges too.

2. **Documenting as I Learn** — I want to be clear—I'm no expert. This project is as much about learning for me as it might be for you. I don't have all the answers, but I'm committed to figuring things out along the way and sharing both the successes and the stumbles.

3. **Building a Community** — One of the most powerful aspects of recovery is knowing you're not alone. My hope is that The Sauna Build becomes a place for others to share their stories, find encouragement, and celebrate their wins—no matter how small.

4. **Have Fun** — This project will require focused effort, but I'm doing it for the joy of the journey. I want to have fun along the way. Every step—whether it brings success or presents a challenge—is a chance to learn and discover something new.

## Looking Ahead

This build is going to take time, effort, and patience—just like recovery. But I'm excited to share every step with you. My hope is that this website becomes a place of motivation, learning, and connection.

## How You Can Get Involved

If you're reading this and connecting with anything I've shared, I'd love for you to be part of this project. Whether it's leaving a comment, sharing your own story, or simply using some of the resources I'll feature, The Sauna Build isn't just mine—it's ours. I encourage open discussions in the comments and look forward to inviting guest contributions or interviews with people who've built their own saunas.

If you're on your own recovery journey, remember this—you're not alone. Healing takes time, but every small victory matters.

---

#### POST 2

```json
{
  "title": "Don't do it alone.",
  "slug": "dont-do-it-alone",
  "publishedDate": "2025-02-22",
  "category": "recovery",
  "featured": true,
  "excerpt": "Recovery isn't just about quitting something, it's about building something better in its place. It's about replacing old habits with something meaningful, something that brings renewal and purpose.",
  "tags": ["recovery", "community", "support", "Leah Kochaver", "Middle West Studio"],
  "seo": {
    "title": "Don't Do It Alone — The Sauna Build",
    "description": "Why community and partnership are essential in recovery and in building. Introducing Leah Kochaver as co-designer and the importance of not doing it alone."
  }
}
```

**Content (rich text):**

Recovery isn't just about quitting something, it's about building something better in its place. It's about replacing old habits with something meaningful, something that brings renewal and purpose. That's why I took on this sauna project. It's more than just a structure; it's a symbol of discipline, healing, and transformation, something I can create with my own hands.

But I'm not doing this alone. My wife, Leah, has been by my side through the hardest moments of my life. She has believed in me when I couldn't believe in myself. She's supported me in ways I can never fully put into words, and now, she's going to be a huge part of this journey too.

This project is about building connection, support, and community. Just like in recovery, success isn't found in isolation, but in the people who walk alongside us.

## Why Community is Essential in Recovery

Recovery isn't just about willpower, it thrives on connection. Studies show that people with strong support networks are more likely to succeed in their recovery journeys, and I've experienced that firsthand.

One of addiction's most deceptive tricks is isolation. It convinces you that you're alone. But the truth is, we need others, not just to hold us accountable, but to remind us that we are worthy of love and belonging. A strong support system provides:

- **Accountability** — The right people keep you grounded and on track.
- **Understanding** — Knowing others have faced similar struggles can be deeply comforting.
- **Encouragement** — A kind word or shared experience can give you the strength to keep going.

For me, Leah has been my rock — a constant source of love, strength, and patience. I wouldn't be where I am today without her unwavering support.

## A Shared Vision: Constructing Together

Leah is more than just my life's companion — she is a profoundly gifted interior designer and owner of Middle West Studio, where she breathes life into multifunctional spaces through nuanced choices. While I handle the material assembly and engineering considerations, she envisions the experience as a whole, considering variables such as configuration, ambiance, and flow.

Since embarking on research, I've come to understand sauna design as a delicate equilibrium of engineering and art. Balance must be struck between:

- **Proper Airflow & Thermal Distribution** — Ensuring functional operation.
- **Material Selection** — Choosing durable, aesthetically-pleasing materials.
- **Lighting & Atmosphere** — Developing an inviting, warm environment.
- **Seating Arrangement & Layout** — Maximizing comfort while maintaining clean functionality.
- **Journey & Experience** — Crafting a sanctuary from the moment one enters.

Something profoundly meaningful arises when we build as a unit. Leah and I weigh these factors jointly, deliberately melding practicality and beauty to craft something uniquely ours.

## Building a Supportive Circle

Returning to the importance of relationships in recovery, cultivating a robust support system is among the most impactful investments one can make. Here are a few focus areas I've found helpful:

**Seek Areas of Shared Purpose** — Look to places where folks share objectives and challenges. Recovery groups, online forums, even your local gym provide a sense of community.

**Be Open and Honest** — Trust blossoms through time and authentic connections. By vulnerably exchanging thoughts and experiences, meaningful discussions and profound bonds emerge.

**Reach Back to Old Friends** — Sometimes the backing we need is already present, though obscured. My addiction pulled me from caring connections built over years. Shame often shadows recovery, hindering reconnection. Overcoming that shame has been among my toughest yet most gratifying steps.

**Helping Others** — Lending support frequently breeds received aid. Nurturing bonds through aiding another may evolve into mutual encouragement.

## What's Next?

Over the subsequent weeks, we'll be honing our design, establishing a financial plan, and mapping out the construction schedule. I'll be sharing all pertinent information, including concept sketches, inspirations, budgeting strategies, and more. And I sincerely want your feedback!

Whether you're navigating rehabilitation, envisioning a similar venture, or simply seeking avenues for connection, don't hesitate to reach out. Collectively, we can build something beautiful, one board at a time.

---

#### POST 3

```json
{
  "title": "Finding Clarity in Chaos: The Power of Intention",
  "slug": "finding-clarity-in-chaos-the-power-of-intention",
  "publishedDate": "2025-03-06",
  "category": "recovery",
  "featured": true,
  "excerpt": "In times of uncertainty, I've found it helpful to pause, sit with my thoughts, and revisit my core intentions. What am I truly hoping to achieve? What drives me forward?",
  "tags": ["recovery", "intention", "mindfulness", "process"],
  "seo": {
    "title": "Finding Clarity in Chaos: The Power of Intention — The Sauna Build",
    "description": "How setting clear intentions provides focus during uncertainty. Drawing parallels between recovery, professional challenges, and building a sauna."
  }
}
```

**Content (rich text):**

This week has been marked by significant challenges. In my professional life, major changes within my work community have deeply affected me. Widespread job cuts have reshaped daily interactions, shaken morale, and led to the departure of many talented and valued colleagues. It's been a time of uncertainty, forcing me to reflect on how to move forward amidst the unknown.

In times like these, I've found it helpful to pause, sit with my thoughts, and revisit my core intentions. What am I truly hoping to achieve? What drives me forward? Defining these principles with clarity and purpose acts as a guiding tool—a way to stay grounded, focused, and present, even when the road ahead feels daunting and unclear. This period of reflection has helped me process the changes, understand how they affect me, and determine how I can move forward with intention and resilience.

These moments of reflection remind me that life's journeys are rarely smooth. They're often filled with challenges that feel overwhelming and moments of discomfort as we navigate uncertainty. However, by anchoring ourselves to our intentions, we gain clarity and purpose, allowing us to adapt to change while continuing to move in the right direction.

In my early recovery journey, I struggled to stay sober. I knew I wanted to, and I knew I had to, but relapse often felt like an inevitable detour. This time, however, feels different. Setting a clear intention to stay sober has given me greater focus and purpose. Understanding *why* I want to stay sober has turned the path ahead into something more meaningful and manageable. Intentions, I've realized, are transformative—they provide clarity, focus, and strength to move forward, even when the journey is hard.

Intention is a compass, guiding us through uncertainty cutting through distractions. When we focus on our principles and intentions, we build a reliable tool to navigate life's challenges. Intention helps us tune out the noise, prioritize what matters most, and move forward with clarity and peace.

Again, drawing parallels between building this sauna and recovery. Both demand that we slow down, gain clarity, and follow a plan—even when things feel messy or uncertain. Both remind us to honor the process, to show flexibility when plans go awry, and to trust the value of the work itself.

As I embark on building this sauna, I know there will be forks in the road and adjustments to be made along the way. But starting with a clear understanding of why I'm doing this gives me confidence to take each step forward. Whether in recovery, work, or creative pursuits, intention is the foundation that steadies us, helping us turn challenges into opportunities for growth.

## Setting the Intention

Understanding the significance of intentionality in design, I aim to approach the construction of our sauna with a deliberate and methodical mindset. Prior to initiating the design process—whether through preliminary sketches or decisions regarding dimensions and material selection—it is essential to establish a set of guiding design principles. It all begins with a simple yet essential question: *What truly matters to me right now—and why does it matter?*

To bring greater clarity and intentionality to this project, I've created two worksheets designed to guide the process of defining what truly matters and how to align decisions with these priorities:

1. The first worksheet focuses on identifying core values and motivations, helping to uncover the deeper "why" behind the sauna build.
2. The second worksheet captures basic use cases, ensuring that each step of the design and construction process is purposeful and aligned with our intentions.

My hope is that these tools are not only helpful for this sauna project but can also inspire others who may be exploring their own creative or practical endeavors.

Good things take time. Building a sauna is a step-by-step journey, from drafting layouts to installing materials. My first step is to document our design principles in a comprehensive design brief.

## Leaving Room for Adaptation

While design principles keep us aligned, flexibility is key. One of the most exciting aspects of building a sauna is the chance to creatively solve challenges as they arise. I don't have all the answers upfront—and that's okay. When faced with obstacles, I know I can rely on my guiding principles to approach solutions thoughtfully.

Each sauna build is unique, shaped by its own set of circumstances—whether it's adjusting a layout to fit the terrain, sourcing alternative materials, or revisiting the budget. Embracing these adjustments is part of the process.

We often fixate on the end goal, forgetting the value of the journey that takes us there. In recovery, it's tempting to focus solely on achieving sobriety, overlooking the growth and learning that unfold along the way. Similarly, when building a sauna, rushing toward the finish line can cause us to miss the beauty and meaning found in each deliberate step.

## A Shared Journey

Whether it's building a sauna, a home, or a fulfilling life, the act of creation teaches us about commitment, patience, and the art of bringing vision to life. Each step—a decision, a lesson, a moment of stillness—builds something uniquely yours.

What intentions are you holding today? How will you use them to guide your path forward? Let's embrace this journey together, piece by piece, one day, one choice, one board at a time.

---

#### POST 4

```json
{
  "title": "Sauna Intentions: A Guide to Your Four Keywords",
  "slug": "sauna-intentions-a-guide-to-your-four-keywords",
  "publishedDate": "2025-03-06",
  "category": "design",
  "featured": false,
  "excerpt": "Building a sauna is more than a project; it's a doorway to a specific kind of life. This guide will help you condense your vision into four meaningful keywords—your personal compass throughout the process.",
  "tags": ["design", "intention", "planning", "guide", "worksheet"],
  "seo": {
    "title": "Sauna Intentions: A Guide to Your Four Keywords — The Sauna Build",
    "description": "A practical guide to defining your sauna build vision through four meaningful keywords. A worksheet-driven approach to intentional design."
  }
}
```

**Content (rich text):**

Building a sauna is more than a project; it's a doorway to a specific kind of life, one filled with moments that matter to you. To ensure your sauna truly reflects your aspirations, this guide will help you condense your vision into four meaningful keywords—your personal compass throughout the process. These words will act as anchors, keeping you connected to your "why."

## 1. Dive Into Your "Why"

Start by reflecting on what drew you to the idea of building a sauna in the first place. Think about what you hope this space will bring into your life. Ask yourself questions like:

- Is it about relaxation and finding a peaceful retreat?
- Does it represent wellness and improving your health?
- Is it about connection, creating moments with family or friends?
- Or is it about something deeper, like ritual, honoring traditions or personal growth?

Write down the first thoughts that come to mind.

## 2. Reflect on Who Will Share This Space

Consider the people this sauna is meant to serve. It's about more than just physical space; it's an opportunity to bring something meaningful into your shared lives. Think about:

- How will your family or household benefit?
- Will this be a social hub or a private haven?
- Are there unique needs, such as a safe space for children or accessibility for older relatives?

Jot down the emotions or values tied to how you envision others experiencing the sauna.

## 3. Picture the Moments You Hope to Create

Close your eyes and imagine your sauna in use. What kind of experiences come to life? Are they shaped by:

- Quiet solitude, just you and your thoughts?
- Celebration, laughter shared with loved ones?
- Rejuvenation, a place to feel renewed in body and mind?

Allow emotions, smells, or sounds to influence your choices. Describe the feeling you associate with these moments, then look for a keyword that resonates.

## 4. Identify Deeper Values That Guide You

Think about the bigger picture your sauna represents. Which principles or ideals are you committed to in your life, and how does the sauna reflect them? Consider:

- Mindfulness and Presence—finding stillness amid life's chaos.
- Sustainability—values of care for the environment.
- Tradition—honoring roots that keep you grounded.

Reflect honestly and capture one word that holds deep meaning for you.

## 5. Distill and Prioritize

After working through the steps above, you should have a small collection of meaningful words. Review them. Which ones resonate most deeply with your intentions? Challenge yourself to narrow it down to four words that truly embody the essence of what your sauna represents.

Here's an example to guide you:

- Calm
- Togetherness
- Rejuvenation
- Harmony

Write your four words somewhere meaningful—a journal, your project notes, or even on your phone—as a reminder of what this venture is all about. These words are your guideposts, ensuring every decision you make aligns with these core intentions.

By identifying these four keywords, you're not just planning a sauna; you're shaping a sanctuary that reflects what truly matters to you. Whatever words you choose, may they inspire you to create a space that nurtures your mind, body, and heart.

---

#### POST 5

```json
{
  "title": "Setbacks: Crafting a better path forward.",
  "slug": "setbacks-crafting-a-better-path-forward",
  "publishedDate": "2025-04-14",
  "category": "design",
  "featured": true,
  "excerpt": "The initial momentum was exhilarating. I finalized our plans, pinpointed what seemed like the perfect location, and dove headfirst into designing the building. Then came the zoning permit denial.",
  "tags": ["setbacks", "zoning", "design", "resilience", "process"],
  "seo": {
    "title": "Setbacks: Crafting a Better Path Forward — The Sauna Build",
    "description": "How a zoning permit denial became an opportunity to build something better. A story of setbacks, adaptation, and finding growth in obstacles."
  }
}
```

**Content (rich text):**

First, I want to take a moment to apologize for the recent quiet. The past weeks have been a whirlwind of determination, setbacks, and ultimately, transformation. I'm excited to share the progress we've made, the setbacks we've faced, and how challenges have brought us closer to something even better.

The initial momentum was exhilarating. I finalized our plans, pinpointed what seemed like the perfect location for our sauna, and dove headfirst into designing the building. Hours were spent drafting blueprints, creating cut sheets, preparing parts lists, and sourcing lumber. There is something uniquely satisfying about seeing ideas on paper begin to take shape in the physical world. It felt real, this sauna was really happening.

But then came the zoning permit. My application was denied due to setback constraints that I honestly hadn't fully understood. It was a moment of deep frustration and disappointment. I had poured so much energy into this project, and hitting a regulatory roadblock felt like a personal failure. Yet, as I've come to realize, these obstacles often hold the greatest opportunities for growth. The refusal forced me to slow down, reassess, and approach the situation with new curiosity and care.

Determined to move forward, I contacted our surveyor and spoke with the zoning commissioner. These conversations were invaluable and taught me the importance of seeking expert perspectives when facing unfamiliar obstacles. With their guidance, I gained clarity on the limitations and knew exactly what was expected. Stakes and string in hand, I took to the property to physically map out the boundaries and visualize the possibilities. The process became more than just problem-solving; it was a chance to deepen my connection to the purpose of this build.

Returning to our intentions set earlier in our planning led to a key realization. At the outset, we had envisioned the sauna as an integral part of our daily lives, not a distant feature of our property. Moving the sauna closer to the back patio reinforced that vision, creating a more seamless connection between our home and this new gathering place. The change in plans wasn't just practical; it was intentional and rooted in what matters most to us.

When I resubmitted our application, it was approved. That approval carried with it not just the ability to continue, but the knowledge that we were now building something better aligned with our goals. The whole experience reaffirmed how setbacks, while uncomfortable, often improve the final outcome by forcing us to think deeply and make deliberate choices. A reminder that this project is not just about the final structure but also about growing through the process.

And now? It's time to celebrate this milestone! This weekend, we're hosting friends and family with a mobile sauna to mark this moment. Thanks @kindled.community.sauna! It's a perfect pause before the build begins to come together. Connection, relaxation, and reflection—that's what this weekend will be about.

Looking ahead, there's still so much more to share. Detailed plans, practical guides, and building updates are all in the works. But for now, I'm reflecting on how far we've come—not in flawless execution, but in persistence, adaptability, and growth. Every challenge we've faced brings depth to this project, and every success builds on the positivity of this journey.

Here's to the road ahead, paved with lessons learned and the promise of what's yet to come. Thank you for being part of this process. I can't wait to continue one board at a time and sharing the journey with all of you.

---

#### POST 6

```json
{
  "title": "Building Strong, One Step at a Time: Celebrating the Foundation of Our DIY Sauna",
  "slug": "building-strong-one-step-at-a-time",
  "publishedDate": "2025-05-29",
  "category": "recovery",
  "featured": true,
  "excerpt": "The foundation is down. What once was a set of empty holes is now filled with concrete, creating a stable base for something meaningful and enduring.",
  "tags": ["foundation", "construction", "mindfulness", "patience", "beginners-mind"],
  "seo": {
    "title": "Building Strong, One Step at a Time — The Sauna Build",
    "description": "Celebrating the foundation milestone of our DIY sauna. Lessons in patience, mindfulness, and the power of slowing down — in building and in recovery."
  }
}
```

**Content (rich text):**

The foundation is down. What once was a set of empty holes is now filled with concrete, creating a stable base for something meaningful and enduring. This milestone marks the first physical manifestation of my vision for this project, and I couldn't be more excited to celebrate this progress.

But as much as this moment inspires a sense of accomplishment, it's also a reminder of something more: building something lasting takes time, care, and patience. And sometimes, it means going back, rethinking, and recalibrating to get it just right.

## The Practice of Taking It Slow

When I started this project, I was brimming with excitement, eager to dive in and make rapid progress. I wanted results immediately. But I was quickly reminded a valuable lesson: rushing often leads to mistakes. Small errors, overlooked details, and hasty decisions can compromise the entire effort.

Take the foundation holes, for example. On a whim, I rented an auger the same day a friend suggested we get started. While we managed to make some progress, the holes were misaligned, and the drill bit was exactly the size of the foundation tubes, leaving no margin for error. The consequence? A grueling week of backbreaking labor as I manually adjusted each hole to fit.

Had we taken the time to plan carefully, to think through the details and anticipate potential challenges, we could have done it right the first time. This experience taught me an early, humbling truth: whether you're building something physical or navigating personal growth, you can't rush the process. Patience and preparation are essential for lasting success.

Progress isn't just about moving forward—it's about moving forward the right way. Redoing steps isn't failure; it's diligence. It's attention to detail. It's understanding that meaningful work demands care and intention, even if the path isn't linear.

I spent every evening that week meticulously revising the work we had rushed to complete in just a few hours. When it came time to pour the concrete, I chose to forego renting a mixer and instead mixed each pier by hand. This deliberate, methodical approach allowed for steady progress, and over the course of another week, I was able to pour the piers with precision and care.

As I smoothed the concrete and watched it set, I was reminded of a core principle from Zen teachings and recovery: "Beginner's Mind." This philosophy encourages us to approach each task with openness, curiosity, and a willingness to learn, as if experiencing it for the very first time. It challenges us to release preconceived notions and embrace the process with fresh, unclouded eyes.

Every stumble or setback during the project became a chance to reflect, to pause, and to grow. Moments of frustration turned into lessons in patience and resilience. It was humbling yet grounding, a vivid reminder that even the most mundane tasks carry opportunities for discovery and growth.

## The Importance of Mindfulness and Patience

Building this sauna hasn't just been about creating a physical space; it's been an exercise in mindfulness. Each action has required me to be present—to focus on the task at hand and not worry about everything that still lies ahead. There's something therapeutic about working with your hands, about dedicating time and energy to something that feels both purposeful and personal.

When I first entered rehab, my mind was consumed with thoughts of everything I had left behind—my family, my responsibilities, my entire life outside those walls. I was fixated on how quickly I could get through the process and return to what I thought was normal. But as the weeks passed, I began to understand that true recovery required me to shift my focus inward. I had to learn to be present, to silence the constant worry about the future, and to start working on myself from within. It wasn't easy, but through mindfulness practices and moments of stillness, I discovered the value of patience. Each day became a chance to grow, not by racing ahead, but by fully embracing each moment and steadily navigating the challenges, step by step.

One thing I've come to realize, both from that moment and from building this sauna, is that slowing down doesn't mean standing still. It means being intentional, showing up fully, and allowing time to do its part. This approach has not only helped me in constructing this sauna but also in cultivating patience and acceptance in my broader recovery. I've learned to honor the stumbles, to give myself grace when I need to go back and redo steps, and to trust that the path forward is strengthened by these moments, not delayed by them.

## A Gentle Challenge for Dreamers and Builders

To anyone embarking on a big project—or walking their own path of healing—here's a gentle reminder: it's okay to move slowly. It's okay to pause, to adjust, or even to start over when needed. True progress isn't about perfection; it's about intention. Like a stone dropped into still water, even the smallest step creates ripples that carry forward.

As I continue my sauna project and navigate my recovery, I'll keep sharing updates, lessons, and reflections. But I'd love to hear from you, too. Are you working on something that feels deeply meaningful? Have you discovered strength or wisdom in the process of slowing down? Share your stories in the comments—each one is a ripple, spreading guidance and encouragement to others.

Let's remind each other that beauty is not in the rush, but in the care and presence we bring to what matters most. Here's to building lasting foundations—in saunas, in dreams, and in life—and trusting that every ripple we create has the power to inspire far beyond what we can see.

## Stepping Beyond My Comfort Zone

I've always found it hard to reach out and build new connections. Opening up or inviting strangers and acquaintances takes courage and vulnerability. But this project holds the potential for change. By creating something to share, I hope it becomes a bridge, inviting others into my world and fostering a sense of community. My goal is to use this space not just for myself, but to spark conversations and build relationships I might not have pursued otherwise. This project is more than personal—it's a chance to step outside my comfort zone and contribute to something larger.

As I reflect on this, I'm reminded that every action creates ripples, touching people and places we may not expect. The care I've poured into this isn't just about the sauna; it's about the intention behind it. When we create with purpose, we build more than a structure—we build connection, inspiration, and growth.

Maybe those ripples will inspire someone to start their own project, remind them it's okay to start over, or help them find beauty in the process. Or maybe they'll simply bring a smile, calm, or motivation to take the next step forward.

These ripples remind us how interconnected we are—as creators, learners, and dreamers. Whether you're building a sauna, recovering, or striving for a grounded life, your actions have power—not just for you but for those around you. The intention you bring can inspire positive change in ways you may never see but can trust to exist.

---

### 11.7 Portfolio About Section Copy

> Over a decade of integrating technologies that weren't designed to work together — AV systems, enterprise platforms, operational workflows. I founded **Jydo** to build the interoperability layer an entire industry assumed existed. At **Blacktee**, I turned internal integration tools into a product. At **Avidex**, I made complex enterprise systems disappear behind simple experiences.
>
> Now I'm focused on what I believe is the most important integration challenge of our time: weaving AI into daily life and work so it makes people more capable — not more dependent.

---

### 11.8 Co-Collaborator Reference

**Leah Kochaver** — Interior designer and co-designer of the sauna. Owner of **Middle West Studio**. Referenced in blog post "Don't do it alone." Credit her where sauna design decisions are discussed.

---

*End of PRD. This document contains everything needed to build the complete platform. All content is included — no external dependencies for initial seed data.*
