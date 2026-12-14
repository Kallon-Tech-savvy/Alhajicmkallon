/**
 * Service content for /services and the homepage.
 *
 * Copy rules (see the project handoff): first-person singular, no team or agency
 * language, no pricing, no timelines, no testimonials, and project evidence only
 * from published case studies.
 */

export type ServiceSlug = 'digital-product-design' | 'software-consulting' | 'software-development';

export interface ServiceFaq {
  question: string;
  answer: string;
}

export interface ServiceEvidence {
  /** Slug of a published project in the content catalogue. */
  projectSlug: string;
  /** What this project does and does not show about the service. */
  note: string;
}

export interface Service {
  slug: ServiceSlug;
  name: string;
  /** Short label used in cards and navigation. */
  shortName: string;
  /** Headline on the service page. */
  proposition: string;
  /** One or two sentences for cards, metadata and structured data. */
  summary: string;
  /** Opening paragraph under the headline. */
  intro: string;
  /** Plain-language answer to "is this the one I need?" */
  startHere: string;
  forWhom: string[];
  problems: string[];
  scope: string[];
  deliverables: string[];
  boundaries: string[];
  evidenceIntro: string;
  evidence: ServiceEvidence[];
  faqs: ServiceFaq[];
}

export const SERVICES: readonly Service[] = [
  {
    slug: 'digital-product-design',
    name: 'Digital Product Design',
    shortName: 'Product design',
    proposition: 'Decide what to build, then make it clear enough to use.',
    summary:
      'Define the problem, shape the journey and design the interface so people can understand what a product does and complete the task they came for.',
    intro:
      'Many products stall before any code is written because the problem is still vague, or because the experience asks people to work too hard. I help you define the problem, shape the journey and design an interface that makes the next action clear.',
    startHere:
      'Start here if you have an idea, a process or a product that people find confusing, and you need to decide what it should be before building or rebuilding it.',
    forWhom: [
      'Founders with an early idea who need to decide what a useful first version looks like.',
      'Organisations whose website or service is hard to understand, navigate or act on.',
      'Teams that have a working product but see people dropping out, misunderstanding it or asking for help with basic tasks.',
    ],
    problems: [
      'The problem is described differently by everyone involved, so nobody can agree what to build.',
      'Information is scattered, so visitors cannot tell what you do or what to do next.',
      'A product has grown by adding features without a clear structure or journey.',
      'Design decisions are made late, in code, without checking whether people can complete the task.',
    ],
    scope: [
      'Product discovery and problem definition, based on conversations with you and the people involved, and a review of how things work today.',
      'Clarifying user and business needs, and agreeing what success looks like.',
      'Information architecture and content structure.',
      'User flows and interaction design for the tasks that matter most.',
      'Interface design for the key screens and states, including errors and empty states.',
      'Clickable prototypes to check a journey before it is built.',
      'A lightweight design system where a product is large enough to need one.',
      'Reviewing early work with you and, where it is practical, with a few real users, then revising it.',
    ],
    deliverables: [
      'A written problem statement and the decisions behind it.',
      'A site map or structure of the content and journeys.',
      'Flows and annotated screens for the agreed scope.',
      'A clickable prototype where it will help a decision.',
      'Design files and hand-off notes, so the work can be built by me or by someone else.',
    ],
    boundaries: [
      'I work independently. Large formal research programmes, such as recruiting big participant panels, are outside what I offer. When a decision needs stronger evidence, I will say so and suggest a smaller way to test it.',
      'Brand identity, illustration, photography and large-scale content writing are not part of this service.',
      'Design work can stand on its own. It does not automatically include building the product, and the scope of any build is agreed separately.',
    ],
    evidenceIntro:
      'The clearest example of this work is the AEEM website, where the problem was understanding and finding the organisation’s work, not simply producing a new site.',
    evidence: [
      {
        projectSlug: 'aeem-digital-presence',
        note: 'Shows information architecture, user journeys and content design for a youth-led education organisation. It is a case study of my own role, not a claim about audience size or results.',
      },
    ],
    faqs: [
      {
        question: 'Do I need a finished brief?',
        answer:
          'No. Many projects begin with a rough idea or a frustration. Part of the work is turning that into a clear problem and a decision about what to do first.',
      },
      {
        question: 'Will I get designs only, or a working product?',
        answer:
          'You can have design work on its own and give it to another developer, or you can ask me to build it. The two are scoped separately so you know what you are agreeing to.',
      },
      {
        question: 'Do you run user research?',
        answer:
          'I talk with the people involved, review how things work today and test early designs where I can reach real users. I do not run large formal research studies. If your decision needs one, I will tell you.',
      },
      {
        question: 'Can you work with our existing brand or design system?',
        answer:
          'Yes. I would rather build on what you already have than invent a new visual identity without a reason.',
      },
    ],
  },
  {
    slug: 'software-consulting',
    name: 'Software Consulting',
    shortName: 'Consulting',
    proposition: 'Make the technical decision with clear reasons behind it.',
    summary:
      'Independent technical advice on architecture, technology choices, existing systems and delivery plans, with the risks and trade-offs stated plainly.',
    intro:
      'Technology decisions are expensive to reverse. I help you understand what you have, compare realistic options and choose a direction you can explain and maintain, whether or not you then ask me to build it.',
    startHere:
      'Start here if you are about to make a technical decision, inherit a system you do not fully understand, or need an independent view before committing time and money.',
    forWhom: [
      'Founders choosing technology for a first product without a technical co-founder.',
      'Organisations with an existing website or system that is slow to change, fragile or poorly understood.',
      'Teams that need a second opinion on an architecture, a plan or a build-or-buy decision.',
    ],
    problems: [
      'It is unclear which technology, hosting or architecture suits the product and the people maintaining it.',
      'An existing system works, but nobody is confident about changing it.',
      'A project plan has no clear sequence, owner or definition of done.',
      'Risks around security, data, cost or maintainability have not been looked at.',
    ],
    scope: [
      'Technical assessment of an existing website, application or codebase.',
      'Architecture and technology recommendations, with the alternatives considered.',
      'Evaluating an existing system for maintainability, performance, security and cost of change.',
      'Defining an engineering approach that fits the size of the team and the product.',
      'Breaking a goal into a development plan with a sensible order of work.',
      'Working through specific technical problems with you.',
      'Guidance while someone else implements, including reviewing their approach.',
    ],
    deliverables: [
      'A written assessment or recommendation that sets out the options, the trade-offs and my reasoning.',
      'A prioritised list of risks and what to do about them.',
      'A development plan or roadmap for the agreed scope.',
      'Decision records you can keep and share with future collaborators.',
    ],
    boundaries: [
      'Consulting is advisory by default. I give analysis and recommendations, and the decision stays with you.',
      'Hands-on implementation is not included unless it is agreed in writing as a separate scope, which would then fall under Software Development.',
      'I give advice based on what I can inspect and what you tell me. I do not guarantee outcomes, and I will say where I am uncertain.',
      'Formal security audits, penetration testing and compliance certification are outside what I offer.',
    ],
    evidenceIntro:
      'I have not published a standalone consulting engagement, so there is no consulting case study to point to. The two projects below show how I reason about structure and technical decisions in practice.',
    evidence: [
      {
        projectSlug: 'mj-studio-backend',
        note: 'Shows data modelling, permissions and testing decisions for a photography-studio backend. The project is in progress and is not presented as launched.',
      },
      {
        projectSlug: 'aeem-digital-presence',
        note: 'Shows how content and journeys were structured before building. It illustrates decision-making, not a consulting engagement.',
      },
    ],
    faqs: [
      {
        question: 'Is this advice only, or do you also build?',
        answer:
          'Consulting is advice and planning. If you then want me to build, that is agreed as a separate piece of work so the scope and responsibilities are clear.',
      },
      {
        question: 'Can you review something that someone else built?',
        answer:
          'Yes. I can assess an existing site or codebase and tell you what is sound, what is risky and what I would change first.',
      },
      {
        question: 'Will you recommend the technologies you prefer?',
        answer:
          'I will recommend what suits your product, your budget and the people who will maintain it. I will tell you if that means a technology I do not usually work in.',
      },
      {
        question: 'What do I need to prepare?',
        answer:
          'Anything you already have helps: a description of the goal, access to the existing system or code, and the constraints you are working within. The rest can be clarified in the first conversation.',
      },
    ],
  },
  {
    slug: 'software-development',
    name: 'Software Development',
    shortName: 'Development',
    proposition: 'Build software that works, and can be maintained afterwards.',
    summary:
      'Web applications, backend systems and integrations, built carefully and handed over in a form you can run, understand and improve.',
    intro:
      'Once the problem and the direction are clear, I build the software: the interface people use and the systems behind it. I aim for work that is tested, understandable and ready for someone to maintain, including you.',
    startHere:
      'Start here if you already know what you need built, or if a design or plan is ready to become working software.',
    forWhom: [
      'Founders and organisations with a defined product, website or internal tool to build.',
      'Teams that have a design or specification and need it implemented.',
      'Owners of an existing application who need it improved, extended or stabilised.',
    ],
    problems: [
      'A design or plan exists, but nobody is available to build it carefully.',
      'A prototype needs to become something reliable enough to use.',
      'Data, permissions or integrations are more complicated than the interface suggests.',
      'An existing application is hard to change without breaking something.',
    ],
    scope: [
      'Web application and website development, including the interface and how it behaves in different conditions.',
      'Backend systems and APIs.',
      'Integration with third-party services and APIs.',
      'Database-backed systems, including data modelling and migrations.',
      'Application architecture that fits the size of the product.',
      'Frontend implementation with attention to accessibility and performance.',
      'Deployment setup and the practical considerations of running the software.',
      'Maintenance and improvement of software I have built, by agreement.',
    ],
    deliverables: [
      'Working software for the agreed scope, in a repository you can access.',
      'Automated tests for the parts of the system that carry the most risk.',
      'Setup and deployment notes, so the software can be run and maintained by others.',
      'A clear record of what was built, what was deliberately left out and what comes next.',
    ],
    boundaries: [
      'I work independently, so scope is agreed to match what one person can deliver well. If a project needs a larger team, I will say so before work starts.',
      'I do not promise timelines or outcomes in general terms. Any plan is based on a defined scope, and changes to scope are discussed before they are made.',
      'Ongoing support is not assumed. Maintenance and improvement are agreed separately and in advance.',
      'Product design and consulting can be included, but are scoped as their own work.',
    ],
    evidenceIntro:
      'This is the work I can show most directly. The MJ Studio backend is in progress, and the AEEM website is a delivered case study.',
    evidence: [
      {
        projectSlug: 'mj-studio-backend',
        note: 'Shows backend engineering with Node.js, TypeScript, Express, Supabase and PostgreSQL, covering data modelling, studio-aware permissions and automated API and migration checks. The work is in progress.',
      },
      {
        projectSlug: 'aeem-digital-presence',
        note: 'Shows building, deploying and maintaining a live website for an education organisation.',
      },
    ],
    faqs: [
      {
        question: 'What technologies do you work with?',
        answer:
          'My recent work uses React, TypeScript, Next.js, Vite, Node.js, Express, Supabase, PostgreSQL and Cloudflare Workers. If a different choice suits your product better, I will explain why before you commit to anything.',
      },
      {
        question: 'Can you take over something that is already built?',
        answer:
          'Often, yes. I usually start by assessing what exists, which is covered under Software Consulting, so you can decide what is worth keeping before anything is changed.',
      },
      {
        question: 'Who owns the code?',
        answer:
          'Ownership and access are agreed in writing before work begins, so there is no ambiguity about what you receive.',
      },
      {
        question: 'What happens after launch?',
        answer:
          'I can continue to maintain and improve what I have built, but that is agreed separately rather than assumed.',
      },
    ],
  },
];

export const SERVICE_SLUGS: readonly ServiceSlug[] = SERVICES.map((service) => service.slug);

export function getServiceBySlug(slug: string): Service | undefined {
  return SERVICES.find((service) => service.slug === slug);
}

export const SERVICES_OVERVIEW = {
  title: 'Thoughtful work for ideas that need to move forward.',
  intro:
    'From early product decisions to production software, I help turn business challenges and ideas into practical digital solutions.',
  description:
    'Digital product design, software consulting and software development from Alhaji C.M. Kallon, an independent design engineer in Freetown, Sierra Leone.',
} as const;

/** Situations that map to a starting point, for visitors who are not sure which service they need. */
export const SERVICE_CHOOSER: readonly { situation: string; slug: ServiceSlug }[] = [
  {
    situation: 'I have an idea or a confusing product, and I am not sure what it should be.',
    slug: 'digital-product-design',
  },
  {
    situation: 'I need to make a technical decision or understand a system I already have.',
    slug: 'software-consulting',
  },
  {
    situation: 'I know what I need and want it built, tested and handed over properly.',
    slug: 'software-development',
  },
];
