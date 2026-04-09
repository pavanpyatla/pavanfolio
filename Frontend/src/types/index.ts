export interface Project {
  id: string;
  title: string;
  description: string;
  longDescription: string;
  techStack: string[];
  githubUrl?: string;
  liveUrl?: string;
  image?: string;
  featured: boolean;
  color: string;
  icon: string;
}

export interface Skill {
  name: string;
  level: number;
  icon?: string;
  color: string;
}

export interface SkillCategory {
  category: string;
  icon: string;
  skills: string[];
  color: string;
}

export interface Achievement {
  title: string;
  description: string;
  icon: string;
  color: string;
  date?: string;
}

export interface Certification {
  title: string;
  issuer: string;
  icon: string;
  color: string;
  year: string;
  fileUrl?: string;
}

export interface NavItem {
  label: string;
  href: string;
}

export interface ContactFormData {
  name: string;
  email: string;
  message: string;
}
