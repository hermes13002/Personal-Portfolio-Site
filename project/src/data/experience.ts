export interface ExperienceLink {
  name: string;
  url: string;
}

export interface Experience {
  id: string;
  company: string;
  role: string;
  period: string;
  description: string;
  achievements: string[];
  links?: ExperienceLink[];
}

export const experiences: Experience[] = [
  {
    id: '01-technologies',
    company: '01 Technologies',
    role: 'Lead Mobile Application Developer',
    period: 'December 2025 - Present',
    description: 'Led the end-to-end development of a dual-app ecosystem (01POS Admin & 01POS Checkout), driving both products from initial architecture to successful Play Store deployment within 5 months.',
    achievements: [
      'Led the end-to-end development of a dual-app ecosystem (01POS Admin & 01POS Checkout), driving both products from initial architecture to successful Play Store deployment within 5 months. Currently oversee post-launch updates, feature rollouts, and product scalability.',
      'Architecting and maintaining an offline-first infrastructure to guarantee uninterrupted store operations for our users. This includes actively managing and expanding hardware integrations for Bluetooth/USB receipt printing on Sunmi and PAX POS devices.',
      'Utilizing a comprehensive Firebase suite (Crashlytics, Performance Monitoring, Remote Config) to monitor live release health, track app performance in real-time, and seamlessly push remote configurations to users.',
      'Managing cross-functional development lifecycles and version control via GitHub.',
    ],
    links: [
      { name: '01POS Admin', url: 'https://play.google.com/store/apps/details?id=net.onepos.app' },
      { name: '01POS Checkout', url: 'https://play.google.com/store/apps/details?id=com.onetech.posapp' },
    ],
  },
  {
    id: 'five-star-innovation',
    company: '5 Star Innovation Company',
    role: 'Mobile App Developer',
    period: 'February 2024 - Present',
    description: 'Developed and revamped Flutter applications for fintech and video conferencing.',
    achievements: [
      'Developed 8+ Flutter applications from scratch and revamped legacy projects for fintech and video conferencing.',
      'Built responsive UIs with custom animations (sliders, modals) using MediaQuery & LayoutBuilder.',
      'Modernized a legacy app by updating packages, redesigning UI, and rewriting API integrations.',
      'Integrated REST APIs & WebSockets; managed state with GetX & Provider and implemented local caching.',
      'Collaborated using ClickUp/Git; contributed key technical solutions adopted by the team.',
    ],
    links: [
      { name: 'MEGA Cheap Data', url: 'https://play.google.com/store/apps/details?id=a5starcompany.com.megacheapdata' },
    ],
  },
  {
    id: 'spe-dseat-datathon',
    company: 'SPE DSEAT Datathon',
    role: 'Team Lead and Machine Learning Engineer',
    period: 'May 2026 - June 2026',
    description: 'Led end-to-end machine learning model development and optimization for geological forecasting using physics-informed approaches.',
    achievements: [
      'Handled end-to-end data preprocessing, feature engineering, and hyperparameter tuning to build and optimize physics-informed machine learning models for geological forecasting.',
      'Implemented regression and classification algorithms in Python, focusing on optimizing model accuracy, convergence, and inference speed under tight data constraints.',
      'Collaborated within a cross-functional technical team to interpret complex datasets, translate domain constraints into mathematical features, and defend model architecture decisions.',
    ],
  },
  {
    id: 'osusupay',
    company: 'Osusupay',
    role: 'Freelance Flutter Developer',
    period: 'July 2025 - September 2025',
    description: 'Worked on a fintech mobile app, redesigning screens and implementing RESTful APIs.',
    achievements: [
      'Redesigned several screens and implemented RESTful APIs for a fintech mobile app.',
      'Collaborated with the designer to bring updated UI concepts to life with smooth animations.',
      'Improved overall user experience and performance while maintaining a clean, maintainable codebase.',
      'Followed good architectural practices and ensured code quality throughout the project.',
    ],
  },
  {
    id: 'tech-law-club-lasu',
    company: 'Tech Law Club, LASU',
    role: 'Full-Stack AI Developer',
    period: 'June 2025 - August 2025',
    description: 'Architected and developed a full-stack, domain-specific conversational AI assistant for law students using Groq LLM inference, Dart Shelf, Flutter, and MongoDB.',
    achievements: [
      'Architected and developed a full-stack, domain-specific conversational assistant from scratch to serve as a high-speed study aid and research tool for law students.',
      'Integrated the Groq API for ultra-low latency inference of Large Language Models (LLMs), optimizing system prompts to generate precise, context-aware legal explanations and summaries. Built a custom backend using Dart Shelf paired with a responsive Flutter frontend, applying MVC and Repository design patterns to ensure a clean, decoupled, and maintainable codebase.',
      'Designed and managed an unstructured data layer using MongoDB to efficiently store and index session chat histories, user profiles, and contextual state.',
    ],
  },
  {
    id: 'draw-to-text-app',
    company: 'Freelance Project',
    role: 'Flutter Developer',
    period: 'April 2025 - May 2025',
    description: 'Architected and developed a complex drawing-to-text application from scratch.',
    achievements: [
      'Architected and developed a complex drawing-to-text application from scratch to replace traditional word processors on Android, focusing on a simple and user-friendly experience.',
      'Engineered the custom painting interface and dynamic text rendering from the ground up, solving complex challenges in element positioning and movement.',
      'Implemented core features including dynamic text auto-resizing, rich formatting, PDF export, and a robust undo/redo system with a stack-based history manager.',
      'Optimized application performance to ensure a smooth UI despite the computational load of managing a dynamic canvas with multiple elements.',
    ],
  },
];

