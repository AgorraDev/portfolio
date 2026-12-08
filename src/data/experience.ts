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

export const experience: TimelineEntry[] = [];
