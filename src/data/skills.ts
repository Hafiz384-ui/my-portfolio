export interface SkillGroup {
  id: string;
  title: string;
  description: string;
  items: string[];
}

export const marqueeTechnologies: string[] = [
  'React',
  'TypeScript',
  'Next.js',
  'Node.js',
  'Express.js',
  'MongoDB',
  'PostgreSQL',
  'FastAPI',
  'Python',
  'Tailwind CSS',
  'Zustand',
  'TanStack Query',
];

export const skillGroups: SkillGroup[] = [
  {
    id: 'frontend',
    title: 'Frontend Engineering',
    description: 'Accessible, responsive interfaces and component architecture.',
    items: [
      'JavaScript',
      'TypeScript',
      'React',
      'Next.js',
      'React Native',
      'HTML',
      'CSS',
      'Tailwind CSS',
      'shadcn/ui',
    ],
  },
  {
    id: 'state-data',
    title: 'State, Data & Forms',
    description: 'Predictable client state, server caching, and schema validation.',
    items: ['Zustand', 'TanStack Query', 'React Context', 'Zod', 'Yup'],
  },
  {
    id: 'backend',
    title: 'Backend Development',
    description: 'REST APIs, authentication flows, and server-side workflows.',
    items: ['Node.js', 'Express.js', 'Python', 'FastAPI', 'REST APIs', 'JWT Authentication', 'Socket.IO'],
  },
  {
    id: 'databases',
    title: 'Databases & Storage',
    description: 'Relational and document data modelling.',
    items: ['MongoDB', 'Mongoose', 'PostgreSQL'],
  },
  {
    id: 'integrations-tools',
    title: 'APIs, Integrations & Tools',
    description: 'Everyday tooling and third-party service integrations.',
    items: ['Git & GitHub', 'Postman', 'Cloudinary', 'Multer', 'Nodemailer', 'OAuth 2.0', 'Stripe (Test Mode)'],
  },
];
