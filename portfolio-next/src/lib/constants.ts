// Colors
export const colors = {
  primary: '#524FE0',
  secondary: '#000000',
  bgColor: '#ECEDF3',
  cardColor: '#FFFFFF',
  grey: '#EAEAFF',
  red: '#EB5757',
} as const;

// Images
export const images = {
  profile: '/images/profile.jpg',
  mapMarker: '/images/map_marker.png',
  mapPlaceholder: '/images/map_placeholder.png',
  iconGithub: '/images/icon_github.svg',
  iconGmail: '/images/icon_gmail.svg',
  iconLinkedin: '/images/icon_linkedin.svg',
  letterEnglish: '/images/letter_english.svg',
  letterTamil: '/images/letter_tamil.svg',
  resume: '/resume.docx',
} as const;

// Texts
export const texts = {
  name: 'john vianny',
  timeline: 'Timeline',
  about: 'About',
  work: 'Work',
  contact: 'Contact',
  
  im: "I'm ",
  summary: ', a QA Lead / QA Automation Engineer with 9+ years of hands-on experience in Software Testing and Quality Assurance. I have proven expertise in designing robust automation frameworks, leading process improvements, and implementing best-in-class testing methodologies across ',
  
  web: 'web',
  api: 'API',
  microservices: 'microservices',
  
  resume: 'Resume',
  downloading: 'Downloading resume',
  languageTitle: 'You can speak with me in',
  tamil: 'Tamil',
  english: 'English',
  rws: 'Read, Write and Speak',
  
  projectNo: 'Project #',
  role: 'Role: ',
  
  mail: 'mailto:jovia004@gmail.com',
  github: 'https://github.com/johnvianny',
  linkedin: 'https://www.linkedin.com/in/johnvianny4/',
  chennai: 'https://maps.app.goo.gl/PdeJtWb5jWs5FRBHA',
} as const;

// Tool icons mapping (using emoji/unicode as fallback since SVGs don't exist)
export type ToolName = 'Selenium' | 'Playwright' | 'Postman' | 'Java' | 'TypeScript' | 'Cypress' | 'JMeter' | 'K6' | 'TestNG' | 'Jenkins' | 'GitLab' | 'JIRA' | 'GCP';

export const toolIcons: Record<ToolName, string> = {
  Selenium: '🔬',
  Playwright: '🎭',
  Postman: '📮',
  Java: '☕',
  TypeScript: '📘',
  Cypress: '🌲',
  JMeter: '⚡',
  K6: '📊',
  TestNG: '✅',
  Jenkins: '🔧',
  GitLab: '🦊',
  JIRA: '📋',
  GCP: '☁️',
};

// Projects
export interface Project {
  number: string;
  name: string;
  role: string;
  desc: string;
  tools: ToolName[];
  action: string;
  link: string;
}

export const allProjects: Project[] = [
  {
    number: '1',
    name: 'API Automation Framework',
    role: 'QA Lead',
    desc: 'Designed and implemented comprehensive API automation framework for microservices testing, significantly improving test coverage and reliability. Custom framework design with CI/CD integration and high test coverage.',
    tools: ['Java', 'TestNG', 'Postman', 'JMeter'],
    action: '',
    link: '',
  },
  {
    number: '2',
    name: 'MCP Agents for QA Automation',
    role: 'QA Lead',
    desc: 'Developed custom MCP agents to automate repetitive QA tasks, reducing manual effort and accelerating release cycles. AI-driven solutions with process optimization and task automation.',
    tools: ['TypeScript'],
    action: '',
    link: '',
  },
  {
    number: '3',
    name: 'Web Automation Framework',
    role: 'Senior QA Engineer',
    desc: 'Built robust Selenium-based automation framework for web applications, reducing manual testing effort by 60%. Framework design with CI/CD pipeline integration and team leadership.',
    tools: ['Selenium', 'Java', 'TestNG', 'Jenkins'],
    action: '',
    link: '',
  },
  {
    number: '4',
    name: 'Microservices QA Strategy',
    role: 'QA Lead',
    desc: 'Led QA ownership for microservices team, implementing comprehensive testing strategies and process improvements. Process optimization with team mentoring and quality metrics tracking.',
    tools: ['Playwright', 'K6', 'GCP'],
    action: '',
    link: '',
  },
];

// Experience Timeline
export interface Experience {
  title: string;
  company: string;
  period: string;
  description: string;
}

export const experiences: Experience[] = [
  {
    title: 'QA Lead',
    company: 'Liven Pty Ltd',
    period: 'Dec 2024 – Present',
    description: 'Lead QA process improvement initiatives, managing and mentoring a team of 2 members. Designed API automation frameworks and developed custom MCP agents.',
  },
  {
    title: 'Senior QA Engineer',
    company: 'Vaken Technologies Pvt. Ltd.',
    period: 'Oct 2020 – Dec 2024',
    description: 'Orchestrated all aspects of QA lifecycle for web applications, leading a four-member testing team. Developed Selenium automation scripts.',
  },
  {
    title: 'Junior Engineer',
    company: 'IVTL Infoview Technologies Pvt. Ltd.',
    period: 'May 2019 – Sep 2020',
    description: 'Implemented secure backup systems and managed GCP buckets for BFSI clients. Oversaw test planning and defect triaging.',
  },
  {
    title: 'Trainee Engineer',
    company: 'IVTL Infoview Technologies Pvt. Ltd.',
    period: 'Jun 2016 – Apr 2019',
    description: 'Analyzed and executed functional test cases for HR/payroll systems. Managed requirement traceability and browser compatibility tests.',
  },
];

// Languages
export interface Language {
  name: string;
  image: string;
  symbol: string;
}

export const languages: Language[] = [
  { name: 'Tamil', image: images.letterTamil, symbol: '◊' },
  { name: 'English', image: images.letterEnglish, symbol: '◊' },
];
