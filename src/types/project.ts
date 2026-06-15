export interface Project {
  id: string;
  title: string;
  slug: string;
  description: string;
  longDescription?: string;
  image: string;
  tags: string[];
  technologies: string[];
  featured: boolean;
  date: string;
  github?: string;
  demo?: string;
  caseStudy?: string;
  metrics?: {
    label: string;
    value: string;
  }[];
  problem?: string;
  solution?: string;
  architecture?: string;
  results?: string[];
}
