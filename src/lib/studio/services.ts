import type { Question, Service } from "./types";

/** Asked on every service page, after the service's own questions. */
export const COMMON_QUESTIONS: Question[] = [
  {
    question: "What does it cost?",
    answer: "[Price range to be confirmed.] You will see a fixed scope and price before any work starts."
  },
  {
    question: "How long does it take?",
    answer: "[Typical timeline to be confirmed.] It depends mostly on how many pages or steps are involved."
  }
];

export const SERVICES: Service[] = [
  {
    slug: "websites",
    name: "Websites",
    headline: {
      plain: "Websites that",
      highlight: "earn their place"
    },
    cardLine: "A site that explains you well and brings enquiries.",
    lead: "Clear, fast websites that explain what you do and make the next step easy.",
    problemLine: "People visit our website but never get in touch.",
    deliverables: [
      {
        title: "Structure and words",
        text: "Pages planned around what your customers ask first."
      },
      {
        title: "Design",
        text: "A look made for your business, on every screen size."
      },
      {
        title: "Build",
        text: "Fast pages that you can edit yourself."
      },
      {
        title: "Search basics",
        text: "Titles, descriptions and page data set up before launch."
      }
    ],
    signs: [
      "You explain your business better than your website does.",
      "You avoid sending people the link.",
      "Changing one sentence means calling someone."
    ],
    faq: [
      {
        question: "Can we edit it ourselves?",
        answer: "Yes. You get a simple editor for text, images and new pages."
      },
      {
        question: "Can you keep our current brand?",
        answer: "Yes. We can work with your logo, colours and fonts, or improve them if you want that."
      }
    ],
    relatedProjectSlug: "corner-cafe"
  },
  {
    slug: "apps",
    name: "Apps",
    headline: {
      plain: "Apps people",
      highlight: "keep using"
    },
    cardLine: "Web and mobile tools your team or customers use daily.",
    lead: "Web and mobile apps for customers, for your team, or for both.",
    problemLine: "Our team runs on chats and phone calls.",
    deliverables: [
      {
        title: "A first version",
        text: "The smallest useful app, defined with you."
      },
      {
        title: "Design and testing",
        text: "Screens you can click through before anything is built."
      },
      {
        title: "Build",
        text: "Web, iOS and Android, depending on who will use it."
      },
      {
        title: "Care",
        text: "Updates and fixes after launch."
      }
    ],
    signs: [
      "Your team shares passwords to one spreadsheet.",
      "Customers call to ask what they could check themselves.",
      "You have an app idea and no clear first step."
    ],
    faq: [
      {
        question: "Do we need a mobile app or a web app?",
        answer: "Often a web app is enough. We suggest a mobile app when people need it offline, or many times a day."
      },
      {
        question: "Can it connect to our other tools?",
        answer: "Usually, if those tools allow connections. We check this before we agree on the scope."
      }
    ],
    relatedProjectSlug: "route-desk"
  },
  {
    slug: "automation",
    name: "Automation",
    headline: {
      plain: "Automation that",
      highlight: "saves your evening"
    },
    cardLine: "Let your tools pass work along by themselves.",
    lead: "We connect the tools you already use, so nobody copies and pastes between them.",
    problemLine: "We copy the same details into three places.",
    deliverables: [
      {
        title: "A map of the work",
        text: "Every step written down, including the ones nobody talks about."
      },
      {
        title: "Connections",
        text: "Orders, messages, stock and invoices passing between tools."
      },
      {
        title: "Alerts",
        text: "A message when something needs a person."
      },
      {
        title: "Plain instructions",
        text: "So your team knows what happens and when."
      }
    ],
    signs: [
      "Someone types the same order twice.",
      "Things get missed when one person is away.",
      "Reports are put together by hand."
    ],
    faq: [
      {
        question: "Do we have to change our tools?",
        answer: "Not usually. We start with what you have, and replace a tool only when it blocks the work."
      },
      {
        question: "What if something breaks?",
        answer: "The system tells you, and the work can still be done by hand until it is fixed."
      }
    ],
    relatedProjectSlug: "corner-cafe"
  },
  {
    slug: "seo",
    name: "SEO",
    headline: {
      plain: "SEO that gets you",
      highlight: "found"
    },
    cardLine: "Get found when people search for what you do.",
    lead: "Pages that search engines and AI answers can read, and that people want to click.",
    problemLine: "People search for what we do and find someone else.",
    deliverables: [
      {
        title: "Search review",
        text: "What people search for, and what they find today."
      },
      {
        title: "Technical fixes",
        text: "Speed, structure and page data."
      },
      {
        title: "Useful pages",
        text: "Pages that answer the questions your customers ask."
      },
      {
        title: "Simple reports",
        text: "What changed and what comes next."
      }
    ],
    signs: [
      "You only show up when people search your exact name.",
      "Your best service has no page of its own.",
      "Nobody has looked at search since launch."
    ],
    faq: [
      {
        question: "Can you promise first place?",
        answer: "No, and nobody honestly can. We can improve what search engines see and show you the changes."
      },
      {
        question: "Does this help with AI answers?",
        answer: "It can. Clear pages with good structure are easier for AI tools to read and quote."
      }
    ],
    relatedProjectSlug: "studio-oak"
  },
  {
    slug: "social-media",
    name: "Social media",
    headline: {
      plain: "Social media with",
      highlight: "something to say"
    },
    cardLine: "Steady posts that sound like you.",
    lead: "A steady plan, designed posts and words that sound like your business.",
    problemLine: "We post when we remember to.",
    deliverables: [
      {
        title: "A monthly plan",
        text: "Topics tied to what you sell and what people ask."
      },
      {
        title: "Designed posts",
        text: "A consistent look made for your brand."
      },
      {
        title: "Writing",
        text: "Captions in your voice, ready for your approval."
      },
      {
        title: "Review",
        text: "What people responded to, and what to try next."
      }
    ],
    signs: [
      "Your last post was months ago.",
      "Every post looks like a different company.",
      "You have a lot to show and no time to show it."
    ],
    faq: [
      {
        question: "Do you post for us?",
        answer: "We can post for you, or hand over everything ready to post."
      },
      {
        question: "Which platforms should we use?",
        answer: "Usually one or two, where your customers already are."
      }
    ],
    relatedProjectSlug: "corner-cafe"
  },
  {
    slug: "audit-and-rebuild",
    name: "Audit and rebuild",
    headline: {
      plain: "Keep what works.",
      highlight: "Rebuild the rest"
    },
    cardLine: "Find what is broken, then fix it properly.",
    lead: "We check your current website, show you what is holding it back, and rebuild it if it is worth it.",
    problemLine: "Our website is old and nobody wants to touch it.",
    deliverables: [
      {
        title: "Website check",
        text: "Speed, search, clarity and enquiries, page by page."
      },
      {
        title: "A plain report",
        text: "What to fix first, and what can wait."
      },
      {
        title: "Rebuild",
        text: "New design and code. Good content stays."
      },
      {
        title: "Safe move",
        text: "Old links lead to the right new pages."
      }
    ],
    signs: [
      "The site is slow on a phone.",
      "You are not sure if enquiries reach you.",
      "Nobody knows how to update it."
    ],
    faq: [
      {
        question: "Can we get only the audit?",
        answer: "Yes. The report is yours, and you can take it to anyone."
      },
      {
        question: "Will we lose our search position?",
        answer: "A move always carries some risk. We keep good content and point old links to new pages to keep it low."
      }
    ],
    relatedProjectSlug: "studio-oak"
  }
];

export function getService(slug: string) {
  return SERVICES.find((service) => service.slug === slug);
}

/** The service after this one, wrapping back to the first. */
export function getNextService(slug: string) {
  const index = SERVICES.findIndex((service) => service.slug === slug);
  return SERVICES[(index + 1) % SERVICES.length];
}

const GENERAL_TOPICS = new Set([
  "Do we have to change our tools?",
  "Do we need a mobile app or a web app?",
  "Can we get only the audit?",
  "Do you post for us?",
]);

/** Questions that make sense without knowing the service, for the overview page. */
export const GENERAL_QUESTIONS: Question[] = [
  ...SERVICES.flatMap((service) => service.faq).filter((item) =>
    GENERAL_TOPICS.has(item.question)
  ),
  ...COMMON_QUESTIONS,
];
