export const site = {
  name: 'Ollie Troward',
  headline: 'I still read the code.',
  description:
    'Ollie Troward looks after engineering teams and the people who lead them, and still reads the code. Writing on teams, good habits at scale, and taking old games apart.',
  links: {
    linkedin: 'https://www.linkedin.com/in/ollie-troward',
    github: 'https://github.com/ollie-troward',
    linktree: 'https://linktr.ee/troward',
    rss: '/writing/rss.xml',
  },
} as const;

export const nav = [
  { href: '/writing', label: '/writing' },
  { href: '/about', label: '/about' },
] as const;
