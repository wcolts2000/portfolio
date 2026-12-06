// All site copy lives in this file. Edit text here, not in the components.

import connectOurKidsImg from './assets/img/connectourkids.jpg';
import hurryUpPrintImg from './assets/img/hurryupprint.jpg';
import blogImg from './assets/img/blog.jpg';

export const profile = {
  name: 'Sean Pheneger',
  title: 'Full-Stack Software Engineer',
  location: 'Reno, NV',
  github: 'https://github.com/wcolts2000',
  linkedin: 'https://www.linkedin.com/in/sean-pheneger/',
};

export const hero = {
  lead: 'I build and support web and mobile applications, the backend services behind them, and the cloud infrastructure they run on.',
  body: 'I have nearly seven years of professional experience with Angular, TypeScript, Node.js, Ionic/Capacitor, AWS, and Docker. I take features from design discussions through testing, deployment, and production support.',
  facts: [
    { label: 'Experience', value: 'Nearly 7 years, professional' },
    { label: 'Platforms', value: 'Web, iOS, Android' },
    { label: 'Core stack', value: 'Angular · Node.js · Capacitor · AWS' },
    { label: 'Location', value: 'Reno, NV' },
  ],
};

export type FocusArea = { title: string; body: string; items: string[] };

export const focusAreas: FocusArea[] = [
  {
    title: 'Web and mobile applications',
    body: 'Angular and Ionic/Capacitor apps that ship to the web, iOS, and Android from one codebase.',
    items: [
      'Native builds and app store submissions',
      'Push notifications and deep linking',
      'Platform-specific bugs and compatibility issues',
      'Offline-capable progressive web apps',
      'Server-side rendering with Angular Universal',
    ],
  },
  {
    title: 'Backend and data',
    body: 'Node.js and NestJS services, the APIs that apps talk to, and the data those services own.',
    items: [
      'REST and GraphQL APIs, with TypeORM on the data layer',
      'Authentication and authorization with AWS Cognito',
      'Schema changes and production data migrations',
      'Offline-first sync with RxDB and MongoDB',
      'Strapi headless CMS, including custom plugins',
    ],
  },
  {
    title: 'Cloud infrastructure and DevOps',
    body: 'The servers, containers, and pipelines that get code to production and keep it running.',
    items: [
      'Linux EC2, S3, CloudFront, ECR, Cognito, and SES',
      'Dockerfiles, Docker networks, and Docker Compose',
      'Nginx reverse proxies and TLS certificates',
      'Bitbucket Pipelines deployments',
    ],
  },
  {
    title: 'AI in applications',
    body: 'Language model features inside production apps, and AI tools in my own development workflow.',
    items: [
      'OpenAI, Anthropic Claude, and AWS Bedrock APIs',
      'Structured AI responses that the app can validate',
      'Voice-to-task processing',
      'Claude Code with repository-level CLAUDE.md files',
    ],
  },
];

export const lifecycle = [
  {
    step: 'Plan',
    body: 'Work with engineering leads on architecture decisions, data models, and feature refinement.',
  },
  {
    step: 'Build',
    body: 'Implement features across the user interface, the API, and the database.',
  },
  {
    step: 'Ship',
    body: 'Write migrations, run native builds and store submissions, and deploy through CI/CD.',
  },
  {
    step: 'Operate',
    body: 'Provision and maintain production, staging, and development environments.',
  },
  {
    step: 'Support',
    body: 'Diagnose production issues and perform major Angular, Nx, Node.js, and Capacitor upgrades.',
  },
];

export type Job = {
  role: string;
  company: string;
  dates: string;
  location?: string;
  summary: string;
  bullets: string[];
};

export const experience: Job[] = [
  {
    role: 'Software Engineer',
    company: 'Synap',
    dates: 'Feb 2020 – Nov 2026',
    location: 'Reno, NV',
    summary:
      'Developed and supported web, mobile, and backend systems for client engagements and internal ventures. This work included Didit, a separately licensed business founded by Synap’s owner.',
    bullets: [
      'Developed and maintained Angular/TypeScript applications, Node.js backend services, and shared codebases in Nx monorepos.',
      'Built and supported Ionic/Capacitor apps for web, iOS, and Android. Handled native builds, app store submissions, and platform-specific issues.',
      'Developed a server-rendered Angular Universal e-commerce storefront, an internal order management app, and NestJS GraphQL services, with Strapi as the headless CMS.',
      'Provisioned Linux EC2 servers and configured AWS ECR, S3, and Cognito. Implemented infrastructure for an Adobe InDesign Server application, following established team patterns.',
      'Wrote Dockerfiles and configured Docker networks, Nginx reverse proxies, database services, and TLS for multi-service environments.',
      'Automated deployments with Bitbucket Pipelines. Built and pushed Docker images to ECR and deployed services over SSH.',
      'Implemented Stripe integrations and Cognito authentication, including subscription and billing events and user account workflows.',
      'Integrated AI features into production applications with OpenAI, Anthropic Claude, and AWS Bedrock.',
      'Owned assigned features through development, testing, schema migrations, release, and production troubleshooting. Collaborated with engineering leads on design and code reviews.',
    ],
  },
];

export const earlierExperience = [
  {
    role: 'Team Lead; Project Manager / Teaching Assistant',
    company: 'Lambda School',
    dates: 'Aug – Sept 2019',
    summary: 'Led a team of students in the full-stack web development program after I completed it.',
  },
  {
    role: 'Print Production Manager / Graphic Designer',
    company: 'Hurry Up Print and other print shops',
    dates: 'Nov 2016 – Feb 2020',
    summary:
      'Managed print production and graphic design work. Built the Hurry Up Print e-commerce site (see Earlier projects).',
  },
];

export const education = {
  school: 'Lambda School',
  program: 'Full-Stack Software Engineering program',
  dates: 'Completed July 2019',
};

export type Project = {
  name: string;
  tagline: string;
  context: string;
  body: string;
  contributions: string[];
  tech: string[];
  site?: { url: string; label: string };
};

export const professionalProjects: Project[] = [
  {
    name: 'Didit',
    tagline: 'Collaborative task management for web, iOS, and Android',
    context: 'Software Engineer · Jan 2022 – Nov 2026 · Built by the Synap engineering team for Didit',
    site: { url: 'https://didit.co/', label: 'didit.co' },
    body: 'A cross-platform app for assigning, tracking, and discussing tasks with collaborators. It works offline and syncs when the device reconnects.',
    contributions: [
      'Contributed to the shared architecture of the app.',
      'Implemented task assignments, collaborator workflows, recurring tasks, messaging, mentions, and rich-text editing.',
      'Worked on offline-first persistence and sync with RxDB and MongoDB, including data migrations and account-aware data access.',
      'Worked on notifications, Stripe subscriptions, Cognito authentication, and AI-assisted task creation.',
      'Helped maintain production releases on web and native mobile, including infrastructure changes, store submissions, and framework upgrades.',
    ],
    tech: ['Angular', 'Ionic', 'Capacitor', 'RxDB', 'MongoDB', 'Node.js', 'Nx', 'Stripe', 'AWS Cognito', 'Lexical'],
  },
  {
    name: 'McKernan',
    tagline: 'E-commerce website and order management platform',
    context: 'Software Engineer · Synap client project',
    body: 'A server-rendered Angular storefront and an internal order management app. A Strapi headless CMS and several GraphQL APIs support both, in one Nx monorepo.',
    contributions: [
      'Developed and maintained storefront features with Angular Universal server-side rendering. Integrated several GraphQL APIs through Apollo Angular.',
      'Developed the shopping cart, customer accounts, and order processing.',
      'Built an internal Angular order management app for customers and orders.',
      'Developed NestJS GraphQL backend services with TypeORM and shared TypeScript interfaces.',
      'Implemented authentication and role-based authorization with AWS Cognito and Strapi.',
      'Developed custom Strapi plugins and API endpoints for transactional emails and order confirmations.',
      'Integrated UPS shipping services and address validation.',
      'Configured Docker deployments, Nginx reverse proxies, SSL certificates, and AWS CloudWatch logging.',
      'Troubleshot SSR compatibility, authentication, routing, and production issues.',
    ],
    tech: [
      'Angular',
      'Angular Universal (SSR)',
      'Angular Signals',
      'RxJS',
      'Apollo Angular',
      'GraphQL',
      'NestJS',
      'TypeORM',
      'MySQL',
      'Strapi',
      'Nx',
      'AWS Cognito',
      'CloudWatch',
      'Docker',
      'Nginx',
      'UPS APIs',
    ],
  },
  {
    name: 'Design Guru',
    tagline: 'Automated design and publishing on Adobe InDesign Server',
    context: 'Software Engineer · Synap client project',
    body: 'A platform that automates design and publishing work through Adobe InDesign Server.',
    contributions: [
      'Developed and maintained application features.',
      'Provisioned the AWS infrastructure (EC2, ECR, S3) with the team’s established patterns.',
      'Configured Cognito authentication and Stripe payments.',
      'Containerized the services with Docker and configured Nginx reverse proxies and TLS.',
      'Set up automated deployments with Bitbucket Pipelines.',
    ],
    tech: ['Adobe InDesign Server', 'AWS EC2', 'ECR', 'S3', 'Docker', 'Nginx', 'Cognito', 'Stripe', 'Bitbucket Pipelines'],
  },
];

export type EarlyProject = {
  name: string;
  body: string;
  tech: string[];
  image: string;
  imageAlt: string;
  code: string;
  live?: string;
};

export const earlyProjects: EarlyProject[] = [
  {
    name: 'Connect Our Kids',
    body: 'A React Native people-search app that helps social workers find extended family for children who enter foster care.',
    tech: ['React Native', 'Expo', 'Redux'],
    image: connectOurKidsImg,
    imageAlt: 'Connect Our Kids marketing page and mobile app screens',
    code: 'https://github.com/labs13-connect-kids/mobile',
    live: 'https://www.connectourkids.org/team',
  },
  {
    name: 'Hurry Up Print',
    body: 'An e-commerce site for a print shop, with user accounts, an admin dashboard, and pricing calculators.',
    tech: ['PHP', 'MySQL', 'Materialize CSS'],
    image: hurryUpPrintImg,
    imageAlt: 'Hurry Up Print home page with the shop logo over color swatches',
    code: 'https://github.com/wcolts2000/hup-client/',
    // The live site no longer responds, so it has no live link.
  },
  {
    name: 'Notes and Resources Site',
    body: 'My developer notes, learning resources, and early projects. I first built it with Gatsby in 2019, and rebuilt it with Astro in 2026.',
    tech: ['Astro', 'TypeScript', 'Markdown', 'Netlify'],
    image: blogImg,
    imageAlt: 'Home page of the notes and resources site, with a Reno skyline header',
    code: 'https://github.com/wcolts2000/the_pretty_good_gatsy_blog',
    live: 'https://seanpheneger.com/',
  },
];

export const ai = {
  intro:
    'I use AI in two ways. I build AI features into applications, and I use AI tools in my own development workflow.',
  building: [
    'Integrated OpenAI, Anthropic Claude, and AWS Bedrock APIs into production applications.',
    'Designed prompts that return structured responses, so that the app can validate and act on the output.',
    'Worked on voice-to-task processing that turns spoken input into structured tasks.',
  ],
  tooling: [
    'Use Claude Code in my development workflow.',
    'Configure Claude Code per repository with CLAUDE.md files that describe project conventions, commands, and architecture.',
  ],
};

export type SkillGroup = { group: string; skills: string[] };

export const skills: SkillGroup[] = [
  { group: 'Languages', skills: ['TypeScript', 'JavaScript', 'HTML', 'CSS / SCSS', 'SQL'] },
  {
    group: 'Frontend',
    skills: [
      'Angular',
      'Angular Signals',
      'Angular Universal / SSR',
      'RxJS',
      'Apollo Angular',
      'Ionic',
      'Progressive web apps',
      'Responsive design',
      'Lexical editor',
    ],
  },
  {
    group: 'Mobile',
    skills: ['Capacitor', 'iOS and Android builds', 'App store submissions', 'Push notifications', 'Deep linking'],
  },
  {
    group: 'Backend',
    skills: ['Node.js', 'NestJS', 'TypeORM', 'REST APIs', 'GraphQL', 'Authentication and authorization', 'Real-time data sync'],
  },
  {
    group: 'Content management',
    skills: ['Strapi', 'Headless CMS', 'Custom CMS plugin development'],
  },
  {
    group: 'Data',
    skills: ['MongoDB', 'PostgreSQL', 'MySQL', 'Redis', 'RxDB', 'IndexedDB', 'Schema migrations'],
  },
  { group: 'AWS', skills: ['EC2', 'S3', 'CloudFront', 'ECR', 'Cognito', 'SES', 'CloudWatch', 'Bedrock'] },
  {
    group: 'DevOps',
    skills: ['Docker', 'Docker Compose', 'Nginx', 'Linux', 'Windows Server', 'PM2', 'Bitbucket Pipelines', 'TLS / SSL'],
  },
  { group: 'Integrations', skills: ['Stripe', 'UPS shipping and address validation APIs', 'Adobe InDesign Server', 'JSReport'] },
  { group: 'AI', skills: ['OpenAI API', 'Anthropic Claude', 'AWS Bedrock', 'Prompt engineering', 'Claude Code'] },
  { group: 'Tools', skills: ['Nx monorepos', 'Git', 'Bitbucket', 'Jest', 'WebStorm'] },
];

export const earlierSkills = ['React', 'React Native', 'Redux', 'Express', 'Python', 'Django', 'PHP'];

export const contact = {
  intro:
    'I am open to full-time software engineering roles and to project work. Send a message and I will reply by email.',
};
