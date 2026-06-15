export interface Experience {
  id: string;
  company: string;
  role: string;
  location: string;
  period: string;
  startDate: string;
  endDate?: string;
  current?: boolean;
  situation: string;
  task: string;
  approach: string[];
  results: string[];
  tags: string[];
  links?: {
    github?: string;
    demo?: string;
    article?: string;
  };
}
