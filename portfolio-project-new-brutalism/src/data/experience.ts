import { Experience } from '../types';

export const experiences: Experience[] = [
  {
    id: '01-technologies',
    company: '01 Technologies',
    role: 'Lead Mobile App Developer',
    period: 'Dec 2025 — Present',
    summary:
      'Took two offline-first POS apps (Admin & Checkout) from zero to Google Play Store in 5 months—complete with Bluetooth/USB receipt printing.',
    achievements: [
      'Architected & shipped 01POS Admin and 01POS Checkout to the Play Store in 5 months.',
      'Built offline-first sync + hardware integrations for Sunmi & PAX Bluetooth/USB printers.',
      'Monitored live release health with Firebase Crashlytics, Performance & Remote Config.',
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
    period: 'Feb 2024 — Present',
    summary:
      'Shipped 8+ Flutter apps from scratch and modernized legacy fintech & video-conferencing products.',
    achievements: [
      'Built 8+ production Flutter apps with responsive layouts and custom animations.',
      'Rebuilt legacy apps with updated packages, modern UIs, REST APIs & WebSockets.',
      'Managed state with GetX & Provider and added local caching for snappier UX.',
    ],
    links: [
      { name: 'MEGA Cheap Data', url: 'https://play.google.com/store/apps/details?id=a5starcompany.com.megacheapdata' },
    ],
  },
  {
    id: 'spe-dseat-datathon',
    company: 'SPE DSEAT Datathon',
    role: 'Team Lead & ML Engineer',
    period: 'May 2026 — Jun 2026',
    summary:
      'Led a technical team building physics-informed Python ML models for geological forecasting.',
    achievements: [
      'Owned end-to-end preprocessing, feature engineering, and hyperparameter tuning.',
      'Tuned regression & classification pipelines for high accuracy under tight data limits.',
    ],
  },
  {
    id: 'osusupay',
    company: 'Osusupay',
    role: 'Freelance Flutter Developer',
    period: 'Jul 2025 — Sep 2025',
    summary:
      'Redesigned core fintech mobile screens and wired up REST APIs with smooth UI motion.',
    achievements: [
      'Partnered with design to ship refreshed screens and micro-animations.',
      'Integrated RESTful APIs and tightened overall app responsiveness.',
    ],
  },
  {
    id: 'tech-law-club-lasu',
    company: 'Tech Law Club, LASU',
    role: 'Full-Stack AI Developer',
    period: 'Jun 2025 — Aug 2025',
    summary:
      'Built a fast AI legal study assistant using Groq LLM inference, Flutter, Dart Shelf & MongoDB.',
    achievements: [
      'Integrated Groq API for ultra-low latency legal explanations and summaries.',
      'Built a decoupled Dart Shelf backend + MongoDB session store with MVC patterns.',
    ],
  },
  {
    id: 'draw-to-text-app',
    company: 'Freelance Project',
    role: 'Flutter Developer',
    period: 'Apr 2025 — May 2025',
    summary:
      'Engineered a custom drawing-to-text canvas app on Android with rich formatting & PDF export.',
    achievements: [
      'Built custom painting canvas, dynamic text auto-resizing & undo/redo history stack.',
      'Added PDF export while keeping multi-element canvas rendering smooth.',
    ],
  },
];
