export interface Project {
  slug: string;
  index: string;
  titleEn: string;
  titleKo: string;
  description: string;
  period: string;
  tags: string[];
  thumbnail?: string;
}

export interface WritingPost {
  title: string;
  description: string;
  url: string;
  date: string;
  platform: string;
}

export interface Fragment {
  type: "metric" | "story";
  headline: string;
  body?: string;
  value?: string;
  unit?: string;
}

export interface ExperienceItem {
  company: string;
  companyEn: string;
  period: string;
  role: string;
  bullets: string[];
}

export interface EducationItem {
  school: string;
  degree: string;
  period: string;
}

export interface Award {
  name: string;
  year: string;
  category: string;
  issuer: string;
}

export interface Profile {
  nameKo: string;
  nameEn: string;
  tagline: string;
  subCopy: string;
  currentRole: string;
  currentCompanyUrl: string;
  location: string;
  email: string;
  linkedin: string;
  notion: string;
}
