export interface Project {
  id: string;
  title: string;
  shortSummary: string;
  description: string;
  category: 'python' | 'ai-ml' | 'flutter' | 'web';
  technologies: string[];
  image: string;
  github?: string;
  demo?: string;
  featured: boolean;
}

export interface ExperienceLink {
  name: string;
  url: string;
}

export interface Experience {
  id: string;
  company: string;
  role: string;
  period: string;
  summary: string;
  achievements: string[];
  links?: ExperienceLink[];
}

export interface SkillItem {
  name: string;
  note: string;
}

export interface SkillBentoGroup {
  id: string;
  index: string;
  title: string;
  tagline: string;
  accent?: boolean;
  skills: SkillItem[];
}

export interface SocialLink {
  platform: string;
  url: string;
}
