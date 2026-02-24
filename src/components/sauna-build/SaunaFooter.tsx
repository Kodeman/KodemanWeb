import Link from 'next/link'

interface SocialLink {
  platform: string
  url: string
}

interface SaunaFooterProps {
  socialLinks?: SocialLink[]
}

const defaultSocialLinks: SocialLink[] = [
  { platform: 'instagram', url: '#' },
  { platform: 'youtube', url: '#' },
  { platform: 'twitter', url: '#' },
]

export function SaunaFooter({ socialLinks }: SaunaFooterProps) {
  const links = socialLinks && socialLinks.length > 0 ? socialLinks : defaultSocialLinks

  return (
    <footer className="bg-sauna-dark py-12 px-6">
      <div className="max-w-[900px] mx-auto text-center">
        <div className="flex justify-center gap-6 mb-6">
          {links.map((link) => (
            <Link
              key={link.platform}
              href={link.url}
              className="font-mono text-sm text-[#FAF6F0]/70 hover:text-sauna-accent capitalize transition-colors"
              target="_blank"
              rel="noopener noreferrer"
            >
              {link.platform}
            </Link>
          ))}
        </div>
        <p className="font-dm-serif italic text-lg text-[#FAF6F0] mb-2">
          One Board at a Time
        </p>
        <p className="font-mono text-xs text-[#FAF6F0]/40">
          &copy; {new Date().getFullYear()} The Sauna Build. All rights reserved.
        </p>
      </div>
    </footer>
  )
}
