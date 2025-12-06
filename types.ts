export interface JobPost {
  id: string;
  title: string;
  organization: string;
  logoUrl: string;
  publishDate: string;
  deadline: string;
  category: string;
  location: string;
  isNew: boolean;
  description: string;
  link: string;
  details?: string;
  requirements?: string[];
  attachments?: string[];
}

export interface Category {
  id: string;
  name: string;
  count: number;
}

export interface QuickLink {
  name: string;
  url: string;
  icon?: string;
}