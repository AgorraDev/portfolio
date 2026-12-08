export interface SkillGroup {
  label: string;
  items: string[];
}

export const skills: SkillGroup[] = [
  { label: 'Languages', items: ['TypeScript / JavaScript', 'Python', 'SQL', 'Java / Kotlin'] },
  { label: 'Frontend', items: ['React', 'Astro', 'Tailwind CSS'] },
  {
    label: 'Backend & data',
    items: ['FastAPI', 'Django REST Framework', 'PostgreSQL', 'Redis / Celery'],
  },
  { label: 'Machine learning', items: ['scikit-learn', 'pandas', 'NumPy'] },
  {
    label: 'Quality & delivery',
    items: ['pytest', 'Playwright', 'Docker', 'GitHub Actions CI/CD', 'Cloudflare', 'Fly.io'],
  },
  { label: 'Ways of working', items: ['Git', 'Agile / Kanban', 'Figma'] },
];
