export const site = {
  name: 'Hagen Mensa-Annan',
  role: 'Graduate Software Engineer',
  tagline: 'Full-stack, with an ML background',
  availability: 'UK right to work · Available now',
  locations: ['London', 'Cambridge', 'Norwich', 'Remote'],
  // Keep <= 160 characters.
  description:
    'Graduate software engineer, MSc Computing Science at UEA. Full-stack web and ML work, including a live Stripe store and a traceable anomaly detection platform.',
  // One-line Psychology -> CS hook shown in the hero.
  hook: 'Psychology graduate turned software engineer. I build systems whose decisions people can trust.',
  // Second hero line: the human-behaviour angle.
  hookDetail:
    'Studying how people think and behave taught me to design for the way people actually use software.',
  // Short proof row under the hero lead. Only facts already shown elsewhere on the page.
  proof: [
    'MSc Computing Science (Distinction), UEA',
    'Live Stripe store',
    '700+ automated tests',
  ] as string[],
  // About section paragraphs.
  about: [
    'I started in Psychology, studying how people think, decide and behave, and learning to question data before believing it. Both came with me into an MSc in computing. I design for how people really use a system, and I make its decisions explainable: in my dissertation platform, every row carries a trace ID, so an operator can see why and when the system flagged it.',
    "I've worked in teams on several university group projects, most recently comparing image-classification models in MATLAB. Alongside my studies I run a live web store and do freelance web work.",
  ] as string[],
  email: 'thehagenannan@gmail.com',
  github: 'https://github.com/AgorraDev',
  linkedin: 'https://www.linkedin.com/in/hagen-mensa-annan',
  // Cloudflare Web Analytics token; undefined => no beacon rendered.
  analyticsToken: undefined as string | undefined,
} as const;
