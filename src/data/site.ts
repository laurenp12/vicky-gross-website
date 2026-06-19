export const site = {
  name: 'Vicky Gross',
  tagline: 'Culture is built at the pace you keep.',
  domain: 'https://vickygross.com',
  description:
    'Executive coach and HR strategist helping C-suite leaders and corporate teams build high-performing cultures — with the discipline of an endurance athlete and a genuine love of people.',
  email: 'hello@vickygross.com',
  social: {
    linkedin: 'https://www.linkedin.com/in/vickylgross/',
    instagram: 'https://www.instagram.com/visiblyvicky/',
    youtube: null as string | null,
  },
  stats: {
    countries: 38,
    travelNote: 'Significantly more travel over the last three years',
  },
} as const;

export const nav = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About' },
  { href: '/services', label: 'Services' },
  { href: '/perspective', label: 'The Gross Perspective' },
  { href: '/speaking', label: 'Speaking' },
  { href: '/contact', label: 'Contact' },
] as const;

export const credentials = [
  'MSc Industrial & Organisational Psychology (UCT)',
  'Honours Cum Laude, Rhodes University',
  'UCT Graduate School of Business — Change Management & People-Centric Leadership',
  'Former lecturer, University of Johannesburg',
  "Kiron Interactive — Employee of the Year & People's Champion (2023)",
] as const;

export const pillars = [
  {
    title: 'Strategic HR & Culture',
    description:
      'HR as a strategic powerhouse — not an admin function. Building cultures that shift behaviour, spark innovation, and drive measurable business results.',
  },
  {
    title: 'Executive Coaching',
    description:
      '1:1 and team coaching for leaders who operate at pace. Helping C-suite and senior teams align, decide, and commit when the strategy is hard.',
  },
  {
    title: 'Endurance Mindset',
    description:
      'The same discipline that gets you to the start line gets a leadership team through the hard miles. Culture is built at the pace you keep.',
  },
] as const;

export const services = [
  {
    id: 'executive-coaching',
    title: 'Executive Coaching',
    summary: '1:1 coaching for senior leaders navigating complexity, pace, and people.',
    description:
      'A confidential space for executives to sharpen judgment, strengthen presence, and lead with clarity when the stakes are high.',
    placeholder: {
      duration: 'Typically 6–12 months',
      cadence: 'Bi-weekly sessions (to be confirmed)',
      format: 'In-person (Johannesburg) or virtual',
    },
    forWhom: 'CEOs, CHROs, C-suite executives, and senior leaders stepping into expanded responsibility.',
  },
  {
    id: 'team-coaching',
    title: 'Team & C-Suite Coaching',
    summary: 'Facilitated coaching for leadership teams that need to align, decide, and commit together.',
    description:
      'When the leadership team has four different versions of the strategy, no one owns the hard trade-offs, and disagreement has gone underground — coaching helps name what matters and rebuild trust.',
    placeholder: {
      duration: 'Engagement length TBC',
      format: 'Offsites, facilitated sessions, and follow-through support',
    },
    forWhom: 'Executive teams, divisional leadership groups, and newly formed C-suite cohorts.',
  },
  {
    id: 'hr-consulting',
    title: 'HR Consulting',
    summary: 'Strategic advisory for organisations ready to rethink how HR shows up.',
    description:
      'Partnering with leadership to elevate HR from support function to strategic driver — employee journey, organisational design, talent strategy, and culture systems that actually work.',
    placeholder: {
      scope: 'Advisory retainers and project-based engagements (details TBC)',
    },
    forWhom: 'Scaling businesses, PE-backed portfolios, and leadership teams investing in people infrastructure.',
  },
  {
    id: 'training',
    title: 'Training & Workshops',
    summary: 'Live training for managers, HR teams, and leadership cohorts.',
    description:
      'Practical, energetic sessions on people management, leadership fundamentals, and building HR capability — grounded in organisational psychology and real-world corporate experience.',
    placeholder: {
      status: 'Training content currently in development',
      formats: 'Half-day workshops, multi-module programmes, and bespoke sessions',
    },
    forWhom: 'HR teams, people managers, and leadership development programmes.',
  },
  {
    id: 'programme-design',
    title: 'Bespoke Programme Design',
    summary:
      'Custom curriculum and training architecture — developed alongside organisational psychologists — for culture and HR team development.',
    description:
      'The full design of a training programme: learning objectives, module structure, facilitator guides, assessment frameworks, and rollout plans. Built in collaboration with a psychologist partner to ensure rigour, behavioural change, and alignment with your culture goals.',
    placeholder: {
      deliverables: 'Curriculum maps, session plans, workbooks, and implementation guides (scope TBC)',
      partnerNote: 'Delivered in partnership with organisational psychology expertise',
    },
    forWhom:
      'Organisations building internal HR academies, culture transformation programmes, or manager capability at scale.',
  },
] as const;

export const coachingProcess = [
  {
    step: '01',
    title: 'Discovery conversation',
    description:
      'A complimentary call to understand your context, goals, and whether we are the right fit. No pitch — just an honest conversation.',
  },
  {
    step: '02',
    title: 'Scope & agreement',
    description:
      'We define the engagement: who is involved, what success looks like, cadence, and boundaries.',
  },
  {
    step: '03',
    title: 'Do the work',
    description:
      'Coaching, consulting, or programme delivery — with the same energy, pace, and point of view that defines how Vicky shows up.',
  },
  {
    step: '04',
    title: 'Measure & sustain',
    description:
      'Review progress against agreed outcomes. Build habits and systems that outlast the engagement.',
  },
] as const;

export const endurancePlaceholders = {
  headline: 'Built for the long run',
  intro:
    'Endurance sport teaches you that ready is not a feeling — it is a decision. The same applies to leadership and culture.',
  items: [
    { label: 'Ultra marathons & endurance events', value: 'Details coming soon' },
    { label: 'Running highlights', value: 'Super Halfs Lisbon, Skukuza Half Marathon, and more' },
    { label: 'Sports travel', value: 'Rugby World Cup (Paris), Springboks fixtures, and events worldwide' },
  ],
  quote: "Ready isn't a feeling. It's a decision.",
} as const;

export const youtubePlaceholders = [
  {
    id: 'coming-soon-1',
    title: 'Welcome to The Gross Perspective',
    description:
      'Leadership, culture, HR, and life — seen from a different angle. First episodes coming soon.',
    status: 'coming-soon' as const,
  },
  {
    id: 'coming-soon-2',
    title: 'Culture at Pace',
    description:
      'Why the endurance metaphor matters for executives building teams that last.',
    status: 'coming-soon' as const,
  },
  {
    id: 'coming-soon-3',
    title: 'HR Without the Status Quo',
    description:
      'Bold takes on what HR should be — and how leaders can partner with it strategically.',
    status: 'coming-soon' as const,
  },
] as const;

export const speakingTopics = [
  'Leadership is the currency of culture',
  'HR as strategic powerhouse — beyond the admin function',
  'People management for newly promoted leaders',
  'Building high-performing HR teams',
  'Culture, pace, and the endurance mindset',
  'Travel, perspective, and leading across contexts',
] as const;

export const travelGallery = [
  {
    src: '/images/vicky-mountains.jpg',
    alt: 'Vicky Gross celebrating at a mountain summit in South America',
    caption: 'Perspective changes at altitude',
  },
  {
    src: '/images/vicky-morocco.jpg',
    alt: 'Vicky Gross in Morocco',
    caption: 'Morocco — culture, food, and connection',
  },
  {
    src: '/images/vicky-sri-lanka.jpg',
    alt: 'Vicky Gross in Sri Lanka',
    caption: 'Sri Lanka — flexibility when plans change',
  },
  {
    src: '/images/vicky-lisbon-marathon.jpg',
    alt: 'Vicky Gross at the Lisbon half marathon',
    caption: 'Super Halfs Lisbon — first international half together',
  },
  {
    src: '/images/vicky-lisbon.jpg',
    alt: 'Lisbon street scene',
    caption: 'Lisbon — sports travel',
  },
  {
    src: '/images/vicky-bouquet.jpg',
    alt: 'Vicky Gross with flowers',
    caption: 'Celebrating the moments along the way',
  },
] as const;

export const linkedInArticle = {
  title: 'Leadership Is the Currency of Culture',
  description:
    'Why culture is a symptom of how your leadership team aligns, decides, and commits — not something a Head of People can fix alone.',
  status: 'coming-soon' as const,
} as const;
