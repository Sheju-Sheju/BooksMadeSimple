import type { Ebook, Review, SiteContent } from '../src/types';

export const HERO_IMAGE_PATH =
  '/src/assets/images/hero_digital_bookstore_1795873383394.jpg';

export const DEFAULT_SITE_CONTENT: SiteContent = {
  brandName: 'BooksMadeSimple',
  tagline: 'Knowledge made simple. Grow with every page.',
  whatsappNumber: '+91 8919093761',
  supportEmail: 'growwith007@gmail.com',
  supportHours: 'Monday to Sunday',
  aboutHeading: 'Practical knowledge, stripped of complexity.',
  aboutParagraphs: [
    'BooksMadeSimple was founded with a straightforward purpose: making genuinely useful knowledge accessible through affordable, thoughtfully edited digital books.',
    'Too many modern resources stretch simple, actionable ideas across hundreds of filler pages or price them out of reach. Every ebook in our catalogue is selected for clarity, practical structure, and real-world value across Self-help, Business, and Finance.',
    'Whether you are refining daily habits, building a small enterprise, or organising your personal finances, our digital editions are designed to be read comfortably on any phone, tablet, or laptop.',
  ],
  aboutMission:
    'We focus on concise, durable digital books priced fairly in Indian Rupees — with transparent previews before you buy and responsive human support via WhatsApp.',
};

export const DEFAULT_EBOOKS: Ebook[] = [
  {
    id: 'ebook-clear-thinking',
    slug: 'clear-thinking-daily',
    title: 'Clear Thinking Daily',
    subtitle: 'Structured mental models for calmer, sharper decisions',
    author: 'Rohan Mehta',
    category: 'Self-help',
    shortDescription:
      'Replace mental clutter with five practical decision frameworks you can apply at work and home in minutes.',
    fullDescription: [
      'Most stress does not come from having too much to do; it comes from making unclear decisions with scattered attention. Clear Thinking Daily strips away abstract theory and walks you through repeatable mental models used by calm, effective professionals.',
      'Each chapter pairs a concise concept with a one-page worksheet so you immediately turn reading into measurable clarity. Built for busy readers who want durable thinking habits rather than temporary motivation.',
    ],
    originalPrice: 399,
    sellingPrice: 249,
    coverImage: '',
    keywords: [
      'clarity',
      'decision making',
      'focus',
      'mental models',
      'mindset',
      'productivity',
    ],
    featured: true,
    bestseller: true,
    pages: 148,
    language: 'English',
    format: 'PDF (Mobile & Desktop Optimised)',
    publishedDate: '2026-10-12',
    keyTakeaways: [
      'Separate urgent noise from high-leverage priorities in under ten minutes each morning.',
      'Use the Two-Door Decision Matrix to stop overthinking reversible choices.',
      'Run a weekly fifteen-minute clarity audit to eliminate recurring energy drains.',
      'Communicate complex trade-offs clearly in writing and meetings.',
    ],
    tableOfContents: [
      'Chapter 1: Why Clarity Beats Intensity',
      'Chapter 2: The Signal Filter for Daily Work',
      'Chapter 3: Reversible vs. Irreversible Decisions',
      'Chapter 4: Second-Order Consequences Made Practical',
      'Chapter 5: Designing a Distraction-Resistant Morning',
      'Chapter 6: The 15-Minute Sunday Reset System',
    ],
    previewChapters: [
      {
        chapterNumber: 1,
        title: 'Why Clarity Beats Intensity',
        excerpt: [
          'Effort without direction creates exhaustion, not progress. Across hundreds of interviews with high-performing founders, educators, and independent builders, one pattern repeats quietly: they rarely work twice as fast as everyone else. Instead, they waste far less energy on the wrong problems.',
          'Before adding a new productivity tool or waking up an hour earlier, ask a simpler question: "If I could only resolve one bottleneck this week, which decision would make the next three tasks easier or unnecessary?"',
          'That single filter shifts your day from reactive busyness to deliberate execution. Throughout this ebook, you will build a lightweight decision notebook that takes five minutes a day and compounds for years.',
        ],
      },
      {
        chapterNumber: 2,
        title: 'The Signal Filter for Daily Work',
        excerpt: [
          'Every incoming request competes for the same finite attention budget. Without a written standard, urgency always defeats importance because urgent items make louder noise.',
          'Divide your daily list into exactly three tiers: One Anchor Outcome (non-negotiable), Two Support Actions (meaningful progress), and Maintenance (batch strictly after 4:00 PM).',
        ],
      },
    ],
  },
  {
    id: 'ebook-lean-operations',
    slug: 'lean-business-operations',
    title: 'Lean Business Operations',
    subtitle: 'Simple systems for founders, freelancers, and growing teams',
    author: 'Siddharth Kulkarni',
    category: 'Business',
    shortDescription:
      'Turn chaotic day-to-day operations into clean, documented workflows that scale without bloated overhead.',
    fullDescription: [
      'Small businesses rarely stall because of a lack of ambition — they stall when every customer order, invoice, and delivery depends on the founder remembering every step. Lean Business Operations shows you how to document and simplify core operations from day one.',
      'Packed with practical checklists, client onboarding blueprints, and pricing margin templates tailored to Indian service businesses, studios, and digital sellers.',
    ],
    originalPrice: 499,
    sellingPrice: 349,
    coverImage: '',
    keywords: [
      'operations',
      'startup',
      'systems',
      'freelance',
      'entrepreneurship',
      'workflow',
      'management',
    ],
    featured: true,
    bestseller: true,
    pages: 192,
    language: 'English',
    format: 'PDF (Mobile & Desktop Optimised)',
    publishedDate: '2026-10-28',
    keyTakeaways: [
      'Map your entire customer journey onto a single-page operating sheet.',
      'Build repeatable SOPs in plain language that new team members follow immediately.',
      'Protect profit margins by tracking delivery time, scope creep, and unit economics.',
      'Automate follow-ups, invoicing reminders, and weekly founder scorecards.',
    ],
    tableOfContents: [
      'Chapter 1: Escaping Founder Bottlenecks',
      'Chapter 2: The Five Core Processes Every Business Needs',
      'Chapter 3: Writing Checklists People Actually Use',
      'Chapter 4: Pricing for Sustainable Margins',
      'Chapter 5: Client Onboarding Without Friction',
      'Chapter 6: Weekly Operating Cadence & Metrics',
    ],
    previewChapters: [
      {
        chapterNumber: 1,
        title: 'Escaping Founder Bottlenecks',
        excerpt: [
          'When a business is small, keeping everything in your head feels fast. You know which client prefers WhatsApp, which supplier needs a reminder, and how every deliverable should look. Yet the moment order volume doubles, undocumented intuition becomes your primary ceiling.',
          'Good operations are not corporate bureaucracy. A lean operating system is simply the shortest clear checklist that produces a consistent customer experience every single time.',
        ],
      },
      {
        chapterNumber: 2,
        title: 'The Five Core Processes Every Business Needs',
        excerpt: [
          'Regardless of industry, almost every independent business runs on five repeatable loops: Lead Capture, Qualification & Proposal, Delivery, Billing & Cash Collection, and Post-Delivery Support.',
          'Documenting just these five loops on five separate pages eliminates eighty percent of operational mistakes.',
        ],
      },
    ],
  },
  {
    id: 'ebook-personal-wealth',
    slug: 'personal-wealth-architecture',
    title: 'Personal Wealth Architecture',
    subtitle: 'Budgeting, emergency reserves, and long-term compounding made clear',
    author: 'Ananya Verma',
    category: 'Finance',
    shortDescription:
      'A jargon-free handbook for managing monthly cash flow, building safety buffers, and investing steadily in India.',
    fullDescription: [
      'Personal finance does not require staring at market tickers or decoding complex tax loopholes. Personal Wealth Architecture lays out a calm, structured system for salaried professionals and self-employed earners to organise every rupee with purpose.',
      'Learn how to design an automated cash-flow split, size an emergency fund accurately, evaluate insurance without overpaying, and build disciplined long-term investments.',
    ],
    originalPrice: 449,
    sellingPrice: 299,
    coverImage: '',
    keywords: [
      'finance',
      'money',
      'budgeting',
      'investing',
      'savings',
      'wealth',
      'sip',
      'personal finance',
    ],
    featured: true,
    bestseller: true,
    pages: 176,
    language: 'English',
    format: 'PDF (Mobile & Desktop Optimised)',
    publishedDate: '2026-11-05',
    keyTakeaways: [
      'Set up the Three-Account Cash Flow System so saving happens before spending.',
      'Calculate your exact 6-month emergency reserve and choose liquid instruments wisely.',
      'Avoid the five most common hidden fees and lifestyle inflation traps.',
      'Create a simple annual financial review checklist you can complete in one afternoon.',
    ],
    tableOfContents: [
      'Chapter 1: Mapping Where Your Money Actually Goes',
      'Chapter 2: The Three-Account Automation Blueprint',
      'Chapter 3: Building an Unshakeable Emergency Reserve',
      'Chapter 4: Protection First — Term & Health Cover Basics',
      'Chapter 5: Compounding with Index & Goal-Based Investing',
      'Chapter 6: Your One-Afternoon Annual Wealth Review',
    ],
    previewChapters: [
      {
        chapterNumber: 1,
        title: 'Mapping Where Your Money Actually Goes',
        excerpt: [
          'Most people attempt to save whatever remains at the end of the month — and discover that expenses expand smoothly to consume the entire balance. Financial calm begins the day you reverse that sequence.',
          'Instead of tracking every single cup of tea in an exhausting spreadsheet, group your outflow into three clean buckets: Fixed Essentials, Automated Future Savings, and Guilt-Free Living.',
        ],
      },
      {
        chapterNumber: 2,
        title: 'The Three-Account Automation Blueprint',
        excerpt: [
          'By separating your income receiving account, your monthly bills account, and your long-term savings reserve, your bank balance stops lying to you. You always know precisely how much is safe to spend without endangering next year’s goals.',
        ],
      },
    ],
  },
  {
    id: 'ebook-calm-habits',
    slug: 'calm-daily-habits',
    title: 'Calm Daily Habits',
    subtitle: 'Build steady routines that survive busy weeks without guilt',
    author: 'Meera Deshmukh',
    category: 'Self-help',
    shortDescription:
      'A realistic blueprint for designing small daily routines that stay consistent even when life gets unpredictable.',
    fullDescription: [
      'Rigid perfectionist routines collapse the first time a travel day, late meeting, or family obligation disrupts your schedule. Calm Daily Habits shows you how to design elastic habits with clear minimum floors so you never lose momentum.',
      'Written in clear, grounded prose with practical weekly trackers for reading, fitness, deep work, and rest.',
    ],
    originalPrice: 179,
    sellingPrice: 179,
    coverImage: '',
    keywords: [
      'habits',
      'routine',
      'self improvement',
      'consistency',
      'focus',
      'discipline',
    ],
    featured: false,
    bestseller: false,
    pages: 118,
    language: 'English',
    format: 'PDF (Mobile & Desktop Optimised)',
    publishedDate: '2026-11-20',
    keyTakeaways: [
      'Design every habit with both an Ideal Version and a 5-Minute Minimum Version.',
      'Use environmental cues instead of relying on late-evening willpower.',
      'Recover cleanly after a missed day with the Never-Miss-Twice rule.',
      'Track three keystone habits cleanly without obsessive app management.',
    ],
    tableOfContents: [
      'Chapter 1: Why All-or-Nothing Plans Break',
      'Chapter 2: Setting Your Five-Minute Floor',
      'Chapter 3: Anchoring New Habits to Existing Cues',
      'Chapter 4: Protecting Evening Wind-Down & Sleep',
      'Chapter 5: The Clean Reset After Disruptions',
    ],
    previewChapters: [
      {
        chapterNumber: 1,
        title: 'Why All-or-Nothing Plans Break',
        excerpt: [
          'Ambitious schedules are easy to write on Sunday night and painful to execute on a tiring Wednesday. The secret to consistency is not stronger willpower; it is shrinking the entry barrier until starting feels frictionless.',
          'When your habit has a clear five-minute floor — read two pages, walk ten minutes, write three lines — you keep the identity of showing up even on your busiest days.',
        ],
      },
    ],
  },
];

// Strictly empty by default — never fabricate customer names, ratings, or testimonials.
export const DEFAULT_REVIEWS: Review[] = [];
