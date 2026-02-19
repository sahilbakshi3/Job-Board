import { useState, useEffect, useCallback, useRef } from 'react';
import { Job, PaginatedResponse } from '@/types';
import { API_BASE, MAX_PAGES_TO_FETCH } from '@/utils/constants';

interface UseJobsReturn {
  allJobs: Job[];
  loading: boolean;
  error: string | null;
  retry: () => void;
}

// Module-level cache so it persists across remounts
const pageCache = new Map<number, PaginatedResponse>();
let cachedJobs: Job[] | null = null;

export function useJobs(): UseJobsReturn {
  const [allJobs, setAllJobs] = useState<Job[]>(cachedJobs ?? []);
  const [loading, setLoading] = useState<boolean>(!cachedJobs);
  const [error, setError] = useState<string | null>(null);
  const retryKey = useRef(0);

  const fetchPage = useCallback(async (page: number): Promise<PaginatedResponse> => {
    if (pageCache.has(page)) return pageCache.get(page)!;
    const res = await fetch(`${API_BASE}?page=${page}`);
    if (!res.ok) throw new Error(`API error ${res.status}`);
    const data: PaginatedResponse = await res.json();
    pageCache.set(page, data);
    return data;
  }, []);

  const load = useCallback(async () => {
    if (cachedJobs) {
      setAllJobs(cachedJobs);
      setLoading(false);
      return;
    }
    setLoading(true);
    setError(null);
    try {
      const first = await fetchPage(1);
      const jobs: Job[] = [...(first.data ?? [])];
      const lastPage = Math.min(first.last_page ?? 1, MAX_PAGES_TO_FETCH);
      if (lastPage > 1) {
        const pageNums = Array.from({ length: lastPage - 1 }, (_, i) => i + 2);
        const rest = await Promise.all(pageNums.map((p) => fetchPage(p)));
        rest.forEach((r) => jobs.push(...(r.data ?? [])));
      }
      cachedJobs = jobs;
      setAllJobs(jobs);
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Unknown error');
    } finally {
      setLoading(false);
    }
  }, [fetchPage]);

  useEffect(() => {
    load();
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [retryKey.current]);

  const retry = useCallback(() => {
    cachedJobs = null;
    pageCache.clear();
    retryKey.current += 1;
    load();
  }, [load]);

  return { allJobs, loading, error, retry };
}
