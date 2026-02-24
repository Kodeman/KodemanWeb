import type { Payload } from 'payload'
import { richText, paragraph, text, bold } from './lexical'

export async function seedGlobals(payload: Payload) {
  // --- Portfolio Settings ---
  await payload.updateGlobal({
    slug: 'portfolio-settings',
    data: {
      tagline: 'Artificial Integration',
      heroHeading: 'I bring complex systems together and make them simple.',
      heroSubtext:
        'Helping people and organizations integrate AI into real life — with intention, patience, and a focus on what actually lasts.',
      aboutText: richText(
        paragraph(
          text(
            'I have spent over a decade working at the intersection of technology and people — first as a systems integrator, then as a leader helping organizations adopt new tools without losing sight of what matters. At ',
          ),
          bold('Jydo'),
          text(', '),
          bold('Blacktee'),
          text(', and '),
          bold('Avidex'),
          text(
            ', I built teams and systems that bridged the gap between complex technology and the humans who use it.',
          ),
        ),
        paragraph(
          text(
            'Now I focus on AI integration — helping individuals and organizations bring artificial intelligence into their workflows with clarity, intention, and a deep respect for the people involved. I believe the best technology disappears into the background, making life simpler rather than more complex.',
          ),
        ),
      ),
      quoteText:
        'The best integration is invisible. When it works, people don\'t notice the technology. They just notice that things work.',
      philosophyPillars: [
        {
          number: '01',
          title: 'Vision Before Tools',
          text: 'Technology should serve a clear purpose. Before choosing a tool or platform, I help define what success looks like — for the people using it, not just the organization deploying it. Strategy first, stack second.',
        },
        {
          number: '02',
          title: 'Enable Don\'t Take Over',
          text: 'The best systems make people more capable, not more dependent. I design integrations that empower users to do their best work — with AI handling the repetitive and complex, so humans can focus on judgment, creativity, and connection.',
        },
        {
          number: '03',
          title: 'Build It to Last',
          text: 'I don\'t build for demos. I build for the long haul. That means clean architecture, clear documentation, and systems that can evolve as needs change. Sustainability over spectacle.',
        },
      ],
      socialLinks: [
        { label: 'LinkedIn', handle: 'kodykochaver', url: 'https://linkedin.com/in/kodykochaver' },
        { label: 'GitHub', handle: 'kodykochaver', url: 'https://github.com/kodykochaver' },
        { label: 'Blog', handle: 'thesaunabuild.com', url: 'https://thesaunabuild.com' },
        { label: 'Email', handle: 'kody@kochaver.com', url: 'mailto:kody@kochaver.com' },
      ],
    },
  })

  console.log('  Portfolio settings updated.')

  // --- Sauna Build Settings ---
  await payload.updateGlobal({
    slug: 'sauna-build-settings',
    data: {
      tagline: 'One Board at a Time',
      heroHeading: 'The Sauna Build',
      buildingSectionText: richText(
        paragraph(
          text(
            'We are building a backyard sauna from the ground up — documenting every step, every mistake, and every lesson along the way. This isn\'t a professional build with a big budget. It\'s a family project done with intention, patience, and a willingness to learn.',
          ),
        ),
        paragraph(
          text(
            'From foundation to framing, insulation to interior, we share the real process so you can learn alongside us. Whether you\'re planning your own build or just curious about what it takes, you\'ll find honest, practical content here.',
          ),
        ),
      ),
      communitySectionText: richText(
        paragraph(
          text(
            'The Sauna Build is more than a construction project — it\'s a growing community of people who believe in building with your hands, living with intention, and supporting each other through the process.',
          ),
        ),
        paragraph(
          text(
            'Whether you\'re in recovery, exploring heat and cold therapy, or just looking for a group of people who care about doing things the right way, you\'re welcome here. Join the conversation on Discord, follow along on Instagram, or just keep reading.',
          ),
        ),
      ),
      inspirationSectionText: richText(
        paragraph(
          text(
            'Building a sauna starts long before you pick up a hammer. It starts with a vision — a clear picture of the space you want to create and the life you want it to support.',
          ),
        ),
        paragraph(
          text(
            'We share resources, worksheets, and guides to help you find your "why" before you worry about the "how." Start with intention. The rest will follow.',
          ),
        ),
      ),
      blogTeaserText: richText(
        paragraph(
          text(
            'The blog is where we share the full story — the personal reflections, the building updates, the lessons learned in recovery and in construction. It\'s honest, sometimes messy, and always real.',
          ),
        ),
      ),
      socialLinks: [
        { platform: 'discord', url: 'https://discord.gg/thesaunabuild' },
        { platform: 'instagram', url: 'https://www.instagram.com/thesaunabuild/' },
        { platform: 'facebook', url: 'https://www.facebook.com/thesaunabuild' },
        { platform: 'tiktok', url: 'https://www.tiktok.com/@thesaunabuild' },
      ],
    },
  })

  console.log('  Sauna build settings updated.')
}
