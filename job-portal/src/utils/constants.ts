export const API_BASE = 'https://jsonfakery.com/jobs/paginated';
export const JOBS_PER_PAGE = 10;
export const INFINITE_BATCH = 10;
export const DEBOUNCE_MS = 500;
export const MAX_PAGES_TO_FETCH = 10;

export const EMPLOYMENT_TYPES = [
  'Full-Time',
  'Part-Time',
  'Contract',
  'Internship',
] as const;

export const SORT_OPTIONS = [
  { value: 'newest', label: '⬇ Newest First' },
  { value: 'oldest', label: '⬆ Oldest First' },
  { value: 'salary_high', label: '💰 Salary High → Low' },
  { value: 'salary_low', label: '💸 Salary Low → High' },
  { value: 'openings', label: '👥 Most Openings' },
] as const;

export const TYPE_COLORS: Record<string, string> = {
  'Full-Time': 'badge-green',
  'Part-Time': 'badge-blue',
  Contract: 'badge-orange',
  Internship: 'badge-purple',
};

export const DEFAULT_FILTERS = {
  search: '',
  location: '',
  employmentTypes: [] as string[],
  category: '',
  remoteOnly: false,
  salaryMin: 0,
  salaryMax: 999_999,
  minOpenings: 0,
  createdWithin: 0,
};
