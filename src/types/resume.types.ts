/**
 * Centralized resume type definitions
 * Single source of truth for all resume data
 */

export interface PersonalInformation {
  fullName: string;
  professionalTitle: string;
  location: string;
  email: string;
  phone?: string;
  github: string;
  linkedin: string;
  portfolio: string;
  profileImage?: string;
}

export interface SkillCategory {
  category: string;
  skills: string[];
}

export interface Experience {
  position: string;
  organization: string;
  location?: string;
  period: string;
  description: string;
  achievements: string[];
  technologies?: string[];
  type: "training" | "freelance" | "employment" | "academic";
}

export interface Project {
  title: string;
  description: string;
  technologies: string[];
  achievements: string[];
  liveDemo?: string;
  github?: string;
  year?: string;
}

export interface Education {
  degree: string;
  institution: string;
  location: string;
  period: string;
  coursework?: string[];
  expectedGraduation?: string;
}

export interface Certification {
  title: string;
  issuer: string;
  date: string;
  verificationUrl?: string;
  credentialType?: string;
}

export interface Language {
  name: string;
  proficiency: "Native" | "Fluent" | "Professional" | "Intermediate" | "Basic";
}

export interface SoftSkill {
  name: string;
}

export interface ResumeData {
  personal: PersonalInformation;
  summary: string;
  skills: SkillCategory[];
  experience: Experience[];
  projects: Project[];
  education: Education[];
  certifications: Certification[];
  languages: Language[];
  softSkills: SoftSkill[];
  availability: {
    openToInternships: boolean;
    openToFreelance: boolean;
    openToFullTime: boolean;
  };
}
