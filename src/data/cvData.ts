export type PageId = 'home' | 'about' | 'experience' | 'skills' | 'contact';

export interface PaletteSwatch {
  name: string;
  hex: string;
  role: string;
  textColor: string;
}

export interface ExperienceItem {
  id: string;
  role: string;
  companyOrSetting: string;
  category: 'projects' | 'marketing' | 'administration';
  locationOrMode: string;
  period: string;
  summary: string;
  highlights: string[];
  transferableValue: string[];
}

export interface SkillItem {
  name: string;
  context: string;
}

export interface SkillCategory {
  id: 'web' | 'backend' | 'frameworks' | 'tools' | 'productivity' | 'professional';
  label: string;
  shortLabel: string;
  description: string;
  skills: SkillItem[];
}

export interface StrengthItem {
  index: string;
  title: string;
  description: string;
}

export const CV_FILE_PATH = './assets/aistudio/Ifra_WaqarCV_55645ea5.pdf';

export const PROFILE = {
  name: 'Ifra Waqar',
  shortMark: 'Ifra Waqar',
  headline: 'Junior Full-Stack Developer | BS Computer Science Student',
  displayHeadline: 'Calm, accessible web apps built end to end.',
  location: 'Lahore, Pakistan',
  email: 'ifrawaqar21@gmail.com',
  seeking: 'Seeking a full-time junior full-stack developer role.',
  summary:
    'Junior full-stack developer and BS Computer Science student working with HTML5, CSS3, JavaScript, React.js, Python and Django. Builds clean, responsive and accessible web applications using Tailwind CSS, Bootstrap and REST APIs. Uses Git and GitHub for version control, and AI-assisted tools such as Claude Code, Antigravity and Google AI Studio to write, debug and optimize code faster. Brings real experience in digital marketing and office administration, including remote teamwork, so I build with the audience and the business goal in mind. Seeking a full-time junior full-stack developer role.',
  shortLead:
    'BS Computer Science student and junior full-stack developer building clean, responsive, and accessible web applications with HTML5, CSS3, JavaScript, React.js, Python, and Django.',
};

export const EDUCATION = {
  degree: 'Bachelor of Science in Computer Science',
  institution: 'Virtual University of Lahore',
  graduation: 'Expected graduation: 2027',
  focusAreas: ['Web Development', 'Marketing', 'Entrepreneurship'],
};

export const PALETTE_SWATCHES: PaletteSwatch[] = [
  {
    name: 'Plum Noir',
    hex: '#351E28',
    role: 'Primary Ink & Dark Surface',
    textColor: '#F2ECE4',
  },
  {
    name: 'Rich Burgundy',
    hex: '#7B2634',
    role: 'Primary Accent & Actions',
    textColor: '#F2ECE4',
  },
  {
    name: 'Warm Taupe',
    hex: '#B69F8F',
    role: 'Hairlines & Muted Trim',
    textColor: '#351E28',
  },
  {
    name: 'Off-White Cream',
    hex: '#F2ECE4',
    role: 'Light Canvas & Dark Ink',
    textColor: '#351E28',
  },
];

export const KEY_FACTS = [
  {
    value: '2027',
    label: 'Expected Graduation',
    detail: 'BS Computer Science',
  },
  {
    value: '2 Projects',
    label: 'University Builds',
    detail: 'ATM & Weather Apps in Python',
  },
  {
    value: '2 Roles',
    label: 'Work Experience',
    detail: 'Marketing & Administration',
  },
  {
    value: 'Full-Stack',
    label: 'Primary Focus',
    detail: 'React.js, Python & Django',
  },
];

export const MARQUEE_ITEMS = [
  'Full-Stack Development',
  'HTML5 & CSS3',
  'JavaScript (ES6+)',
  'React.js',
  'Python & Django',
  'REST APIs',
  'Tailwind CSS & Bootstrap',
  'Web Accessibility',
  'Git & GitHub',
  'Remote Collaboration',
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'atm-machine-project',
    role: 'ATM Machine',
    companyOrSetting: 'University Project',
    category: 'projects',
    locationOrMode: 'Academic Build',
    period: 'University Project',
    summary:
      'Built an ATM simulation pairing an HTML and CSS interface with Python program logic and thorough input validation.',
    highlights: [
      'Built an ATM simulation with an HTML and CSS interface and the program logic written in Python.',
      'Implemented core ATM operations: PIN verification, balance inquiry, cash withdrawal and deposit.',
      'Added input checks for incorrect PINs, invalid amounts and insufficient balance.',
    ],
    transferableValue: [
      'Connecting clean front-end forms directly to structured back-end logic.',
      'Defensive validation to handle edge cases and invalid user inputs cleanly.',
      'Breaking real-world workflows into predictable, testable operations.',
    ],
  },
  {
    id: 'weather-condition-app',
    role: 'Weather Condition App',
    companyOrSetting: 'University Project',
    category: 'projects',
    locationOrMode: 'Academic Build',
    period: 'University Project',
    summary:
      'Developed a responsive weather application using HTML, Tailwind CSS, and a Python back end fetching live REST API data.',
    highlights: [
      'Developed a weather app with an HTML and Tailwind CSS interface and a Python back end.',
      'Fetched weather data for a searched city from a REST API and displayed the current conditions.',
      'Designed a responsive layout that adapts to mobile and desktop screens.',
    ],
    transferableValue: [
      'Working with REST APIs to request, parse, and present live external data.',
      'Utility-first styling with Tailwind CSS for fluid mobile-to-desktop layouts.',
      'Designing clear feedback and readable presentation for dynamic data.',
    ],
  },
  {
    id: 'digital-marketing-intern',
    role: 'Digital Marketing Specialist (Intern)',
    companyOrSetting: 'Remote',
    category: 'marketing',
    locationOrMode: 'Remote',
    period: 'Jun 2026 – Aug 2026',
    summary:
      'Planned multi-platform content strategies and tracked campaign performance alongside distributed teams to strengthen audience engagement.',
    highlights: [
      'Planned and scheduled multi-platform social media strategies to grow audience engagement.',
      'Tracked key performance metrics and used the results to refine content and posting plans.',
      'Kept brand voice and presence consistent across multiple channels.',
      'Coordinated tasks with distributed remote teams to keep campaign execution on schedule.',
    ],
    transferableValue: [
      'Audience-first thinking when structuring web layouts and calls to action.',
      'Metric-driven iteration habit carried directly into UI refinement.',
      'Asynchronous communication and deadline discipline in remote teams.',
    ],
  },
  {
    id: 'office-administrator',
    role: 'Office Administrator',
    companyOrSetting: 'Educational Institution',
    category: 'administration',
    locationOrMode: 'On-site',
    period: 'Sep 2024 – 2026',
    summary:
      'Managed daily operational workflows, structured institutional records, and formal stakeholder communications with accuracy and organization.',
    highlights: [
      'Ran day-to-day office operations and workflows that supported institutional efficiency.',
      'Built and maintained structured staff and student records in Microsoft Office with accurate data entry.',
      'Kept documentation organized and easy to retrieve.',
      'Communicated formally and clearly with staff, students and stakeholders.',
    ],
    transferableValue: [
      'Information architecture mindset from organizing records for fast retrieval.',
      'Attention to detail when verifying data, copy, and user-facing states.',
      'Clear, formal written communication across teams and stakeholders.',
    ],
  },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'web',
    label: 'Web Development',
    shortLabel: 'Web',
    description:
      'Core web standards focused on semantic structure, responsive layouts, and inclusive design.',
    skills: [
      {
        name: 'Full-Stack Development',
        context:
          'Building end-to-end web applications combining HTML, CSS, JavaScript, and React.js with Python and Django back ends.',
      },
      {
        name: 'HTML5',
        context:
          'Semantic document markup that supports readability, SEO, and assistive technologies.',
      },
      {
        name: 'CSS3',
        context:
          'Modern responsive layouts, fluid spacing, typography hierarchy, and theme styling.',
      },
      {
        name: 'JavaScript (ES6+)',
        context:
          'Interactive DOM logic, modular functions, state updates, and client-side validation.',
      },
      {
        name: 'Responsive Web Design',
        context:
          'Adapting interfaces smoothly across mobile phones, tablets, laptops, and desktop displays.',
      },
      {
        name: 'Web Accessibility',
        context:
          'Building legible contrast, clear focus states, and logical keyboard navigation for every visitor.',
      },
      {
        name: 'UI Development',
        context:
          'Translating visual concepts and design palettes into clean, maintainable interface components.',
      },
    ],
  },
  {
    id: 'backend',
    label: 'Back-End',
    shortLabel: 'Back-End',
    description:
      'Server-side programming, application logic, and API integration supporting full-stack web projects.',
    skills: [
      {
        name: 'Python',
        context:
          'Applied to core program logic, input validation, and back-end services in university web projects including the ATM Machine and Weather Condition App.',
      },
      {
        name: 'Django',
        context:
          'Structured Python web framework used to back HTML, CSS, and React.js interfaces cleanly.',
      },
      {
        name: 'REST APIs',
        context:
          'Fetching, handling, and displaying live external data such as searched city conditions in the Weather Condition App.',
      },
    ],
  },
  {
    id: 'frameworks',
    label: 'Frameworks & Libraries',
    shortLabel: 'Frameworks',
    description:
      'Component libraries and CSS frameworks for building consistent, responsive interfaces efficiently.',
    skills: [
      {
        name: 'React (React.js)',
        context:
          'Building reusable functional components, hooks-based state, and smooth multi-view flows.',
      },
      {
        name: 'Tailwind CSS',
        context:
          'Utility-first styling used for responsive mobile-to-desktop layouts, including the Weather Condition App and this portfolio.',
      },
      {
        name: 'Bootstrap',
        context:
          'Rapid responsive grid layouts and accessible baseline UI components.',
      },
      {
        name: 'UI Frameworks',
        context:
          'Working comfortably across modern utility and component libraries including Tailwind CSS, Bootstrap, and DaisyUI.',
      },
    ],
  },
  {
    id: 'tools',
    label: 'Version Control & Tools',
    shortLabel: 'Tools & AI',
    description:
      'Everyday engineering workflow tools for reliable collaboration and accelerated debugging.',
    skills: [
      {
        name: 'Git',
        context:
          'Tracking changes cleanly with commits, branches, and structured development history.',
      },
      {
        name: 'GitHub',
        context:
          'Hosting repositories, reviewing code changes, and collaborating asynchronously.',
      },
      {
        name: 'Version Control',
        context:
          'Maintaining safe rollback points and clear change histories across iterations.',
      },
      {
        name: 'AI-Assisted Coding (Claude, Claude Code, Antigravity, Google AI Studio)',
        context:
          'Using modern AI-assisted development tools to write, debug, refactor, and optimize code faster.',
      },
      {
        name: 'Prompt Engineering',
        context:
          'Crafting clear, structured prompts to produce reliable code solutions and UI reviews.',
      },
    ],
  },
  {
    id: 'productivity',
    label: 'Productivity',
    shortLabel: 'Productivity',
    description:
      'Office tools applied daily across structured record keeping, reporting, and documentation.',
    skills: [
      {
        name: 'Microsoft Word',
        context:
          'Formal correspondence, operational documentation, and structured written reports.',
      },
      {
        name: 'Excel',
        context:
          'Structured staff and student records, accurate data entry, and organized tracking sheets.',
      },
      {
        name: 'PowerPoint',
        context:
          'Clear visual summaries and stakeholder-ready presentation decks.',
      },
    ],
  },
  {
    id: 'professional',
    label: 'Professional Skills',
    shortLabel: 'Professional',
    description:
      'Cross-functional habits shaped by real digital marketing and educational administration roles.',
    skills: [
      {
        name: 'Problem Solving',
        context:
          'Breaking complex layout, logic, or workflow issues into clear, solvable steps.',
      },
      {
        name: 'Debugging',
        context:
          'Identifying visual, state, API, and runtime issues systematically to keep code reliable.',
      },
      {
        name: 'Remote Collaboration',
        context:
          'Coordinating deliverables and keeping schedules aligned with distributed teams.',
      },
      {
        name: 'Written Communication',
        context:
          'Communicating formally and clearly with staff, students, teammates, and stakeholders.',
      },
      {
        name: 'Social Media Management',
        context:
          'Maintaining consistent brand voice and audience presence across multiple channels.',
      },
      {
        name: 'Content Planning',
        context:
          'Scheduling multi-platform posting plans refined by tracked performance metrics.',
      },
      {
        name: 'Data Entry',
        context:
          'Maintaining high-accuracy digital records with dependable consistency.',
      },
      {
        name: 'Record Keeping',
        context:
          'Keeping documentation organized, structured, and easy to retrieve.',
      },
    ],
  },
];

export const STRENGTHS: StrengthItem[] = [
  {
    index: '01',
    title: 'Full-stack development',
    description:
      'Builds HTML, CSS and React.js interfaces backed by Python and Django.',
  },
  {
    index: '02',
    title: 'Responsive and accessible design',
    description:
      'Focuses on layouts and user experience that work for every visitor.',
  },
  {
    index: '03',
    title: 'Modern tooling',
    description:
      'Works with React.js, Django, Tailwind CSS and Bootstrap, and uses Git and GitHub for version control.',
  },
  {
    index: '04',
    title: 'AI-assisted development',
    description:
      'Uses Claude, Claude Code, Antigravity, Google AI Studio and prompt engineering to write, debug and optimize code faster.',
  },
  {
    index: '05',
    title: 'Business-aware developer',
    description:
      'Understands audiences, content and workflows from digital marketing and administration experience.',
  },
  {
    index: '06',
    title: 'Self-driven learner',
    description:
      'Disciplined, detail-oriented and committed to steady technical growth.',
  },
  {
    index: '07',
    title: 'Team player',
    description:
      'Works independently or in remote teams and adapts quickly.',
  },
];

export const NAV_ITEMS: { id: PageId; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'skills', label: 'Skills' },
  { id: 'contact', label: 'Contact' },
];
