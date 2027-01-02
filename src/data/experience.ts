export interface ExperienceItem {
  id: string;
  company: string;
  role: string;
  location: string;
  /** Keep undefined until exact dates are verified; never publish placeholder dates. */
  period?: string;
  summary: string;
  responsibilities: string[];
  technologies: string[];
}

export const experienceList: ExperienceItem[] = [
  {
    id: 'paklogics',
    company: 'Paklogics',
    role: 'Software Developer / MERN Stack Developer',
    location: 'Faisalabad, Pakistan',
    // TODO(VERIFY): Confirm exact start and end dates, and whether role is current or previous.
    period: undefined,
    summary:
      'Worked in a collaborative software-house team delivering client-facing frontend interfaces and backend API integrations.',
    responsibilities: [
      'Built client-facing frontend interfaces and integrated backend APIs.',
      'Worked with React-based application interfaces across full-stack workflows.',
      'Contributed to authentication-related backend work and common application workflows.',
      // TODO(VERIFY): Refine to 3-5 exact responsibilities performed personally.
    ],
    technologies: ['React', 'Next.js', 'JavaScript', 'TypeScript', 'Node.js', 'Express.js', 'MongoDB'],
  },
];
