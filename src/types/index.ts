export interface Project {
  id: string;
  title: string;
  description: string;
  longDescription?: string;
  technologies: string[];
  github?: string;
  live?: string;
  featured: boolean;
  category: 'web' | 'blockchain' | 'ai' | 'mobile';
  metrics?: {
    [key: string]: string;
  };
  year: string;
}

export interface Experience {
  id: string;
  company: string;
  role: string;
  period: string;
  year: string;
  description: string[];
  technologies: string[];
}

export interface Skill {
  name: string;
  level: number; // 0-100
  category: 'language' | 'framework' | 'tool' | 'domain';
}

export interface BlogPost {
  id: string;
  title: string;
  description: string;
  date: string;
  tags: string[];
  readTime: number;
  slug: string;
}