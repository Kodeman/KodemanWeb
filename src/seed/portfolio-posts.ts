import type { Payload } from 'payload'
import {
  richText,
  paragraph,
  text,
  bold,
  italic,
  heading,
} from './lexical'

// Full article content for post #1
function post1FullContent() {
  return richText(
    paragraph(
      text(
        "I've been building an AI system for my family — and the hardest design decision had nothing to do with the model or the prompt. It was deciding what the system should not do.",
      ),
    ),
    heading('h2', 'The easy part'),
    paragraph(
      text(
        'The technical work was straightforward. Pick a model. Write some prompts. Connect it to our calendar and the school portal. Get it to send a message every morning with what the kids need to know.',
      ),
    ),
    paragraph(
      text(
        "Version one worked in a weekend. My kids got a morning nudge. It told them what was on the schedule, reminded them about homework, and flagged anything unusual. It felt like magic. For about three days.",
      ),
    ),
    heading('h2', 'The problem'),
    paragraph(
      text(
        "By day four, my oldest had stopped checking it. My middle kid had started asking the system for answers to homework. And my youngest was ignoring it entirely because the messages were too long.",
      ),
    ),
    paragraph(
      text(
        "The system worked perfectly. It did exactly what I told it to do. And that was the problem — I'd told it to do too much.",
      ),
    ),
    heading('h2', 'What the system should not do'),
    paragraph(
      text(
        "Version two started with a different question: not \"what can this system do?\" but \"what should this system "),
      italic("not"),
      text(" do?\""),
    ),
    paragraph(
      text("The list was longer than I expected:"),
    ),
    paragraph(
      text("It should not answer homework questions. It should not make decisions for the kids. It should not send more than one message in the morning. It should not follow up. It should not track compliance. It should not feel like surveillance."),
    ),
    paragraph(
      text(
        "Each constraint made the system better. Not more capable — more ",
      ),
      bold("appropriate"),
      text(". There's a difference."),
    ),
    heading('h2', 'The principle'),
    paragraph(
      text(
        "Every AI implementation faces this moment. You can do more. The model is capable of more. The infrastructure supports more. But the question isn't what you ",
      ),
      italic("can"),
      text(" do — it's what you "),
      italic("should"),
      text(" do."),
    ),
    paragraph(
      text(
        "The best integration is the one that knows where to stop. The technology disappears. What stays is the experience — simpler, more human, more honest than what came before.",
      ),
    ),
    paragraph(
      text("Version four sends one nudge per morning. Zero follow-ups. And my kids actually read it."),
    ),
  )
}

const PORTFOLIO_POSTS = [
  {
    title: 'The hardest design decision had nothing to do with the model',
    slug: 'what-the-system-should-not-do',
    publishedDate: '2026-02-18',
    category: 'build' as const,
    excerpt:
      "I've been building an AI system for my family — and the hardest design decision had nothing to do with the model or the prompt. It was deciding what the system should not do.",
    content: post1FullContent(),
  },
  {
    title: 'Most AI implementations fail for the same reason AV integrations did',
    slug: 'ai-fails-like-av',
    publishedDate: '2026-02-11',
    category: 'position' as const,
    excerpt:
      "Nobody asked what the experience should feel like before choosing the tools. I spent a decade watching this pattern in conference rooms. Now I'm watching it happen with AI.",
    content: null,
  },
  {
    title: 'At Jydo, we built an interoperability layer an entire industry assumed existed',
    slug: 'jydo-interoperability',
    publishedDate: '2026-02-03',
    category: 'reflection' as const,
    excerpt:
      "It didn't. That gap taught me something I keep coming back to: the most valuable thing you can build is the thing everyone assumes is already there.",
    content: null,
  },
  {
    title: 'The gap between "AI-powered" and actually useful',
    slug: 'ai-powered-vs-useful',
    publishedDate: '2026-01-27',
    category: 'observation' as const,
    excerpt:
      "I keep seeing the same pattern: a company buys three AI tools, none of them talk to each other, and six months later the team is doing everything manually.",
    content: null,
  },
  {
    title: 'What my kids taught me about AI adoption',
    slug: 'kids-ai-adoption',
    publishedDate: '2026-01-20',
    category: 'observation' as const,
    excerpt:
      "They don't care about the technology. They care about whether it made their morning easier. That's the bar every implementation should clear.",
    content: null,
  },
  {
    title: 'Building Patina: why another AI tool exists',
    slug: 'building-patina',
    publishedDate: '2026-01-14',
    category: 'build' as const,
    excerpt:
      "The honest answer: because the tools I wanted didn't exist. The longer answer involves a decade of building interoperability layers and a conviction that integration matters more than intelligence.",
    content: null,
  },
  {
    title: 'Vision before tools — a principle worth protecting',
    slug: 'vision-before-tools',
    publishedDate: '2026-01-06',
    category: 'position' as const,
    excerpt:
      'The market wants you to pick the model first. The model is the last thing that matters. Start with what the experience should feel like.',
    content: null,
  },
  {
    title: "The Blacktee lesson: your internal tool is someone else's product",
    slug: 'blacktee-lesson',
    publishedDate: '2025-12-30',
    category: 'reflection' as const,
    excerpt:
      'We built tools to simplify our own delivery. It took a client saying "can we just use your system?" to realize what we actually had.',
    content: null,
  },
]

export async function seedPortfolioPosts(payload: Payload) {
  for (const post of PORTFOLIO_POSTS) {
    // Use excerpt as content for posts without full content
    const content =
      post.content ||
      richText(paragraph(text(post.excerpt)))

    await payload.create({
      collection: 'posts',
      data: {
        title: post.title,
        slug: post.slug,
        publishedDate: post.publishedDate,
        category: post.category as any,
        excerpt: post.excerpt,
        content,
        site: 'portfolio' as any,
        status: 'published',
      },
    })
  }
}
