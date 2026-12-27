import { SkillBentoGroup } from '../types';

export const skillBentoGroups: SkillBentoGroup[] = [
  {
    id: 'mobile',
    index: '01',
    title: 'Mobile & Cross-Platform',
    tagline: 'Snappy iOS & Android apps that work offline and feel native.',
    accent: true,
    skills: [
      { name: 'Flutter', note: '8+ production apps shipped' },
      { name: 'Dart', note: 'Primary mobile & CLI language' },
      { name: 'Offline-First', note: 'POS sync + local caching' },
      { name: 'Hardware POS', note: 'Sunmi & PAX Bluetooth/USB print' },
      { name: 'GetX / Provider', note: 'Clean reactive state management' },
    ],
  },
  {
    id: 'ai-ml',
    index: '02',
    title: 'AI & Machine Learning',
    tagline: 'Practical ML models, LLM assistants & on-device computer vision.',
    skills: [
      { name: 'Python', note: 'ML pipelines, automation & APIs' },
      { name: 'LLMs & Groq', note: 'Low-latency AI study & chat tools' },
      { name: 'TensorFlow Lite', note: 'On-device mobile vision models' },
      { name: 'Scikit-Learn', note: 'Forecasting & tabular modeling' },
      { name: 'Jupyter / Colab', note: 'Rapid experiments & tuning' },
    ],
  },
  {
    id: 'backend',
    index: '03',
    title: 'Backend & APIs',
    tagline: 'Reliable servers, real-time sockets & clean REST architecture.',
    skills: [
      { name: 'Django', note: 'Auth, REST APIs & admin systems' },
      { name: 'Flask', note: 'Lightweight ML model serving' },
      { name: 'Dart Shelf', note: 'Typed backends in pure Dart' },
      { name: 'RESTful APIs', note: 'Versioned, documented endpoints' },
      { name: 'WebSockets', note: 'Real-time live updates & chat' },
    ],
  },
  {
    id: 'data-tools',
    index: '04',
    title: 'Databases & Tooling',
    tagline: 'Solid data storage, crash monitoring & clean shipping habits.',
    skills: [
      { name: 'PostgreSQL', note: 'Relational production databases' },
      { name: 'MongoDB', note: 'Flexible document & chat stores' },
      { name: 'Firebase', note: 'Crashlytics, Remote Config & Auth' },
      { name: 'SQLite', note: 'Fast on-device local persistence' },
      { name: 'Git & GitHub', note: 'Branching, PRs & CI workflows' },
    ],
  },
];
