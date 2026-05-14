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

function resolveOgTitle(
  overrideTitle: Metadata['title'],
  baseTitle: string,
  template: string,
): string {
  if (typeof overrideTitle === 'string') {
    return template.replace('%s', overrideTitle)
  }
  return baseTitle
}

function resolveOgUrl(
  baseUrl: string,
  canonical: string | undefined,
): string {
  if (!canonical || canonical === '/') return baseUrl
  if (canonical.startsWith('http')) return canonical
  return `${baseUrl}${canonical.startsWith('/') ? canonical : `/${canonical}`}`
}

export function generatePortfolioMetadata(overrides: Metadata = {}): Metadata {
  const title = overrides.title ?? {
    default: PORTFOLIO_TITLE,
    template: '%s \u2014 Kody Kochaver',
  }
  const description =
    (overrides.description as string | undefined) ?? PORTFOLIO_DESCRIPTION
  const canonical = overrides.alternates?.canonical as string | undefined
  const ogTitle = resolveOgTitle(
    overrides.title,
    PORTFOLIO_TITLE,
    '%s \u2014 Kody Kochaver',
  )
  const ogUrl = resolveOgUrl(PORTFOLIO_URL, canonical)

  return {
    title,
    description,
    metadataBase: new URL(PORTFOLIO_URL),
    alternates: { canonical: canonical ?? '/' },
    openGraph: {
      title: ogTitle,
      description,
      url: ogUrl,
      siteName: 'Kody Kochaver',
      type: 'website',
      ...overrides.openGraph,
    },
    twitter: {
      card: 'summary_large_image',
      title: ogTitle,
      description,
      ...overrides.twitter,
    },
  }
}

export function generateSaunaMetadata(overrides: Metadata = {}): Metadata {
  const title = overrides.title ?? {
    default: SAUNA_TITLE,
    template: '%s \u2014 The Sauna Build',
  }
  const description =
    (overrides.description as string | undefined) ?? SAUNA_DESCRIPTION
  const canonical = overrides.alternates?.canonical as string | undefined
  const ogTitle = resolveOgTitle(
    overrides.title,
    SAUNA_TITLE,
    '%s \u2014 The Sauna Build',
  )
  const ogUrl = resolveOgUrl(SAUNA_URL, canonical)

  return {
    title,
    description,
    metadataBase: new URL(SAUNA_URL),
    alternates: { canonical: canonical ?? '/' },
    openGraph: {
      title: ogTitle,
      description,
      url: ogUrl,
      siteName: 'The Sauna Build',
      type: 'website',
      ...overrides.openGraph,
    },
    twitter: {
      card: 'summary_large_image',
      title: ogTitle,
      description,
      ...overrides.twitter,
    },
  }
}

export function generatePostMetadata(post: Post): Metadata {
  const description = post.excerpt ? post.excerpt.slice(0, 160) : SAUNA_DESCRIPTION
  const image = resolveImageUrl(post.featuredImage)
  // Bare post title \u2014 the layout's template ("%s \u2014 The Sauna Build") adds the suffix.
  const ogTitle = `${post.title} \u2014 The Sauna Build`

  return {
    title: post.title,
    description,
    metadataBase: new URL(SAUNA_URL),
    alternates: { canonical: `/posts/${post.slug}` },
    openGraph: {
      title: ogTitle,
      description,
      url: `${SAUNA_URL}/posts/${post.slug}`,
      siteName: 'The Sauna Build',
      type: 'article',
      ...(image ? { images: [image] } : {}),
    },
    twitter: {
      card: 'summary_large_image',
      title: ogTitle,
      description,
      ...(image ? { images: [image] } : {}),
    },
  }
}

export function generatePortfolioPostMetadata(post: Post): Metadata {
  const description = post.excerpt ? post.excerpt.slice(0, 160) : PORTFOLIO_DESCRIPTION
  const image = resolveImageUrl(post.featuredImage)
  const ogTitle = `${post.title} \u2014 Kody Kochaver`

  return {
    title: post.title,
    description,
    metadataBase: new URL(PORTFOLIO_URL),
    alternates: { canonical: `/writing/${post.slug}` },
    openGraph: {
      title: ogTitle,
      description,
      url: `${PORTFOLIO_URL}/writing/${post.slug}`,
      siteName: 'Kody Kochaver',
      type: 'article',
      ...(image ? { images: [image] } : {}),
    },
    twitter: {
      card: 'summary_large_image',
      title: ogTitle,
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
      'https://github.com/Kodeman',
      'https://www.linkedin.com/in/kkochaver/',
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

export function portfolioPostingJsonLd(post: Post) {
  const image = resolveImageUrl(post.featuredImage)

  return {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    description: post.excerpt ? post.excerpt.slice(0, 160) : undefined,
    url: `${PORTFOLIO_URL}/writing/${post.slug}`,
    ...(image ? { image } : {}),
    ...(post.publishedDate ? { datePublished: post.publishedDate } : {}),
    dateModified: post.updatedAt,
    author: {
      '@type': 'Person',
      name: 'Kody Kochaver',
      url: PORTFOLIO_URL,
    },
    publisher: {
      '@type': 'Person',
      name: 'Kody Kochaver',
      url: PORTFOLIO_URL,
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
