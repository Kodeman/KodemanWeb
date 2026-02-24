import type { Payload } from 'payload'
import {
  richText,
  paragraph,
  text,
  bold,
  italic,
  heading,
  bulletList,
  numberedList,
  listItem,
} from './lexical'

function post1Content() {
  return richText(
    paragraph(
      text(
        'Six months sober. If you\'d told me a year ago that I would be sitting here, reflecting on this milestone, I probably wouldn\'t have believed you. I had hit rock bottom and almost lost everything I love.',
      ),
    ),
    paragraph(
      text(
        'This past year was a catalyst for change. Losing my father was devastating, but it shook something loose inside me. It made me realize that I couldn\'t keep numbing myself with alcohol. The grief, the pain, the fear — I had to face it head-on. And when I finally did, everything started to shift.',
      ),
    ),
    paragraph(
      text(
        'I want to be honest about this: the first weeks were brutal. The cravings, the anxiety, the sleepless nights. But I kept showing up. I showed up for my wife, my kids, my work. And slowly, the fog started to lift.',
      ),
    ),

    heading('h2', 'Recognizing Patterns and Breaking the Cycle'),

    paragraph(
      text(
        'One of the hardest parts of recovery has been recognizing the patterns that led me here. The stress from work would build, and instead of dealing with it, I\'d pour a drink. A bad day became two drinks. Two became four. Before I knew it, I wasn\'t drinking to relax — I was drinking to survive.',
      ),
    ),
    paragraph(
      text(
        'Breaking that cycle meant finding new outlets. I started building things with my hands. I started paying attention to what my body actually needed — movement, rest, time outside. And I started this project.',
      ),
    ),

    heading('h2', 'Starting The Sauna Build'),

    paragraph(
      text(
        'The idea for The Sauna Build came from a simple place: I needed something constructive to pour my energy into. I had been reading about the benefits of heat therapy and cold exposure for recovery — not just physical recovery, but mental and emotional recovery too.',
      ),
    ),
    paragraph(
      text(
        'I decided to document the entire process, not just the construction, but the personal journey alongside it. Here is what I hope to accomplish:',
      ),
    ),
    numberedList(
      listItem(
        bold('Creating and Sharing Resources: '),
        text(
          'Building a library of practical guides, material lists, and design considerations for anyone thinking about building their own sauna.',
        ),
      ),
      listItem(
        bold('Documenting as I Learn: '),
        text(
          'I am not an expert. I am a beginner figuring this out in real time, and I think there is value in showing the messy middle — the mistakes, the pivots, the small wins.',
        ),
      ),
      listItem(
        bold('Building a Community: '),
        text(
          'Connecting with others who are drawn to intentional building, recovery, and the discipline of doing hard things. Whether you are building a sauna, renovating a space, or just trying to build a better life.',
        ),
      ),
      listItem(
        bold('Have Fun: '),
        text(
          'At the end of the day, this should be enjoyable. Building something with your hands, sharing the process, learning from others — that is the whole point.',
        ),
      ),
    ),

    heading('h2', 'Looking Ahead'),

    paragraph(
      text(
        'I don\'t know exactly where this project will go. I have plans and blueprints and timelines, but I\'ve learned that life rarely follows the plan. What I do know is that this work — the building, the writing, the connecting — it\'s keeping me grounded. It\'s giving me something to wake up for that isn\'t just obligation.',
      ),
    ),

    heading('h2', 'How You Can Get Involved'),

    paragraph(
      text(
        'If any of this resonates with you, I\'d love to hear from you. Whether you\'re in recovery, thinking about building a sauna, or just looking for a community of people trying to do things with intention — you\'re welcome here. Follow along on Instagram, join the conversation, or just send a message. We\'re all building something.',
      ),
    ),
  )
}

function post2Content() {
  return richText(
    paragraph(
      text(
        'Recovery isn\'t just about quitting something — it\'s about building something better in its place. For me, that has meant leaning into the people around me, especially my wife, Leah.',
      ),
    ),
    paragraph(
      text(
        'When I was at my lowest, Leah didn\'t give up on me. She held the family together when I couldn\'t. And now, as I build this sauna and this community, she\'s right here beside me — not just supporting the project, but shaping it.',
      ),
    ),

    heading('h2', 'Why Community is Essential in Recovery'),

    paragraph(
      text(
        'One of the most dangerous things about addiction is isolation. You convince yourself that you\'re alone, that nobody understands, that asking for help is weakness. Recovery flips that script. It teaches you that connection is strength.',
      ),
    ),
    paragraph(
      text('Here is why community matters so much in the recovery process:'),
    ),
    bulletList(
      listItem(
        bold('Accountability: '),
        text(
          'When you have people who know your story and check in on you, it\'s harder to slip back into old patterns. Not because of shame, but because of care.',
        ),
      ),
      listItem(
        bold('Understanding: '),
        text(
          'There is something powerful about being in a room — or a group chat, or a forum — with people who get it. You don\'t have to explain yourself. You can just be honest.',
        ),
      ),
      listItem(
        bold('Encouragement: '),
        text(
          'Recovery is not linear. There are setbacks, hard days, moments of doubt. Having people who remind you of how far you\'ve come makes all the difference.',
        ),
      ),
    ),

    heading('h2', 'A Shared Vision: Constructing Together'),

    paragraph(
      text(
        'Leah is a designer. She runs '),
      bold('Middle West Studio'),
      text(
        ', and her eye for detail and intention has shaped every aspect of this sauna build. What started as my project quickly became our project.',
      ),
    ),
    paragraph(
      text(
        'Together, we\'ve been thinking through the design not just as a structure, but as a space that serves a purpose. Some of the design considerations we\'ve been working through:',
      ),
    ),
    bulletList(
      listItem(
        text(
          'How the space flows from inside to outside — the transition between heat and cold',
        ),
      ),
      listItem(
        text(
          'Materials that age well and develop character over time',
        ),
      ),
      listItem(
        text(
          'Accessibility for different ages and abilities in our family',
        ),
      ),
      listItem(
        text(
          'Creating zones for solitude and zones for gathering',
        ),
      ),
      listItem(
        text(
          'Keeping the design honest to our values — simple, functional, beautiful',
        ),
      ),
    ),

    heading('h2', 'Building a Supportive Circle'),

    paragraph(
      text(
        'If you\'re in recovery or supporting someone who is, here are some things that have helped me build a circle of support:',
      ),
    ),
    paragraph(
      bold('Seek Areas of Shared Purpose. '),
      text(
        'Recovery is easier when you\'re building toward something alongside other people. It doesn\'t have to be a sauna — it can be a garden, a business, a creative project. Find something that gives you a reason to show up.',
      ),
    ),
    paragraph(
      bold('Be Open and Honest. '),
      text(
        'This one is hard. But vulnerability is the foundation of real connection. You don\'t have to share everything with everyone, but find your people and let them in.',
      ),
    ),
    paragraph(
      bold('Reach Back to Old Friends. '),
      text(
        'Some of the most meaningful reconnections I\'ve had in recovery have been with people I\'d pushed away. A simple message — "Hey, I\'m sorry. I\'m working on things." — can reopen doors you thought were closed.',
      ),
    ),
    paragraph(
      bold('Helping Others. '),
      text(
        'There\'s a reason service is a core part of recovery programs. When you help someone else, you reinforce your own commitment. It gets you out of your own head.',
      ),
    ),

    heading('h2', 'What\'s Next?'),

    paragraph(
      text(
        'Leah and I are continuing to refine the design and plan the build. We\'re also looking at ways to bring more people into the conversation — through workshops, shared resources, and eventually, community build days. If you want to be part of it, follow along. Don\'t do it alone.',
      ),
    ),
  )
}

function post3Content() {
  return richText(
    paragraph(
      text(
        'In times of uncertainty, I\'ve found it helpful to pause, sit with my thoughts, and revisit my core intentions. It doesn\'t solve everything, but it gives me a place to stand.',
      ),
    ),
    paragraph(
      text(
        'The past few weeks have been challenging. Work has been unpredictable. There have been layoffs in my industry, and the constant churn of change can make you feel like the ground is shifting under your feet. In those moments, my instinct used to be to reach for something to numb the discomfort. Now, I reach for intention.',
      ),
    ),
    paragraph(
      text(
        'Recovery has taught me that I can\'t control what happens around me, but I can control how I respond. And the way I respond starts with being clear about what matters most.',
      ),
    ),

    heading('h2', 'Setting the Intention'),

    paragraph(
      text(
        'When I started The Sauna Build, I didn\'t just jump into buying lumber. I sat down and wrote out my intentions. Why was I doing this? Who was it for? What did I want to feel when it was done?',
      ),
    ),
    paragraph(
      text(
        'That exercise — distilling a big, complex project into a few core words — has become one of the most valuable tools in my recovery. It works for building a sauna, and it works for building a life.',
      ),
    ),
    paragraph(
      text(
        'I\'ve created two worksheets that walk through this process:',
      ),
    ),
    numberedList(
      listItem(
        bold('The Four Keywords Worksheet: '),
        text(
          'A guided exercise to help you identify the four words that capture the essence of your project or your season of life. It forces you to get specific about what you value.',
        ),
      ),
      listItem(
        bold('The Intention Mapping Worksheet: '),
        text(
          'Once you have your keywords, this worksheet helps you map them to concrete actions and decisions. It bridges the gap between abstract values and daily choices.',
        ),
      ),
    ),

    heading('h2', 'Leaving Room for Adaptation'),

    paragraph(
      text(
        'One thing I\'ve learned — both in recovery and in building — is that rigidity breaks. Plans change. Materials aren\'t available. The weather doesn\'t cooperate. Your body doesn\'t cooperate.',
      ),
    ),
    paragraph(
      text(
        'Setting intentions isn\'t about locking yourself into a rigid plan. It\'s about having a compass. When things go sideways, you can look at your core intentions and ask: does this decision move me closer to or further from what matters?',
      ),
    ),
    paragraph(
      text(
        'That flexibility has saved me more than once. When a zoning issue delayed the build, I didn\'t spiral. I went back to my intentions — community, patience, craftsmanship — and found other ways to move forward.',
      ),
    ),

    heading('h2', 'A Shared Journey'),

    paragraph(
      text(
        'I share all of this because I know I\'m not the only one navigating uncertainty. Whether you\'re in recovery, facing a career transition, or just trying to figure out what comes next — intention is the anchor. Start with why. Write it down. Come back to it when the noise gets loud. And remember: you don\'t have to have it all figured out. You just have to know what you\'re building toward.',
      ),
    ),
  )
}

function post4Content() {
  return richText(
    paragraph(
      text(
        'Building a sauna is more than a project; it\'s a doorway to a specific kind of life. Before you pick up a single tool, the most important step is getting clear on what this space means to you. This guide walks you through a process of finding your four keywords — the words that will anchor every decision you make along the way.',
      ),
    ),

    heading('h2', '1. Dive Into Your \'Why\''),

    paragraph(
      text(
        'Start at the beginning. Why do you want to build a sauna? There are no wrong answers here, but try to go deeper than the surface. Ask yourself:',
      ),
    ),
    bulletList(
      listItem(text('What first drew me to the idea of having a sauna?')),
      listItem(text('Is this about physical health, mental health, social connection, or something else entirely?')),
      listItem(text('What gap in my life would this space fill?')),
      listItem(text('When I imagine myself using the sauna, what am I feeling?')),
    ),

    heading('h2', '2. Reflect on Who Will Share This Space'),

    paragraph(
      text(
        'A sauna built for solo meditation looks very different from one designed for family gatherings or entertaining friends. Think about:',
      ),
    ),
    bulletList(
      listItem(text('Will this primarily be a personal retreat, or a shared space?')),
      listItem(text('Who do I see using this space with me — partner, kids, friends, neighbors?')),
      listItem(text('How does the social dynamic change the feeling I want to create?')),
      listItem(text('Are there accessibility needs I should consider for the people in my life?')),
    ),

    heading('h2', '3. Picture the Moments You Hope to Create'),

    paragraph(
      text(
        'Close your eyes and imagine a perfect evening with your sauna. Walk through the experience from start to finish:',
      ),
    ),
    bulletList(
      listItem(text('What does the approach to the sauna look like? A path through the yard? A door off the house?')),
      listItem(text('What sounds, smells, and textures are present?')),
      listItem(text('Is there a cold plunge, a shower, a place to sit outside and cool down?')),
      listItem(text('How do you feel when the session is over and you\'re heading back inside?')),
    ),

    heading('h2', '4. Identify Deeper Values That Guide You'),

    paragraph(
      text(
        'Your sauna is an expression of your values, whether you realize it or not. The design choices you make will reflect what you care about. Consider:',
      ),
    ),
    bulletList(
      listItem(text('Do I value simplicity, or do I want something feature-rich and high-tech?')),
      listItem(text('How important is sustainability and using natural materials?')),
      listItem(text('Do I lean toward tradition, or am I drawn to modern approaches?')),
      listItem(text('What role does craftsmanship play — am I willing to take longer to do it right?')),
    ),

    heading('h2', '5. Distill and Prioritize'),

    paragraph(
      text(
        'Now, take everything you\'ve reflected on and distill it down to four keywords. These words should feel like they capture the essence of your vision. They don\'t need to be perfect — they just need to be true.',
      ),
    ),
    paragraph(text('Here is an example of how four keywords might come together:')),
    bulletList(
      listItem(bold('Calm'), text(' — I want this space to be a refuge from the noise of daily life.')),
      listItem(bold('Togetherness'), text(' — This is a space for my family to connect without screens.')),
      listItem(bold('Rejuvenation'), text(' — I\'m building this for physical and mental recovery.')),
      listItem(bold('Harmony'), text(' — The design should feel like it belongs in its environment.')),
    ),
    paragraph(
      text(
        'Write your four words down. Put them somewhere you\'ll see them throughout the build. When you\'re choosing between two types of wood, two layouts, two locations — come back to your keywords. They\'re your compass.',
      ),
    ),
  )
}

function post5Content() {
  return richText(
    paragraph(
      text(
        'First, an apology. It\'s been quiet here, and I owe you an explanation. The silence wasn\'t because I ran out of things to say — it was because I ran into a wall. Literally and figuratively.',
      ),
    ),
    paragraph(
      text(
        'The initial momentum was exhilarating. I finalized our plans, pinpointed what seemed like the perfect location in our backyard, and started the permitting process with the city. Everything felt like it was falling into place.',
      ),
    ),
    paragraph(
      text(
        'Then came the zoning denial. Our planned location was too close to the property line. The setback requirements in our municipality meant that our carefully chosen spot — the one we\'d designed the entire layout around — wasn\'t going to work.',
      ),
    ),
    paragraph(
      text(
        'I\'ll be honest: I was crushed. Not just because of the logistical headache, but because of what it triggered in me. That old feeling of "everything falls apart" started creeping in. In the past, this is exactly the kind of setback that would have sent me to the bottle.',
      ),
    ),
    paragraph(
      text(
        'But I didn\'t. I sat with it. I talked to Leah about it. I went back to my intentions — patience, craftsmanship, doing it right — and I reminded myself that a setback is not a failure. It\'s information.',
      ),
    ),
    paragraph(
      text(
        'We consulted with a surveyor, who helped us understand exactly where our property lines were and how much room we had to work with. It turned out that we had more options than we thought — they just required rethinking the orientation and scale of the build.',
      ),
    ),
    paragraph(
      text(
        'After several weeks of revised plans and conversations with the city, we resubmitted. And this time, it was approved. The new location is actually better in some ways — more privacy, better drainage, and a natural windbreak from the tree line.',
      ),
    ),
    paragraph(
      text(
        'The lesson here isn\'t just about zoning codes. It\'s about how we respond when the plan doesn\'t work. In recovery, we talk a lot about acceptance — accepting what is, rather than what we wish it were. This setback was a practice in acceptance, and it made the project stronger.',
      ),
    ),
    paragraph(
      text(
        'So we\'re back. The plans are finalized, the permit is in hand, and the real building is about to begin. Thank you for your patience. Sometimes the best path forward starts with a step back.',
      ),
    ),
  )
}

function post6Content() {
  return richText(
    paragraph(
      text(
        'The foundation is down. What once was a set of empty holes is now filled with concrete, level and square and ready to hold something real. It doesn\'t look like much yet, but it represents weeks of work and a handful of hard lessons.',
      ),
    ),

    heading('h2', 'The Practice of Taking It Slow'),

    paragraph(
      text(
        'I wanted to rush this part. I\'ll admit it. After months of planning, permitting, setbacks, and redesigns, I was ready to see progress. So when I rented the auger and started drilling post holes, I went fast. Too fast.',
      ),
    ),
    paragraph(
      text(
        'The first two holes were off by three inches. That doesn\'t sound like much, but when you\'re building something that needs to be square and level, three inches is everything. I had to fill them back in and start over.',
      ),
    ),
    paragraph(
      text(
        'That experience — the frustration of undoing work I\'d just done — taught me something I already knew but needed to relearn: slow is smooth, and smooth is fast. The time I "saved" by rushing cost me twice as much in the redo.',
      ),
    ),

    heading('h2', 'The Importance of Mindfulness and Patience'),

    paragraph(
      text(
        'There\'s a concept in recovery called "beginner\'s mind" — approaching each day, each task, each challenge as if you\'re doing it for the first time. It\'s about dropping the ego that says "I know how to do this" and replacing it with the humility of "let me pay attention."',
      ),
    ),
    paragraph(
      text(
        'Pouring a foundation requires that kind of mindfulness. Every measurement needs to be checked. Every level needs to be verified. Every pour needs to be observed as it sets. There\'s no room for autopilot.',
      ),
    ),
    paragraph(
      text(
        'I\'ve found that this kind of focused, physical work is one of the best tools in my recovery toolbox. When I\'m measuring and mixing and leveling, I\'m not in my head worrying about the future or regretting the past. I\'m right here. And that presence is healing.',
      ),
    ),

    heading('h2', 'A Gentle Challenge for Dreamers and Builders'),

    paragraph(
      text(
        'If you\'re reading this and thinking about starting your own project — whether it\'s a sauna, a shed, a garden, or something else entirely — here is my challenge to you: start smaller than you think you need to. Build one thing well before you build two things fast. Let the process teach you something about yourself.',
      ),
    ),

    heading('h2', 'Stepping Beyond My Comfort Zone'),

    paragraph(
      text(
        'One unexpected gift of this project has been the connections it\'s created. Neighbors have stopped by to see what I\'m building. A contractor down the street offered advice on concrete mix ratios. A friend from my recovery group came over one Saturday and helped me haul bags of gravel.',
      ),
    ),
    paragraph(
      text(
        'I\'m not naturally someone who asks for help. That\'s part of what got me into trouble in the first place — the belief that I had to do everything myself, handle everything alone. This project is teaching me that building something real requires letting people in.',
      ),
    ),
    paragraph(
      text(
        'The foundation is just the beginning. Next comes framing. But for now, I\'m going to take a moment to appreciate what\'s here — a solid base, built with care, ready for what comes next.',
      ),
    ),
  )
}

interface PostData {
  title: string
  slug: string
  site: 'sauna-build' | 'portfolio'
  publishedDate: string
  category: string
  featured: boolean
  excerpt: string
  tags: { tag: string }[]
  status: 'published' | 'draft'
  contentFn: () => ReturnType<typeof richText>
}

const POSTS: PostData[] = [
  {
    title: 'The Journey Behind The Sauna Build',
    slug: 'the-journey-behind-the-sauna-build',
    site: 'sauna-build',
    publishedDate: '2025-02-13',
    category: 'recovery',
    featured: true,
    excerpt:
      'Six months sober. If you\'d told me a year ago that I would be sitting here, reflecting on this milestone, I probably wouldn\'t have believed you. I had hit rock bottom and almost lost everything I love.',
    tags: [
      { tag: 'recovery' },
      { tag: 'sobriety' },
      { tag: 'beginning' },
      { tag: 'community' },
    ],
    status: 'published',
    contentFn: post1Content,
  },
  {
    title: 'Don\'t do it alone.',
    slug: 'dont-do-it-alone',
    site: 'sauna-build',
    publishedDate: '2025-02-22',
    category: 'recovery',
    featured: true,
    excerpt:
      'Recovery isn\'t just about quitting something, it\'s about building something better in its place. For me, that has meant leaning into the people around me.',
    tags: [
      { tag: 'recovery' },
      { tag: 'community' },
      { tag: 'support' },
      { tag: 'Leah Kochaver' },
      { tag: 'Middle West Studio' },
    ],
    status: 'published',
    contentFn: post2Content,
  },
  {
    title: 'Finding Clarity in Chaos: The Power of Intention',
    slug: 'finding-clarity-in-chaos-the-power-of-intention',
    site: 'sauna-build',
    publishedDate: '2025-03-06',
    category: 'recovery',
    featured: true,
    excerpt:
      'In times of uncertainty, I\'ve found it helpful to pause, sit with my thoughts, and revisit my core intentions. It doesn\'t solve everything, but it gives me a place to stand.',
    tags: [
      { tag: 'recovery' },
      { tag: 'intention' },
      { tag: 'mindfulness' },
      { tag: 'process' },
    ],
    status: 'published',
    contentFn: post3Content,
  },
  {
    title: 'Sauna Intentions: A Guide to Your Four Keywords',
    slug: 'sauna-intentions-a-guide-to-your-four-keywords',
    site: 'sauna-build',
    publishedDate: '2025-03-06',
    category: 'design',
    featured: false,
    excerpt:
      'Building a sauna is more than a project; it\'s a doorway to a specific kind of life. Before you pick up a single tool, the most important step is getting clear on what this space means to you.',
    tags: [
      { tag: 'design' },
      { tag: 'intention' },
      { tag: 'planning' },
      { tag: 'guide' },
      { tag: 'worksheet' },
    ],
    status: 'published',
    contentFn: post4Content,
  },
  {
    title: 'Setbacks: Crafting a better path forward.',
    slug: 'setbacks-crafting-a-better-path-forward',
    site: 'sauna-build',
    publishedDate: '2025-04-14',
    category: 'design',
    featured: true,
    excerpt:
      'The initial momentum was exhilarating. I finalized our plans, pinpointed what seemed like the perfect location in our backyard, and started the permitting process.',
    tags: [
      { tag: 'setbacks' },
      { tag: 'zoning' },
      { tag: 'design' },
      { tag: 'resilience' },
      { tag: 'process' },
    ],
    status: 'published',
    contentFn: post5Content,
  },
  {
    title: 'Building Strong, One Step at a Time',
    slug: 'building-strong-one-step-at-a-time',
    site: 'sauna-build',
    publishedDate: '2025-05-29',
    category: 'recovery',
    featured: true,
    excerpt:
      'The foundation is down. What once was a set of empty holes is now filled with concrete, level and square and ready to hold something real.',
    tags: [
      { tag: 'foundation' },
      { tag: 'construction' },
      { tag: 'mindfulness' },
      { tag: 'patience' },
      { tag: 'beginners-mind' },
    ],
    status: 'published',
    contentFn: post6Content,
  },
]

export async function seedPosts(
  payload: Payload,
  author: any,
  categories: Record<string, any>,
) {
  for (const post of POSTS) {
    const existing = await payload.find({
      collection: 'posts',
      where: { slug: { equals: post.slug } },
    })

    if (existing.totalDocs > 0) {
      console.log(`  Post "${post.title}" already exists, skipping.`)
      continue
    }

    const categoryDoc = categories[post.category]
    if (!categoryDoc) {
      console.warn(`  Warning: Category "${post.category}" not found, skipping post "${post.title}".`)
      continue
    }

    await payload.create({
      collection: 'posts',
      data: {
        title: post.title,
        slug: post.slug,
        site: post.site,
        publishedDate: post.publishedDate,
        category: categoryDoc.id,
        featured: post.featured,
        excerpt: post.excerpt,
        tags: post.tags,
        status: post.status,
        content: post.contentFn(),
        author: author.id,
      },
    })
  }
}
