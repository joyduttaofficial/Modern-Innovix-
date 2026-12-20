export type ProjectStatus = 'Live' | 'In Development' | 'Concept';
export type PageType = 'home' | 'services' | 'projects' | 'about' | 'blogs' | 'contact' | 'service' | 'blogPost' | 'privacy' | 'terms' | 'notFound';

export interface Project {
  id: string;
  title: string;
  category: string;
  websiteUrl?: string;
  appStoreUrl?: string;
  playStoreUrl?: string;
  description: string;
  fullDescription?: string;
  featureTags: string[];
  status: ProjectStatus;
  mockupUrl: string;
  galleryUrls?: string[];
  awardText?: string;
  showOnHome?: boolean;
  homeOrder?: number;
  createdAt?: string;
}

export interface ServiceProcessStep {
  stepNumber: string;
  title: string;
  description: string;
}

export interface Service {
  id: string;
  number: string;
  title: string;
  subtitle?: string;
  description: string;
  fullDescription: string;
  features: string[];
  benefits?: string[];
  techStack?: string[];
  processSteps?: ServiceProcessStep[];
  estimatedTimeline?: string;
  iconName: string;
  galleryUrls?: string[];
}

export interface BlogPost {
  id: string;
  title: string;
  category: string;
  readTime: string;
  date: string;
  shortDescription: string;
  content: string;
  imageUrl: string;
  galleryUrls?: string[];
  published: boolean;
  isoDate?: string;
  createdAt?: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface Statistic {
  id: string;
  value: string;
  label: string;
  description?: string;
  visible: boolean;
}

export interface ProjectInquiry {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  company: string;
  service: string;
  budget: string;
  details: string;
  createdAt: string;
  status: 'New' | 'Contacted' | 'Closed';
}

export interface CompanyInfo {
  name: string;
  logoUrl?: string;
  tagline: string;
  altHeroMessage: string;
  brandPositioning: string;
  email: string;
  phone: string;
  whatsapp: string;
  location: string;
  website: string;
  facebook: string;
  linkedin: string;
  instagram: string;
  youtube: string;
  heroHeadline: string;
  heroHighlightWord: string;
  heroSubheadline: string;
  founderName?: string;
  founderTitle?: string;
  founderBio?: string;
  founderImageUrl?: string;
  aboutImageUrl?: string;
  aboutGalleryUrls?: string[];
  heroGalleryUrls?: string[];
}
