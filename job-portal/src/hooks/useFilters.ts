import { useState, useMemo } from 'react';
import { Filters, FilterChip, SortOption } from '@/types';
import { DEFAULT_FILTERS } from '@/utils/constants';
import { buildFilterChips } from '@/utils/helpers';
import { useDebounce } from './useDebounce';

export function useFilters() {
  const [filters, setFilters] = useState<Filters>(DEFAULT_FILTERS);
  const [sort, setSort] = useState<SortOption>('newest');
  const debouncedSearch = useDebounce(filters.search, 500);

  const chips: FilterChip[] = useMemo(
    () => buildFilterChips(filters, debouncedSearch),
    [filters, debouncedSearch]
  );

  function removeChip(key: string) {
    setFilters((prev) => {
      const next = { ...prev };
      if (key === 'search') next.search = '';
      else if (key === 'location') next.location = '';
      else if (key.startsWith('et_'))
        next.employmentTypes = next.employmentTypes.filter(
          (t) => t !== key.slice(3)
        );
      else if (key === 'category') next.category = '';
      else if (key === 'remote') next.remoteOnly = false;
      else if (key === 'salMin') next.salaryMin = 0;
      else if (key === 'salMax') next.salaryMax = 999_999;
      else if (key === 'openings') next.minOpenings = 0;
      else if (key === 'within') next.createdWithin = 0;
      return next;
    });
  }

  function resetAll() {
    setFilters({ ...DEFAULT_FILTERS });
  }

  return {
    filters,
    setFilters,
    sort,
    setSort,
    debouncedSearch,
    chips,
    removeChip,
    resetAll,
  };
}
