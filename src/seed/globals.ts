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
        'I\'ve spent a decade making complex systems disappear behind simple experiences. Now I\'m applying that same thinking to AI — helping people and organizations integrate it into real life with intention, not just ambition.',
      aboutText: richText(
        paragraph(
          text(
            'I\'ve spent over a decade integrating technologies that weren\'t designed to work together — AV systems, enterprise platforms, operational workflows that look clean on paper but fall apart the moment real people start using them. At ',
          ),
          bold('Jydo'),
          text(
            ', I made managing thousands of conference room devices simple — turning a complex operational challenge into an intuitive experience. At ',
          ),
          bold('Blacktee'),
          text(
            ', I recognized that the internal tools we built to simplify our own delivery could solve the same problem for others. At ',
          ),
          bold('Avidex'),
          text(', I made complex enterprise AV systems simple to use and manage.'),
        ),
        paragraph(
          text(
            'Now I\'m focused on what I think is the most important integration challenge of our time: weaving AI into daily life and work so it makes people more capable — not more dependent.',
          ),
        ),
      ),
      quoteText:
        'The best integration is invisible. When it works, people don\'t notice the technology. They just notice that things work.',
      philosophyPillars: [
        {
          number: '01',
          title: 'Vision Before Tools',
          text: 'Start with what the experience should feel like for the person on the other end. The technology follows. When it works, you don\'t notice the tech at all — you just notice that things work.',
        },
        {
          number: '02',
          title: 'Enable Don\'t Take Over',
          text: 'The best tools don\'t replace the work — they help you do the work better. A good jig doesn\'t cut the board for you. It just makes sure your cut lands true. AI should make the path clearer, not walk it for you.',
        },
        {
          number: '03',
          title: 'Build It to Last',
          text: 'Patience over hype. Process over shortcuts. Something that holds together when life gets hard — not just something that demos well today. Good builds are made the same way good lives are: one intentional step at a time.',
        },
      ],
      socialLinks: [
        { label: 'LinkedIn', handle: 'kkochaver', url: 'https://www.linkedin.com/in/kkochaver/' },
        { label: 'GitHub', handle: 'Kodeman', url: 'https://github.com/Kodeman' },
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
      heroTagline: 'ONE BOARD AT A TIME',
      buildingSection: {
        heading: 'One Board at a Time',
        content: richText(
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
      },
      communitySection: {
        heading: 'Building Community',
        content: richText(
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
      },
      inspirationSection: {
        heading: 'Inspiration',
        content: richText(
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
      },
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
