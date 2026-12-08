export const site = {
  name: 'Hagen Mensa-Annan',
  role: 'Graduate Software Engineer',
  tagline: 'Full-stack, with an ML background',
  availability: 'UK right to work · Available now',
  locations: ['London', 'Cambridge', 'Norwich', 'Remote'],
  // Draft; WP2 finalises copy. Keep <= 160 characters.
  description:
    'Graduate software engineer building full-stack web apps with an ML background. MSc Computing Science, UEA. UK right to work, available now.',
  email: 'thehagenannan@gmail.com',
  github: 'https://github.com/AgorraDev',
  linkedin: 'https://www.linkedin.com/in/hagen-mensa-annan',
  // Cloudflare Web Analytics token; undefined => no beacon rendered.
  analyticsToken: undefined as string | undefined,
} as const;
