import type { Metadata } from 'next'
import { generatePortfolioMetadata, personJsonLd } from '@/lib/metadata'
import { Container } from '@/components/layout/Container'
import { Heading } from '@/components/ui/Heading'
import { SectionLabel } from '@/components/ui/SectionLabel'
import { PullQuote } from '@/components/ui/PullQuote'
import { RevealOnScroll } from '@/components/ui/RevealOnScroll'
import { CareerThread } from '@/components/blocks/CareerThread'
import styles from './page.module.css'

export const metadata: Metadata = generatePortfolioMetadata({
  title: 'About',
})

const careerItems = [
  {
    year: '2025',
    title: 'Artificial Integration',
    description: 'Applying fifteen years of systems integration to AI. Building tools, writing about the process, and helping organizations integrate AI with intention.',
  },
  {
    year: '2020',
    title: 'Jydo',
    description: 'Built an interoperability layer that an entire AV industry assumed already existed. It didn\'t. SaaS platform managing thousands of devices across multiple vendors.',
  },
  {
    year: '2017',
    title: 'Blacktee',
    description: 'Founded an AV integration services company. Built internal tools to simplify delivery — those tools became the product that led to Jydo.',
  },
  {
    year: '2012',
    title: 'Avidex',
    description: 'Enterprise AV integration. Learned what real complexity looks like — dozens of vendors, thousands of endpoints, real people who just want the meeting to work.',
  },
]

export default function AboutPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd()) }}
      />

      <Container as="section" className={styles.hero}>
        <SectionLabel text="About" />
        <Heading size="lg" className={styles.heading}>
          I bring complex systems together <em>and make them simple.</em>
        </Heading>
      </Container>

      <RevealOnScroll>
        <Container>
          <div className={styles.twoCol}>
            <div className={styles.body}>
              <p>
                I&rsquo;ve spent my career in the space between systems — the messy, human, often-invisible layer where technology either serves people or frustrates them.
              </p>
              <p>
                It started in AV integration. At Avidex, I learned what enterprise complexity actually looks like — dozens of vendors, thousands of endpoints, and real people in conference rooms who just want the meeting to work. I became the person who saw the whole system and figured out how to make the pieces talk to each other.
              </p>
              <p>
                That led to Blacktee, where I built tools to simplify our own delivery and realized those tools could solve the same problem for others. Then to Jydo, where we built an interoperability layer that an entire industry assumed already existed. It didn&rsquo;t.
              </p>
              <p>
                Now I&rsquo;m applying the same discipline to AI. Not because AI is the future — that framing is lazy. Because AI creates the same integration challenge I&rsquo;ve been solving for fifteen years: powerful technology that only becomes useful when someone does the careful, patient work of connecting it to real human workflows.
              </p>

              <PullQuote text="Technology isn't the answer — but it's not irrelevant either. The hard part is the space between the tool and the person using it. That's where the design work happens. That's where most implementations fall apart." />

              <p>
                I call this work <strong>Artificial Integration</strong> — the thoughtful integration of AI into daily life and work. Not tool adoption. Not hype. The real, hands-dirty work of making powerful technology feel invisible.
              </p>
              <p>
                Outside of work, I&rsquo;m building a sauna by hand. I write about that process — and the recovery journey it&rsquo;s part of — at thesaunabuild.com. The parallels between building something physical and building something digital are closer than you&rsquo;d think. Both reward patience. Both punish shortcuts. Both are ultimately about serving the person on the other side.
              </p>
              <p>
                <em>One board at a time.</em>
              </p>
            </div>

            <aside className={styles.sidebar}>
              <div className={styles.sidebarCard}>
                <div className={styles.sidebarTitle}>Details</div>
                <div className={styles.detailRow}>
                  <span className={styles.detailKey}>Location</span>
                  <span className={styles.detailValue}>United States</span>
                </div>
                <div className={styles.detailRow}>
                  <span className={styles.detailKey}>Focus</span>
                  <span className={styles.detailValue}>AI Integration</span>
                </div>
                <div className={styles.detailRow}>
                  <span className={styles.detailKey}>Background</span>
                  <span className={styles.detailValue}>AV / Systems</span>
                </div>
                <div className={styles.detailRow}>
                  <span className={styles.detailKey}>Building</span>
                  <span className={styles.detailValue}>Patina, Family Agent</span>
                </div>
              </div>

              <div className={styles.sidebarCard}>
                <div className={styles.sidebarTitle}>Elsewhere</div>
                <a
                  href="https://linkedin.com/in/kodykochaver"
                  className={styles.sidebarLink}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  LinkedIn
                </a>
                <a
                  href="https://github.com/kodykochaver"
                  className={styles.sidebarLink}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  GitHub
                </a>
                <a
                  href="https://thesaunabuild.com"
                  className={styles.sidebarLink}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  The Sauna Build
                </a>
              </div>

              <div className={styles.sidebarCard}>
                <div className={styles.sidebarTitle}>Get in Touch</div>
                <p className={styles.contactText}>
                  I&rsquo;m always interested in conversations about AI integration, systems thinking, and the space between technology and people.
                </p>
                <a href="mailto:hello@kochaver.com" className={styles.emailLink}>
                  hello@kochaver.com
                </a>
              </div>
            </aside>
          </div>
        </Container>
      </RevealOnScroll>

      <RevealOnScroll>
        <Container as="section" className={styles.career}>
          <SectionLabel text="The Thread" />
          <Heading size="md" className={styles.careerHeading}>
            Same work, <em>different systems.</em>
          </Heading>
          <CareerThread items={careerItems} />
        </Container>
      </RevealOnScroll>
    </>
  )
}
