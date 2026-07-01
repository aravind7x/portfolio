export interface Project {
  title: string;
  subtitle: string;
  description: string;
  details: string[];
  techStack: string[];
  period: string;
  githubUrl?: string;
  liveUrl?: string;
  demoMetrics?: string;
}

export interface SkillCategory {
  title: string;
  skills: string[];
}

export interface Internship {
  role: string;
  company: string;
  period: string;
  bullets: string[];
}

export interface EducationItem {
  degree: string;
  institution: string;
  period: string;
  grade: string;
  location: string;
}

export interface Certification {
  title: string;
  issuer: string;
  date: string;
}

export interface Achievement {
  title: string;
  description: string;
}

export interface Message {
  role: "user" | "assistant";
  content: string;
  id: string;
}
