import { getCollection, type CollectionEntry } from 'astro:content';

export type Project = CollectionEntry<'projects'>;

/** Published projects (drafts excluded), sorted by `order` ascending. */
export async function getProjects(): Promise<Project[]> {
  const entries = await getCollection('projects', (p) => !p.data.draft);
  return entries.sort((a, b) => a.data.order - b.data.order);
}

export const hasCaseStudy = (p: Project): boolean => p.data.caseStudy;
