export interface SkillGroup {
  label: string;
  items: string[];
}

export const skills: SkillGroup[] = [
  {
    label: 'Languages',
    items: ['TypeScript / JavaScript', 'Python', 'SQL', 'Java / Kotlin', 'MATLAB'],
  },
  {
    label: 'Web',
    items: ['React', 'Astro', 'Tailwind CSS', 'FastAPI', 'Django REST Framework'],
  },
  { label: 'Data & ML', items: ['PostgreSQL', 'Redis / Celery', 'scikit-learn', 'pandas'] },
  {
    label: 'Delivery',
    items: ['pytest', 'Playwright', 'Docker', 'GitHub Actions CI/CD', 'Git', 'Agile / Kanban'],
  },
];
