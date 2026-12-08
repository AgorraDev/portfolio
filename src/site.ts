export const site = {
  name: 'Hagen Mensa-Annan',
  role: 'Graduate Software Engineer',
  tagline: 'Full-stack, with an ML background',
  availability: 'UK right to work · Available now',
  locations: ['London', 'Cambridge', 'Norwich', 'Remote'],
  // Keep <= 160 characters.
  description:
    'Graduate software engineer (MSc Computing Science, UEA) building full-stack web apps and ML tools. Live Stripe store, tested ML platform. Available now.',
  // One-line Psychology -> CS hook shown in the hero.
  hook: 'Psychology graduate turned software engineer: I build systems whose decisions people can trace and trust.',
  // About section paragraphs.
  about: [
    'I started in Psychology, where I learned research methods and how to question data before believing it. I moved into computing with an MSc, and that habit shows up in my work: my dissertation platform gives every row a trace ID, so an operator can see why and when the system flagged it.',
    'I have worked in teams on several university group projects, including a computer vision module where we built image-classification models in MATLAB. Outside study I run a live web store and take on freelance web work.',
  ] as string[],
  email: 'thehagenannan@gmail.com',
  github: 'https://github.com/AgorraDev',
  linkedin: 'https://www.linkedin.com/in/hagen-mensa-annan',
  // Cloudflare Web Analytics token; undefined => no beacon rendered.
  analyticsToken: undefined as string | undefined,
} as const;
