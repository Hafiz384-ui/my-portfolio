export interface SocialProfile {
  label: string;
  href: string;
  handle: string;
}

export interface NavItem {
  id: string;
  label: string;
  href: string;
}

export interface AboutHighlight {
  label: string;
  value: string;
}

export interface AboutContent {
  lead: string;
  paragraphs: string[];
  highlights: AboutHighlight[];
}

export interface PersonalInfo {
  wordmark: string;
  name: string;
  role: string;
  eyebrow: string;
  location: string;
  timezone: string;
  positioning: string;
  availabilityLabel?: string;
  email?: string;
  resumePath: string;
  portraitPath: string;
  portraitAlt: string;
  github: SocialProfile;
  linkedin: SocialProfile;
  navItems: NavItem[];
  about: AboutContent;
}

export const personalInfo: PersonalInfo = {
  wordmark: 'ARTAZA.',
  name: 'Hafiz Muhammad Artaza',
  role: 'Full Stack MERN Developer',
  eyebrow: 'FULL STACK DEVELOPER',
  location: 'Faisalabad, Pakistan',
  timezone: 'PKT (UTC+5)',
  positioning:
    'Full Stack Developer building practical web applications with thoughtful interfaces, reliable backend systems and clean integrations.',
  // TODO(VERIFY): Confirm whether an availability label should be shown at launch.
  availabilityLabel: undefined,
  // TODO(VERIFY): Add verified professional email address before Prompt 7.
  email: undefined,
  resumePath: '/resume.pdf',
  portraitPath: '/images/profile/portrait.webp',
  portraitAlt: 'Portrait of Hafiz Muhammad Artaza, Full Stack MERN Developer',
  github: {
    label: 'GitHub',
    href: 'https://github.com/Hafiz384-ui',
    handle: 'Hafiz384-ui',
  },
  linkedin: {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/hafiz-muhammad-artaza-5a3b662a5',
    handle: 'hafiz-muhammad-artaza',
  },
  navItems: [
    { id: 'home', label: 'Home', href: '#home' },
    { id: 'about', label: 'About', href: '#about' },
    { id: 'work', label: 'Work', href: '#work' },
    { id: 'experience', label: 'Experience', href: '#experience' },
    { id: 'skills', label: 'Skills', href: '#skills' },
    { id: 'contact', label: 'Contact', href: '#contact' },
  ],
  about: {
    // Only verified facts from section 2 — no invented dates, metrics, or CGPA.
    lead: 'I am a Full Stack MERN Developer based in Faisalabad, Pakistan, building practical web applications across both frontend interfaces and backend systems.',
    paragraphs: [
      'During my software-house experience at Paklogics, I worked on client-facing frontend interfaces, React-based application workflows, API integration, and authentication-related backend tasks alongside senior team members.',
      'I enjoy working end-to-end — turning clear requirements into maintainable interfaces, dependable REST APIs, and clean third-party integrations, while continuing to strengthen my engineering fundamentals through my BS Computer Science degree at GCUF.',
    ],
    highlights: [
      { label: 'Location', value: 'Faisalabad, Pakistan' },
      { label: 'Focus', value: 'Frontend & Backend (MERN)' },
      // TODO(VERIFY): Confirm exact Paklogics dates and whether role is current or previous.
      { label: 'Experience', value: 'Approx. 1 year — Paklogics' },
      // TODO(VERIFY): Confirm current BSCS status / expected graduation date.
      { label: 'Education', value: 'BS Computer Science, GCUF' },
    ],
  },
};
