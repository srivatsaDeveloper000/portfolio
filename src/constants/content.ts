import type { ContactLink, Fact, Product, Role, SkillGroup } from '@/types';

export const PROFILE = {
  name: 'Srivatsa C S',
  role: 'Frontend developer',
  headline: 'I build fast, reusable interfaces in React and Next.js.',
  summary:
    'SDE-1 Frontend at Alt Invest, with 3+ years of building responsive, high-performance web apps in React.js, Next.js and TypeScript. I turn business requirements into reusable components, wire them to REST APIs and ship them to production, working closely with clients, designers and backend teams.',
  location: 'Bangalore, India',
  email: 'srivatsa7637@gmail.com',
  phone: '+91 87924 31948',
};

export const FACTS: Fact[] = [
  { value: '3+ yrs', label: 'building production frontends' },
  { value: '50+', label: 'reusable React components shipped' },
  { value: '5', label: 'products worked on across two companies' },
];

export const CONTACT_LINKS: ContactLink[] = [
  { label: 'Email', value: 'srivatsa7637@gmail.com', href: 'mailto:srivatsa7637@gmail.com' },
  { label: 'Phone', value: '+91 87924 31948', href: 'tel:+918792431948' },
  { label: 'LinkedIn', value: 'linkedin.com/in/srivatsa-cs', href: 'https://linkedin.com/in/srivatsa-cs' },
  { label: 'GitHub', value: 'github.com/Srivatsa0', href: 'https://github.com/Srivatsa0' },
];

export const ROLES: Role[] = [
  {
    title: 'SDE-1 Frontend (React.js & Next.js)',
    company: 'Alt Invest Online Platform Pvt Ltd',
    period: 'Jul 2026 – Present',
    location: 'Bangalore',
    stack: ['React.js', 'Next.js', 'TypeScript', 'JavaScript', 'REST APIs', 'HTML5', 'CSS3'],
    points: [
      'Build and ship production features for the Alt Invest web platform with React.js, Next.js and TypeScript.',
      'Migrated legacy PHP web applications to React.js, rebuilding the front end as modular, reusable components.',
      'Use Next.js rendering (SSR/SSG) and routing to improve page performance and SEO.',
      'Integrate REST APIs and manage application state for data-driven user flows.',
      'Use Claude Code and MCP integrations with Figma, Jira and Git to speed up design-to-code work and ticket workflows.',
      'Work with product, design and backend teams on requirements, and take part in code reviews.',
    ],
  },
  {
    title: 'React.js Developer (Associate Consultant Trainee)',
    company: 'Varchai Pvt. Ltd.',
    period: 'Jun 2023 – Jun 2026',
    location: 'Bangalore',
    stack: ['React.js', 'JavaScript', 'Redux', 'Material UI', 'Ant Design Charts', 'Socket.io'],
    points: [
      'Built and maintained front-end modules for four products: ZimDef, OnClick, ATOM and a stock management app.',
      'Developed 50+ reusable React components, speeding up new workflow creation by about 10–20%.',
      'Integrated REST APIs and Socket.io for real-time workflow status and inventory updates, and built drill-down analytics dashboards.',
      'Improved page load times by about 10–20% and cut bugs and errors by about 20–40% through debugging, optimisation and testing.',
      'Worked directly with clients and backend teams to scope requirements and deliver on schedule.',
    ],
  },
];

export const PRODUCTS: Product[] = [
  {
    name: 'Alt Invest platform',
    art: 'chart',
    kind: 'Investment web platform',
    summary: 'Production features in React.js and Next.js, using SSR/SSG and routing to improve page speed and SEO.',
    stack: ['Next.js', 'React.js', 'TypeScript'],
    company: 'Alt Invest',
  },
  {
    name: 'PHP to React migration',
    art: 'migrate',
    kind: 'Legacy rewrite',
    summary: 'Legacy PHP web applications rebuilt as a React.js front end of modular, reusable components.',
    stack: ['React.js', 'TypeScript'],
    company: 'Alt Invest',
  },
  {
    name: 'ZimDef',
    art: 'table',
    kind: 'SAP business portal',
    summary: 'Front-end modules for a business portal built on SAP.',
    stack: ['React.js', 'Redux'],
    company: 'Varchai',
  },
  {
    name: 'OnClick',
    art: 'flow',
    kind: 'RPA automation platform',
    summary: 'Front-end modules for a robotic process automation platform.',
    stack: ['React.js', 'Redux'],
    company: 'Varchai',
  },
  {
    name: 'ATOM',
    art: 'chat',
    kind: 'Conversational AI platform',
    summary: 'Front-end modules for a conversational AI platform.',
    stack: ['React.js', 'Redux'],
    company: 'Varchai',
  },
  {
    name: 'Stock management app',
    art: 'stock',
    kind: 'Inventory app',
    summary: 'Stock management with real-time inventory updates over Socket.io.',
    stack: ['Socket.io', 'REST APIs'],
    company: 'Varchai',
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    title: 'Frontend',
    items: ['React.js', 'Next.js', 'TypeScript', 'JavaScript (ES6+)', 'Redux', 'HTML5', 'CSS3'],
  },
  {
    title: 'UI and styling',
    items: ['Tailwind CSS', 'Material UI', 'Responsive design', 'Ant Design Charts'],
  },
  {
    title: 'Architecture',
    items: ['SSR / SSG', 'REST API integration', 'Socket.io', 'Micro frontends'],
  },
  {
    title: 'Tools',
    items: ['Git', 'Bitbucket', 'Jira', 'Nginx', 'Figma', 'VS Code', 'Claude Code', 'MCP'],
  },
];

export const EDUCATION = {
  degree: 'B.E. in Mechanical Engineering',
  school: 'Visvesvaraya Technological University (VTU), Belagavi',
  period: '2014 – 2018',
};
