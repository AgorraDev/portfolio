export type TimelineKind = 'work' | 'education' | 'award';

export interface TimelineEntry {
  kind: TimelineKind;
  title: string;
  org: string;
  start: string;
  end: string | 'Present';
  summary?: string;
  /** Up to ~3 short bullet points under the summary. */
  bullets?: string[];
  detail?: string[];
  /** Optional links shown under the entry, e.g. a live client site. */
  links?: { href: string; label: string }[];
  /** Short muted note after the links. */
  linkNote?: string;
}

export const experience: TimelineEntry[] = [
  {
    kind: 'work',
    title: 'Freelance Web Developer',
    org: 'Self-employed',
    start: 'Jan 2026',
    end: 'Present',
    summary: 'Client websites in Astro and WordPress.',
    bullets: [
      'Two clients so far, one on an ongoing maintenance contract.',
      'Took each site from client interviews and Figma mockups through to build and hosting.',
      'WordPress performance work: raised the mobile PageSpeed score from 17 to 95.',
    ],
    links: [{ href: 'https://www.norfolksnowsports.com', label: 'Norfolk Snowsports Club' }],
    linkNote: 'Client reference available',
  },
  {
    kind: 'work',
    title: 'Duty Manager',
    org: 'Highball Climbing Centre',
    start: 'Dec 2024',
    end: 'Present',
    summary:
      "Running day-to-day operations on shift. When the payment system has gone wrong I've fixed the cause, not just the symptom, and I wrote the SOP documentation.",
    bullets: [
      'Proposed a management restructure that led to three new full-time management roles replacing the old hierarchy.',
    ],
  },
  {
    kind: 'education',
    title: 'MSc Computing Science (Distinction)',
    org: 'University of East Anglia',
    start: 'Sept 2025',
    end: 'Sept 2026',
    summary: 'Dissertation: a traceable anomaly detection platform for energy time series.',
  },
  {
    kind: 'education',
    title: 'BSc Psychology (2:1)',
    org: 'University of East Anglia',
    start: 'Sept 2021',
    end: 'Jun 2024',
    summary: 'Research methods and data analysis.',
  },
  {
    kind: 'award',
    title: '"Do It!" grant',
    org: 'Santander',
    start: '',
    end: '',
    summary:
      '£2,000 business grant from UEA Enterprise, for upcycling discarded festival equipment into bags.',
  },
  {
    kind: 'award',
    title: 'Edward & Ivy-Rose Hood Scholarship',
    org: 'University of East Anglia',
    start: '',
    end: '',
    summary: 'Competitive scholarship awarded in support of my MSc.',
  },
];
