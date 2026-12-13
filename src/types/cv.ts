export interface NavLinkItem {
  label: string;
  href: string;
}

export interface ProfileData {
  brandName: string;
  fullName: string;
  initials: string;
  roleBadge: string;
  location: string;
  headlineSub: string;
  avatarUrl: string;
  email: string;
  instagramUrl: string;
  linkedinUrl: string;
  githubUrl: string;
}

export interface TechMarqueeItem {
  name: string;
  category: string;
}

export interface AboutStat {
  value: string;
  label: string;
  detail: string;
}

export interface AboutData {
  eyebrow: string;
  heading: string;
  narrative: string;
  stats: AboutStat[];
}

export type ExperienceEduType = 'Experience' | 'Education';

export interface ExperienceEduItem {
  number: string;
  type: ExperienceEduType;
  title: string;
  organization: string;
  period: string;
  location: string;
  description: string;
  highlights: string[];
}

export type ProjectCategory =
  | 'Networking & Wireless'
  | 'Web & Systems'
  | 'AI & IoT';

export type ProjectFilter = 'All' | ProjectCategory;

export interface ProjectItem {
  number: string;
  title: string;
  category: ProjectCategory;
  year: string;
  tags: string[];
  summary: string;
  problem: string;
  solution: string;
  impact: string;
  badge?: string;
}

export type SkillCategory =
  | 'Telecom & RF'
  | 'Network Ops'
  | 'Software & Web'
  | 'AI & IoT'
  | 'Soft Skills';

export type SkillFilter = 'All' | SkillCategory;

export type SkillKind = 'Hard Skill' | 'Soft Skill';

export type SkillLevel = 'Advanced' | 'Proficient' | 'Intermediate';

export interface SkillItem {
  id: string;
  name: string;
  category: SkillCategory;
  kind: SkillKind;
  level: SkillLevel;
  summary: string;
  tools: string[];
}

export interface ProjectGalleryItem {
  src: string;
  alt: string;
  title: string;
  subtitle: string;
}

export interface CertificateItem {
  id: string;
  number: string;
  title: string;
  issuer: string;
  year: string;
  category: string;
  badgeLabel: string;
  imageUrl: string;
  summary: string;
}
