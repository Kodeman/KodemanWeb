import type { Metadata } from 'next'
import type { Post, Media } from '@/payload-types'

// ---------------------------------------------------------------------------
// Constants
// ---------------------------------------------------------------------------

const PORTFOLIO_URL = 'https://kochaver.com'
const SAUNA_URL = 'https://thesaunabuild.com'

const PORTFOLIO_TITLE = 'Kody Kochaver \u2014 Artificial Integration'
const PORTFOLIO_DESCRIPTION =
  'I bring complex systems together and make them simple. Helping people and organizations integrate AI into real life with intention.'

const SAUNA_TITLE = 'The Sauna Build \u2014 One Board at a Time'
const SAUNA_DESCRIPTION =
  'A DIY sauna building journey documenting recovery, community, and the power of creating something with purpose.'

// ---------------------------------------------------------------------------
// Metadata generators
// ---------------------------------------------------------------------------

export function generatePortfolioMetadata(overrides: Metadata = {}): Metadata {
  const title = overrides.title ?? {
    default: PORTFOLIO_TITLE,
    template: '%s \u2014 Kody Kochaver',
  }
  const description =
    (overrides.description as string | undefined) ?? PORTFOLIO_DESCRIPTION

  return {
    title,
    description,
    metadataBase: new URL(PORTFOLIO_URL),
    alternates: { canonical: overrides.alternates?.canonical ?? '/' },
    openGraph: {
      title: PORTFOLIO_TITLE,
      description,
      url: PORTFOLIO_URL,
      siteName: 'Kody Kochaver',
      type: 'website',
      ...overrides.openGraph,
    },
    twitter: {
      card: 'summary_large_image',
      title: PORTFOLIO_TITLE,
      description,
      ...overrides.twitter,
    },
    ...overrides,
    // Re-apply structured fields so spread doesn't clobber them
    ...(overrides.title ? { title } : {}),
  }
}

export function generateSaunaMetadata(overrides: Metadata = {}): Metadata {
  const title = overrides.title ?? {
    default: SAUNA_TITLE,
    template: '%s \u2014 The Sauna Build',
  }
  const description =
    (overrides.description as string | undefined) ?? SAUNA_DESCRIPTION

  return {
    title,
    description,
    metadataBase: new URL(SAUNA_URL),
    alternates: { canonical: overrides.alternates?.canonical ?? '/' },
    openGraph: {
      title: SAUNA_TITLE,
      description,
      url: SAUNA_URL,
      siteName: 'The Sauna Build',
      type: 'website',
      ...overrides.openGraph,
    },
    twitter: {
      card: 'summary_large_image',
      title: SAUNA_TITLE,
      description,
      ...overrides.twitter,
    },
    ...overrides,
    ...(overrides.title ? { title } : {}),
  }
}

export function generatePostMetadata(post: Post): Metadata {
  const description = post.excerpt ? post.excerpt.slice(0, 160) : SAUNA_DESCRIPTION
  const image = resolveImageUrl(post.featuredImage)

  return {
    title: `${post.title} \u2014 The Sauna Build`,
    description,
    metadataBase: new URL(SAUNA_URL),
    alternates: { canonical: `/posts/${post.slug}` },
    openGraph: {
      title: `${post.title} \u2014 The Sauna Build`,
      description,
      url: `${SAUNA_URL}/posts/${post.slug}`,
      siteName: 'The Sauna Build',
      type: 'article',
      ...(image ? { images: [image] } : {}),
    },
    twitter: {
      card: 'summary_large_image',
      title: `${post.title} \u2014 The Sauna Build`,
      description,
      ...(image ? { images: [image] } : {}),
    },
  }
}

// ---------------------------------------------------------------------------
// JSON-LD helpers
// ---------------------------------------------------------------------------

export function personJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: 'Kody Kochaver',
    url: PORTFOLIO_URL,
    jobTitle: 'Artificial Integration',
    description: PORTFOLIO_DESCRIPTION,
    sameAs: [
      'https://github.com/kodykochaver',
      'https://linkedin.com/in/kodykochaver',
    ],
  }
}

export function blogJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Blog',
    name: 'The Sauna Build',
    url: SAUNA_URL,
    description: SAUNA_DESCRIPTION,
    author: {
      '@type': 'Person',
      name: 'Kody Kochaver',
      url: PORTFOLIO_URL,
    },
  }
}

export function blogPostingJsonLd(post: Post) {
  const image = resolveImageUrl(post.featuredImage)

  return {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    description: post.excerpt ? post.excerpt.slice(0, 160) : undefined,
    url: `${SAUNA_URL}/posts/${post.slug}`,
    ...(image ? { image } : {}),
    ...(post.publishedDate ? { datePublished: post.publishedDate } : {}),
    dateModified: post.updatedAt,
    author: {
      '@type': 'Person',
      name: 'Kody Kochaver',
      url: PORTFOLIO_URL,
    },
    publisher: {
      '@type': 'Organization',
      name: 'The Sauna Build',
      url: SAUNA_URL,
    },
  }
}

// ---------------------------------------------------------------------------
// Internal helpers
// ---------------------------------------------------------------------------

function resolveImageUrl(
  field: Post['featuredImage'],
): string | undefined {
  if (!field) return undefined
  if (typeof field === 'number') return undefined
  return (field as Media).url ?? undefined
}
