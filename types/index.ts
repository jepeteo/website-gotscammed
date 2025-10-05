/**
 * Type definitions for GotScammed.org
 */

export type ScamType = {
  id: string;
  title: string;
  slug: string;
  description: string;
  excerpt?: string;
  redFlags: string[];
  preventionTips: string[];
  examples?: string[];
  category: ScamCategory;
  severity: "low" | "medium" | "high" | "critical";
  publishedAt: Date;
  updatedAt?: Date;
};

export type ScamCategory = 
  | "phishing"
  | "romance"
  | "investment"
  | "shopping"
  | "phone"
  | "job"
  | "crypto"
  | "tech-support"
  | "other";

export type Guide = {
  id: string;
  title: string;
  slug: string;
  description: string;
  excerpt?: string;
  content: string;
  category: GuideCategory;
  checklists?: Checklist[];
  downloadable?: string;
  publishedAt: Date;
  updatedAt?: Date;
};

export type GuideCategory = 
  | "online-safety"
  | "shopping"
  | "social-media"
  | "website-verification"
  | "general";

export type Checklist = {
  title: string;
  items: string[];
};

export type Alert = {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  scamType?: ScamCategory;
  severity: "info" | "warning" | "critical";
  publishedAt: Date;
  tags: string[];
};

export type Resource = {
  id: string;
  title: string;
  category: ResourceCategory;
  url: string;
  description: string;
  region?: string;
};

export type ResourceCategory = 
  | "reporting"
  | "tools"
  | "security"
  | "legal"
  | "support";

export type LegalPage = {
  title: string;
  slug: string;
  content: string;
  lastUpdated: Date;
};

export type NavItem = {
  name: string;
  href: string;
  icon?: string;
  children?: NavItem[];
};

export type ContactFormData = {
  name: string;
  email: string;
  subject: string;
  message: string;
  consent: boolean;
};

export type ReportFormData = {
  country: string;
  scamType: ScamCategory;
  description: string;
  reportedTo?: string;
};
