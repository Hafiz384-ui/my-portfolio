export type ProjectGroup = 'independent' | 'professional';

export type ProjectStatus =
  | 'Live Demo'
  | 'In Progress'
  | 'Private Client Project'
  | 'Selected Professional Work';

export interface ProjectItem {
  id: string;
  name: string;
  group: ProjectGroup;
  category: string;
  description: string;
  role: string;
  stack: string[];
  status: ProjectStatus;
  image?: string;
  imageAlt?: string;
  video?: string;
  videoPoster?: string;
  liveUrl?: string;
  repoUrl?: string;
  note?: string;
}

/**
 * Independent projects are listed first so recruiters can open and inspect them.
 * Professional/client projects follow with honest visibility labels.
 */
export const independentProjects: ProjectItem[] = [
  {
    id: 'online-banking-system',
    name: 'Online Banking System',
    group: 'independent',
    category: 'Full Stack Web App',
    description:
      'A MERN banking demo featuring JWT authentication, MongoDB Atlas persistence, and Gmail OAuth2 email workflows.',
    role: 'Solo Developer',
    stack: ['MongoDB', 'Express.js', 'React', 'Node.js', 'JWT', 'OAuth 2.0'],
    status: 'Live Demo',
    // TODO(VERIFY): Add real screenshot at public/images/projects/banking-cover.webp
    // and verify backend deployment status before final publish.
    liveUrl: 'https://frontend-ledger-tau.vercel.app/login',
    // TODO(VERIFY): Add public GitHub repository URL if available.
    repoUrl: undefined,
    note: 'Learning/demo project — not intended for real-money transactions.',
  },
  {
    id: 'ecommerce-application',
    name: 'E-Commerce Application',
    group: 'independent',
    category: 'Full Stack Commerce',
    description:
      'Full-stack storefront with React, TypeScript, Vite, Zustand state management, Express API, MongoDB/Mongoose, Cloudinary uploads, Nodemailer, validation, and Stripe test integration.',
    role: 'Solo Developer',
    stack: [
      'React',
      'TypeScript',
      'Vite',
      'Tailwind CSS',
      'Zustand',
      'Express.js',
      'MongoDB',
      'Cloudinary',
      'Stripe (Test)',
    ],
    status: 'Live Demo',
    // TODO(VERIFY): Add real screenshot at public/images/projects/ecommerce-cover.webp
    // and verify current availability of the live deployment.
    liveUrl: 'https://ecommerce-frontend-ysuy.vercel.app',
    // TODO(VERIFY): Add public GitHub repository URL if available.
    repoUrl: undefined,
    note: 'Payment integration runs in Stripe test mode.',
  },
  {
    id: 'nabzora',
    name: 'NABZORA',
    group: 'independent',
    category: 'Final Year Project',
    description:
      'Blood donation application built with a planned React Native client and FastAPI backend powered by LangGraph, RAG, and PostgreSQL.',
    role: 'Final Year Project Developer',
    stack: ['React Native', 'FastAPI', 'LangGraph', 'RAG', 'PostgreSQL'],
    status: 'In Progress',
    // TODO(VERIFY): Confirm whether NABZORA is ready to showcase and separate
    // implemented features from planned features.
    note: 'In progress — features are actively being developed.',
  },
];

export const professionalProjects: ProjectItem[] = [
  {
    id: 'credisync',
    name: 'CrediSync',
    group: 'professional',
    category: 'Healthcare Credentialing Platform',
    description: 'Healthcare credentialing platform developed in a software-house environment.',
    role: 'Frontend & API Integration',
    // TODO(VERIFY): Confirm permission to mention, exact personal contribution, and stack.
    stack: [],
    status: 'Private Client Project',
  },
  {
    id: 'aiofetch',
    name: 'AioFetch',
    group: 'professional',
    category: 'AI Platform & Admin Dashboards',
    description:
      'AI platform and admin dashboard interfaces built with Next.js, TypeScript, React, Axios, Zustand, Tailwind CSS, and Zod.',
    role: 'Frontend & API Integration',
    // TODO(VERIFY): Confirm permission to mention and exact personal contribution.
    stack: ['Next.js', 'TypeScript', 'React', 'Axios', 'Zustand', 'Tailwind CSS', 'Zod'],
    status: 'Private Client Project',
  },
  {
    id: 'asteryx',
    name: 'Asteryx',
    group: 'professional',
    category: 'Application Dashboards',
    description: 'Dashboard and application screens developed as part of collaborative client delivery.',
    role: 'Frontend Development',
    // TODO(VERIFY): Confirm permission to mention, exact product purpose, contribution, and stack.
    stack: [],
    status: 'Private Client Project',
  },
  {
    id: 'vinony-ai',
    name: 'Vinony AI',
    group: 'professional',
    category: 'AI Platform',
    description: 'AI platform interfaces built within a collaborative engineering team.',
    role: 'Frontend Development',
    // TODO(VERIFY): Confirm permission to mention, exact product purpose, contribution, and stack.
    stack: [],
    status: 'Private Client Project',
  },
];

export const allProjects: ProjectItem[] = [...independentProjects, ...professionalProjects];
