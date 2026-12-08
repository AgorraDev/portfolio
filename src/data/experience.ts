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
}

export const experience: TimelineEntry[] = [
  {
    kind: 'work',
    title: 'Freelance Web Developer',
    org: 'Self-employed',
    start: 'Jan 2026',
    end: 'Present',
    summary: 'Websites for small-business clients, from first interview to hosting.',
    bullets: [
      '2 clients, one on an ongoing maintenance contract.',
      'Built Astro sites end to end: client interviews, Figma mockups, build and hosting.',
      'WordPress performance work: PageSpeed (mobile) 17 → 95.',
    ],
  },
  {
    kind: 'work',
    title: 'Duty Manager',
    org: 'Highball Climbing Centre',
    start: 'Dec 2024',
    end: 'Present',
    summary:
      'Owned live operations, resolved payment-system incidents and fixed root causes, and wrote the SOP documentation.',
  },
  {
    kind: 'education',
    title: 'MSc Computing Science',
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
    title: 'Santander "Do It!" grant',
    org: 'Santander',
    start: '',
    end: '',
    summary: '£2,000.',
  },
  {
    kind: 'award',
    title: 'Edward & Ivy-Rose Hood Scholarship',
    org: 'University of East Anglia',
    start: '',
    end: '',
  },
];
