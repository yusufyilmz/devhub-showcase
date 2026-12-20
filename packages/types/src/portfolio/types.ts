import type { Database } from "../supabase/types";

type CompanyRow = Database["public"]["Tables"]["companies"]["Row"];

export interface ProjectWithSkills {
  description?: string;
  id: string;
  skills: Skill[];
  title: string;
}

export interface ProjectWithCompanyAndSkills {
  company: CompanyRow;
  description: string;
  id: string;
  imageUrl: string | null;
  link: string | null;
  public: boolean;
  role: string;
  skills: Skill[];
  sourceUrl?: string | null;
  title: string;
}

export interface ExperienceWithCompanyProjectAndSkills {
  achievements: string[];
  company: CompanyRow;
  companyId: string | null;
  createdAt: string;
  finishedAt: string | null;
  id: string;
  projects: ProjectWithSkills[];
  role: string;
  startedAt: string;
  updatedAt: string | null;
}

export interface Skill {
  createdAt: string;
  experienceYear: string | null;
  id: string;
  name: string | null;
  projects: Project[];
  type: string;
  updatedAt: string;
}

export interface Company {
  createdAt: string;
  experiences: Experience[];
  id: string;
  link: string;
  name: string;
  projects: Project[];
  updatedAt: string;
}

export interface Project {
  company: Company | null;
  companyId: string | null;
  createdAt: string;
  description: string;
  experience: Experience | null;
  experienceId: string | null;
  id: string;
  imageUrl: string | null;
  link: string | null;
  public: boolean;
  role: string;
  skills: Skill[];
  title: string;
  updatedAt: string;
}

export interface Experience {
  achievements: string[];
  company: Company | null;
  companyId: string | null;
  createdAt: string;
  finishedAt: string | null;
  id: string;
  projects: Project[];
  role: string;
  skills: Skill[];
  startedAt: string;
  updatedAt: string;
}

export interface Education {
  createdAt: string;
  degree: string;
  description: string | null;
  fieldOfStudy: string;
  finishedAt: string | null;
  gpa: string | null;
  id: string;
  institution: string;
  institutionLink: string;
  startedAt: string;
  updatedAt: string;
}

export interface Referral {
  contactInfo: string | null;
  createdAt: string;
  feedback: string | null;
  id: string;
  name: string | null;
  recommendation: string | null;
  relationship: string | null;
  review?: Review | null;
  sessionId: string;
  updatedAt: string;
}

export interface Review {
  comment: string | null;
  createdAt: string;
  id: string;
  referral: Referral | null;
  referralId: string;
  state: ReviewState;
  updatedAt: string;
}

export const ReviewState = {
  APPROVED: "APPROVED",
  PENDING: "PENDING",
  REJECTED: "REJECTED",
} as const;

export type ReviewState = (typeof ReviewState)[keyof typeof ReviewState];

export type ReviewWithReferrals = {
  id: string;
  createdAt: string;
  updatedAt: string;
  comment: string | null;
  state: ReviewState;
  referralId: string;
  referral: Referral;
};

export type PageResources = {
  experiences: ExperienceWithCompanyProjectAndSkills[];
  projects: ProjectWithCompanyAndSkills[];
  educations: Education[];
  referrals: Referral[];
  skills: Record<string, Skill[]>;
};

export abstract class ResourceService<T> {
  abstract createGPTModal?(): Promise<string>;
  abstract getById?(id: string): Promise<T | null>;
  abstract getAll(): Promise<T[]>;
  abstract create?(item: T): Promise<T>;
  abstract update?(id: string, item: T): Promise<T>;
}
