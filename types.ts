export interface User {
  username: string;
  email: string;
  passwordHash: string; // Storing hash, not plain text
  salt: string;
}

export interface AuthResponse {
  success: boolean;
  message?: string;
  user?: Omit<User, 'passwordHash' | 'salt'>;
}

export interface Project {
  id: number;
  title: string;
  description: string;
  role: string;
  tools: string[];
  steps: string[];
  impact: string;
  repoLink?: string;
  demoLink?: string;
}

export interface Job {
  id: number;
  title: string;
  company: string;
  location: string;
  duration: string;
  details: string[];
}

export interface Certification {
  id: number;
  name: string;
  issuer: string;
  year: string;
  description?: string;
}

export interface BlogPost {
  id: number;
  title: string;
  summary: string;
  readTime: string;
  date: string;
}