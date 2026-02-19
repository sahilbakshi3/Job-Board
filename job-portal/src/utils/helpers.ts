import { Job, Filters, FilterChip } from '@/types';

export function formatSalary(n?: number): string {
  if (!n) return '—';
  return '$' + n.toLocaleString();
}

export function daysSince(dateStr?: string): number {
  if (!dateStr) return 999;
  return Math.floor((Date.now() - new Date(dateStr).getTime()) / 86_400_000);
}

export function parseQualifications(q: string): string[] {
  try {
    const parsed = JSON.parse(q);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function csvEscape(v: unknown): string {
  const s = String(v ?? '');
  return s.includes(',') || s.includes('"') || s.includes('\n')
    ? `"${s.replace(/"/g, '""')}"`
    : s;
}

export function applyFilters(jobs: Job[], filters: Filters, search: string): Job[] {
  const s = search.toLowerCase().trim();
  return jobs.filter((j) => {
    if (
      s &&
      !`${j.title} ${j.company} ${j.description}`.toLowerCase().includes(s)
    )
      return false;
    if (filters.location && j.location !== filters.location) return false;
    if (
      filters.employmentTypes.length &&
      !filters.employmentTypes.includes(j.employment_type)
    )
      return false;
    if (filters.category && j.job_category !== filters.category) return false;
    if (filters.remoteOnly && j.is_remote_work != 1) return false;
    if (filters.salaryMin && (j.salary_to || 0) < filters.salaryMin)
      return false;
    if (
      filters.salaryMax < 999_999 &&
      (j.salary_from || 0) > filters.salaryMax
    )
      return false;
    if (filters.minOpenings && (j.openings || 0) < filters.minOpenings)
      return false;
    if (
      filters.createdWithin &&
      daysSince(j.created_at) > filters.createdWithin
    )
      return false;
    return true;
  });
}

export function buildFilterChips(
  filters: Filters,
  search: string
): FilterChip[] {
  const chips: FilterChip[] = [];
  if (search) chips.push({ key: 'search', label: `"${search}"` });
  if (filters.location)
    chips.push({ key: 'location', label: `📍 ${filters.location}` });
  filters.employmentTypes.forEach((t) =>
    chips.push({ key: `et_${t}`, label: t })
  );
  if (filters.category)
    chips.push({ key: 'category', label: `🗂 ${filters.category}` });
  if (filters.remoteOnly) chips.push({ key: 'remote', label: '🌐 Remote' });
  if (filters.salaryMin)
    chips.push({
      key: 'salMin',
      label: `Min ${formatSalary(filters.salaryMin)}`,
    });
  if (filters.salaryMax < 999_999)
    chips.push({
      key: 'salMax',
      label: `Max ${formatSalary(filters.salaryMax)}`,
    });
  if (filters.minOpenings)
    chips.push({
      key: 'openings',
      label: `≥${filters.minOpenings} openings`,
    });
  if (filters.createdWithin)
    chips.push({
      key: 'within',
      label: `Last ${filters.createdWithin}d`,
    });
  return chips;
}

export function companyInitial(company: string): string {
  return (company || '?').charAt(0).toUpperCase();
}

export function companyHue(company: string): number {
  return ((company || '').charCodeAt(0) * 17) % 360;
}

export function formatDate(dateStr?: string): string {
  if (!dateStr) return '';
  const d = daysSince(dateStr);
  if (d === 0) return 'Today';
  if (d === 1) return '1d ago';
  return `${d}d ago`;
}
