export interface Job {
  id: string;
  title: string;
  description: string;
  company: string;
  location: string;
  salary_from: number;
  salary_to: number;
  employment_type: string;
  application_deadline: string;
  qualifications: string;
  contact: string;
  job_category: string;
  is_remote_work: number;
  openings?: number;
  created_at?: string;
}

export interface PaginatedResponse {
  data: Job[];
  current_page: number;
  last_page: number;
  per_page: number;
  total: number;
  from: number;
  to: number;
}

export interface Filters {
  search: string;
  location: string;
  employmentTypes: string[];
  category: string;
  remoteOnly: boolean;
  salaryMin: number;
  salaryMax: number;
  minOpenings: number;
  createdWithin: number; // 0 = any, 7, 30
}

export type SortOption =
  | 'newest'
  | 'oldest'
  | 'salary_high'
  | 'salary_low'
  | 'openings';

export type ViewMode = 'pagination' | 'infinite';

export interface FilterChip {
  key: string;
  label: string;
}
