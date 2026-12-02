/*
 * Todo o texto do site (en-US). Valores marcados FICTÍCIO substituem os itens "em aberto" do Figma (01, 09).
 * Os 12 andares ficam em src/shared/floors.ts.
 */
import { FLOORS } from './floors';

export const BRAND = 'Elevate HQ';
export const DOMAIN = 'ebookelevatehq.com';
export const TAGLINE = 'Lobby directory. The building closes when you do.';
/** FICTÍCIO: US$24 pelo kit (01, 09). Manter em sincronia com PRICES em server/checkout.mjs. */
export const PRICE_VALUE = 24;
export const PRICE = `US$${PRICE_VALUE}`;
export const PRICE_CENTS = `US$${PRICE_VALUE.toFixed(2)}`;
export const PRODUCT_SLUG = 'kit';
/** FICTÍCIO: reembolso de 14 dias (01, 09). */
export const REFUND_DAYS = 14;
/** FICTÍCIO: e-mail de suporte (07, rodapé). */
export const CONTACT = `support@${DOMAIN}`;
/** FICTÍCIO: e-mail das telas de demonstração. */
export const DEMO_EMAIL = 'reader@example.com';
/** FICTÍCIO: tamanho do ebook e versão dos arquivos (09, conteúdo em aberto). */
export const EBOOK = {
  title: 'The Ground Floor Method',
  planner: 'The Daily Pass',
  pages: 96,
  weeks: 12,
  passes: 84,
  version: '1.0',
  updated: '2026-11-09',
};

export const ctaLabel = 'Press to go up';
export const ctaPriced = `Press to go up · ${PRICE}`;
export const mockupAlt = `Ebook ${EBOOK.title} and ${EBOOK.planner} planner`;

export const nav = {
  skip: 'Skip to content',
  brand: BRAND,
  links: [
    { href: '/#directory', label: 'Directory' },
    { href: '/#sample', label: 'Sample' },
    { href: '/#fare', label: 'Fare' },
    { href: '/#faq', label: 'FAQ' },
  ],
  library: { href: '/access', label: 'My library' },
  floors: 'Floors',
  close: 'Close',
  choose: 'Choose a floor',
  libraryLine: 'My library · sign in with your purchase email',
};

/** Painel de andares (07, Floor button + Floor indicator). */
export const panel = {
  label: 'Floors',
  indicator: (floor: string) => `Now on floor ${floor}`,
  floorA11y: (label: string, name: string) => `Floor ${label}, ${name}`,
  youAreHere: 'You are here',
};

/** Placa de cabine (07, Capacity plaque). */
export const capacity = { label: 'Capacity', text: '1 person, 15 minutes a day' };

export const hero = {
  title: ['Going up.', 'One floor', 'a day.'],
  body: `A 12-floor method for sleep, energy and deep work. One floor a day takes you to the top in 12 days. The planner gives you seven rides up, ${EBOOK.weeks} weeks in all.`,
  bodyShort: `12 floors, one a day. The planner holds seven rides up, ${EBOOK.weeks} weeks in all.`,
  meta: `${PRICE} · Ebook + planner · Card · ${REFUND_DAYS}-day refund`,
  metaShort: `Ebook + planner · Card · ${REFUND_DAYS}-day refund`,
};

export const cover = {
  floors: '12 floors',
  title: ['The', 'Ground', 'Floor', 'Method'],
  passTitle: 'The Daily Pass',
  floor: 'Floor',
  today: 'Today',
};

export const directory = {
  eyebrow: 'Floor 2',
  title: 'The directory',
  body: 'Twelve floors, from sleep to the year review. Each one is a short chapter and one step you can do in 15 minutes. Pick the floor you are on.',
  listLabel: 'The 12 floors of the ebook',
  pickA11y: (label: string, name: string) => `Floor ${label}, ${name}: pick this floor`,
  cardEyebrow: (label: string) => `Floor ${label} · today`,
  cardTitle: (label: string, name: string) => `Floor ${label} — ${name}`,
  cardNote: 'Three boxes, 15 minutes. Tomorrow, press the next floor.',
  cardCta: 'Start on this floor',
  photoAlt: 'A panel of numbered elevator buttons with braille labels',
};

export const sample = {
  eyebrow: 'Floor 4',
  title: 'Inside the ebook',
  body: 'A real page from the ebook and the matching page of the planner. Read it before you pay.',
  pageLabel: `Sample page from ${EBOOK.title}`,
  chapter: 'Floor 4 — One Habit',
  chapterKicker: 'Chapter 4',
  paragraphs: [
    'Most habit lists fail on the second day, not the first. The first day runs on interest. The second runs on a door: a fixed time and a fixed place where the habit starts without a decision.',
    'So this floor asks for one habit, not five. Pick it, give it a door, and do the smallest version once. Two minutes counts. The planner will ask again tomorrow.',
  ],
  rule: 'If you miss a day, press the same floor again. Nobody counts the gap.',
  pageNumber: 'p. 34',
  passLabel: `Sample page from ${EBOOK.planner} planner`,
  passWeek: 'Week 1 · Day 4',
  passNote: 'Write the door here:',
  cta: 'Download the sample (PDF)',
  photoAlt: 'Hand writing with a pen in an open paper planner',
  /** FICTÍCIO: amostra-modelo gerada por scripts/make-sample.py até existir o PDF real. */
  file: '/samples/elevate-hq-sample.pdf',
};

export const who = {
  eyebrow: 'Floor 7',
  title: 'Who it’s for',
  forTitle: 'For you if',
  for: [
    'You tried apps and planners and stopped after a few weeks.',
    'You have 15 minutes a day, not a free hour.',
    'You want one step for today, not a list of 30 habits.',
    'You work on a screen, for a company or on your own.',
  ],
  photos: {
    morning: 'A cup of tea and an open book on a bed in morning light',
    desk: 'A laptop showing the time on a wooden desk next to a stack of notebooks',
  },
  notTitle: 'Not for you if',
  not: [
    'You want a coach, therapy or medical advice. This is a method, not treatment.',
    'You want streaks, badges and a ranking of wins.',
  ],
};

export const fare = {
  eyebrow: 'Floor 10',
  title: 'The fare',
  tagLabel: 'Fare · one ride, yours to keep',
  tagBody: `Ebook (PDF + EPUB) · ${EBOOK.planner} planner (A4 + Letter) · 12 floors · lifetime updates`,
  tagMeta: `Card via 2thx · USD · ${REFUND_DAYS}-day refund`,
  includedTitle: 'In the download',
  included: [
    `${EBOOK.title}, ${EBOOK.pages} pages, PDF and EPUB`,
    `${EBOOK.planner}: ${EBOOK.weeks} weeks, ${EBOOK.passes} daily passes, A4 and Letter`,
    'One page per floor to print and keep on the desk',
    'Free updates to this edition, same library link',
  ],
  photoAlt: 'An open notebook and pen on a desk beside a laptop and a cup of coffee',
  refundLabel: 'Refund',
  refund: `${REFUND_DAYS} days, no questions. Email ${CONTACT} and we refund the full ${PRICE} to the same card.`,
  noteLabel: 'Notice',
  note: 'Educational content. No promise of results and no medical or psychological advice.',
};

export const faq = {
  eyebrow: 'Floor PH',
  title: 'FAQ',
  note: `Something else? Write to ${CONTACT}. A person answers within two working days.`,
  photoAlt: 'Lit elevator buttons for floors 10 to 15 in a dark cabin',
  items: [
    {
      q: 'What do I get, exactly?',
      a: `${EBOOK.title} as PDF and EPUB (${EBOOK.pages} pages, 12 floors) and ${EBOOK.planner}, a ${EBOOK.weeks}-week planner to print in A4 or Letter. One payment of ${PRICE}, no subscription.`,
    },
    {
      q: 'What if I fall behind a few days?',
      a: 'Press the floor you are on. The planner has no dates, so a missed day is just a pause. Nobody counts the gap.',
    },
    {
      q: 'Do I have to start on the ground floor?',
      a: 'No. Read the directory, pick the floor that matches where you are, and start there. Sleep is the ground floor because it holds up the rest, not because it comes first for everyone.',
    },
    {
      q: 'Is this a printed book?',
      a: 'No. Everything is digital. The planner is made to print at home, one page a day or a week at a time.',
    },
    {
      q: 'How do I get the files?',
      a: 'Right after you pay, the confirmation page sends you to your library, and the same link goes to the email you paid with.',
    },
    {
      q: 'Is this medical advice?',
      a: 'No. The floors on sleep and energy are habits and routines, not treatment. For health questions, talk to a professional.',
    },
  ],
};

export const footer = {
  groups: [
    {
      title: 'Floors',
      links: [
        { href: '/#directory', label: 'Directory' },
        { href: '/#sample', label: 'Sample page' },
        { href: '/#who', label: 'Who it’s for' },
        { href: '/#fare', label: 'Fare' },
        { href: '/#faq', label: 'FAQ' },
      ],
    },
    {
      title: 'Help',
      links: [
        { href: '/access', label: 'My library' },
        { href: '/refund', label: `Refund policy (${REFUND_DAYS} days)` },
      ],
    },
    {
      title: 'Legal',
      links: [
        { href: '/terms', label: 'Terms' },
        { href: '/privacy', label: 'Privacy' },
        { href: '/cookies', label: 'Cookies' },
      ],
    },
  ],
  bottom: 'Payments processed by 2thx · Card only · Prices in USD · © 2026 Elevate HQ',
};

export const stickyBar = { cta: ctaPriced, floorA11y: (f: string) => `Now on floor ${f}` };

export const checkout = {
  back: 'Back to the lobby',
  orderTitle: 'Your ride',
  product: `${EBOOK.title} + ${EBOOK.planner}`,
  productMeta: `Ebook PDF + EPUB · Planner A4 + Letter · ${EBOOK.weeks} weeks`,
  subtotal: 'Subtotal',
  tax: 'Tax',
  total: 'Total due today',
  totalValue: `USD ${PRICE_CENTS}`,
  zero: 'US$0.00',
  oneTime: `One payment. No subscription. ${REFUND_DAYS}-day refund.`,
  summaryToggle: `Order: ${EBOOK.title} + planner · ${PRICE_CENTS}`,
  title: 'Pay with card',
  body: 'Next you type your card on the secure 2thx page. Your receipt and library link go to the email you enter there.',
  stepsTitle: 'The ride',
  steps: ['Pay on the 2thx card page', 'Come back to your confirmation', 'Download the ebook and the planner'],
  pay: `Pay ${PRICE_CENTS}`,
  retry: `Try again · ${PRICE_CENTS}`,
  processing: 'Processing…',
  processingNote: 'Opening the secure 2thx card page. Don’t close this tab.',
  declined: {
    title: 'Your card was declined. Nothing was charged.',
    body: 'Your order is kept. Try another card or call your bank.',
  },
  network: {
    title: 'We could not reach the payment server. You were not charged twice.',
    body: 'Check your connection and press again.',
  },
  checkLibrary: 'Paid already? Check your library first',
  secure: 'Payments processed by 2thx',
  legal: [
    { href: '/terms', label: 'Terms' },
    { href: '/privacy', label: 'Privacy' },
  ],
};

export const thanks = {
  eyebrow: (ref: string) => `Ticket ${ref}`,
  title: ['Doors open.', 'You’re in.'],
  body: 'We sent the receipt and your library link to the email you paid with. Start with the directory and press the floor you are on.',
  library: 'Open my library',
  note: `No email in five minutes? Check spam, or open the library with your purchase email at ${DOMAIN}/access.`,
  receipt: 'Ride ticket',
  rows: (refundUntil: string) => [
    { key: 'Item', value: `${EBOOK.title} + ${EBOOK.planner}` },
    { key: 'Paid', value: `USD ${PRICE_CENTS} · card` },
    { key: 'Refund', value: `Until ${refundUntil}` },
    { key: 'Updates', value: 'Free, same library link' },
  ],
  none: {
    eyebrow: 'No ticket',
    title: ['No ride', 'on this ticket.'],
    body: 'This page confirms a purchase, and we couldn’t find one in this link. If you paid, your library has the files; it opens with the email you used at checkout.',
    library: 'Open my library',
    home: 'Back to the lobby',
  },
};

export type LibraryFile = { id: string; kind: string; name: string; size: string };

export const access = {
  signIn: {
    eyebrow: 'My library',
    title: ['Your floor', 'is waiting.'],
    body: 'Enter the email you used at checkout. We send a one-time link that works for 30 minutes. No password.',
    label: 'Email used at checkout',
    placeholder: 'you@example.com',
    hint: 'We send your access link here.',
    error: 'Enter a full email, like name@domain.com.',
    submit: 'Send my access link',
    sending: 'Sending…',
    lost: `Lost access to that email? Write to ${CONTACT} with your order number.`,
  },
  sent: {
    eyebrow: 'Check your inbox',
    title: ['Link sent.'],
    body: (email: string) =>
      `If ${email} bought from us, an access link is on its way. It works for 30 minutes, on any device.`,
    demo: 'Open the demo library',
    other: 'Use another email',
  },
  expired: {
    eyebrow: 'Link expired',
    title: ['This door', 'closed.'],
    body: 'Access links work for 30 minutes. Ask for a new one; it takes a few seconds.',
    cta: 'Send a new link',
  },
  empty: {
    eyebrow: 'Empty library',
    title: ['No files', 'on this email.'],
    body: `We found no purchase for this address. Sign in with the email you used at checkout, or write to ${CONTACT}.`,
    cta: 'Try another email',
  },
  library: {
    eyebrow: (email: string) => `My library · ${email}`,
    title: 'Two files. One floor a day.',
    versionLine: (email: string) => `v${EBOOK.version} · updated ${EBOOK.updated} · for ${email}`,
    files: [
      { id: 'pdf', kind: 'Ebook · PDF', name: `${EBOOK.title}.pdf`, size: '18 MB' },
      { id: 'epub', kind: 'Ebook · EPUB', name: `${EBOOK.title}.epub`, size: '6 MB' },
      { id: 'a4', kind: 'Planner · A4', name: `${EBOOK.planner} — A4.pdf`, size: '4 MB' },
      { id: 'letter', kind: 'Planner · Letter', name: `${EBOOK.planner} — Letter.pdf`, size: '4 MB' },
    ] satisfies LibraryFile[],
    startTitle: 'Where to start',
    start: 'Open the directory on page 4, pick the floor you are on and print that week of the planner.',
    download: 'Download',
    downloadA11y: (name: string) => `Download ${name}`,
    starting: 'Starting…',
    done: 'Downloaded',
    retry: 'Try again',
    failNote: `That file didn’t start. Try again, or write to ${CONTACT} and we’ll send it directly.`,
    signOut: 'Sign out',
  },
};

export const notFound = {
  eyebrow: 'Floor 404',
  title: 'Wrong floor.',
  body: 'This floor isn’t in the building. The directory still works.',
  home: 'Back to the lobby',
  nearest: (route: string) => ['Did you mean', route, '?'] as const,
  routes: {
    '/': 'Lobby',
    '/access': 'My library',
    '/checkout': 'Checkout',
    '/terms': 'Terms',
    '/privacy': 'Privacy',
    '/refund': 'Refund policy',
    '/cookies': 'Cookies',
  } as Record<string, string>,
  directoryTitle: 'Directory',
};

type LegalDoc = { eyebrow: string; title: string; updated: string; sections: { h: string; p: string }[] };

/** FICTÍCIO: textos legais com tom final, a revisar com o jurídico antes de publicar (09). */
const UPDATED = 'Last updated 9 November 2026';

export const legal: Record<string, LegalDoc> = {
  '/terms': {
    eyebrow: 'Terms',
    title: 'Terms of sale and use',
    updated: UPDATED,
    sections: [
      {
        h: 'What you are buying',
        p: `A digital kit: ${EBOOK.title} (PDF and EPUB) and ${EBOOK.planner} planner (PDF, A4 and Letter), for a one-time ${PRICE} in US dollars, with free updates to this edition.`,
      },
      {
        h: 'Personal license',
        p: 'Print it, use it every day and keep it on every device you own. Please don’t resell it or share the files publicly.',
      },
      {
        h: 'No promise of results',
        p: `The kit is educational content. It makes no promise of results and is not medical or psychological advice. The ${FLOORS.length} floors describe habits and routines, not treatment.`,
      },
      {
        h: 'Payment',
        p: 'Payments are processed by 2thx in US dollars, by card only. We never receive or store your card number.',
      },
      { h: 'Contact', p: `Questions about an order: ${CONTACT}.` },
    ],
  },
  '/privacy': {
    eyebrow: 'Privacy',
    title: 'Privacy policy',
    updated: UPDATED,
    sections: [
      {
        h: 'What we collect',
        p: 'Your email and your order, to deliver the files and send the receipt. Card details stay with our payment processor, 2thx.',
      },
      {
        h: 'Analytics',
        p: 'We count a few events (button pressed, floor jumped, checkout started and finished) without third-party cookies.',
      },
      { h: 'Your choices', p: `Ask for a copy of your data, or for it to be deleted, at ${CONTACT}.` },
    ],
  },
  '/refund': {
    eyebrow: 'Refund policy',
    title: `${REFUND_DAYS}-day refund, no questions`,
    updated: UPDATED,
    sections: [
      {
        h: 'How it works',
        p: `Write to ${CONTACT} within ${REFUND_DAYS} days of buying, from the email you used at checkout, with your order number (it starts with EL-).`,
      },
      {
        h: 'What happens next',
        p: `We refund the full ${PRICE} to the same card, through 2thx. Banks usually show it within 5 to 10 business days.`,
      },
    ],
  },
  '/cookies': {
    eyebrow: 'Cookies',
    title: 'Cookies',
    updated: UPDATED,
    sections: [
      {
        h: 'What we store',
        p: 'Only what keeps you signed in to your library, in your own browser. No advertising cookies and no third-party trackers.',
      },
      {
        h: 'Turning it off',
        p: 'Clear your browser storage at any time. You can sign in again with your purchase email.',
      },
    ],
  },
};
