import { useState, useMemo, useEffect, useRef, useCallback } from 'react';
import { Job, SortOption, ViewMode } from '@/types';
import { JOBS_PER_PAGE, SORT_OPTIONS, INFINITE_BATCH } from '@/utils/constants';
import { applyFilters } from '@/utils/helpers';
import { exportCSV, exportPDF } from '@/utils/export';
import { useJobs } from '@/hooks/useJobs';
import { useTheme } from '@/hooks/useTheme';
import { useFilters } from '@/hooks/useFilters';

import { Header } from '@/components/Header';
import { FilterPanel } from '@/components/FilterPanel';
import { JobCard } from '@/components/JobCard';
import { JobModal } from '@/components/JobModal';
import { SkeletonCard } from '@/components/SkeletonCard';
import { Pagination } from '@/components/Pagination';
import { FilterChipsBar } from '@/components/FilterChipsBar';
import { Toast } from '@/components/Toast';

export default function App() {
  const { dark, toggle: toggleTheme } = useTheme();
  const { allJobs, loading, error, retry } = useJobs();

  const {
    filters,
    setFilters,
    sort,
    setSort,
    debouncedSearch,
    chips,
    removeChip,
    resetAll,
  } = useFilters();

  const [viewMode, setViewMode] = useState<ViewMode>('pagination');
  const [page, setPage] = useState(1);
  const [infiniteCount, setInfiniteCount] = useState(INFINITE_BATCH);
  const [selectedJob, setSelectedJob] = useState<Job | null>(null);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const loaderRef = useRef<HTMLDivElement>(null);

  // Filtered + sorted jobs (memoized for performance)
  const processed = useMemo(() => {
    const filtered = applyFilters(allJobs, filters, debouncedSearch);
    return filtered.sort((a, b) => {
      switch (sort as SortOption) {
        case 'newest':
          return (
            new Date(b.created_at ?? 0).getTime() -
            new Date(a.created_at ?? 0).getTime()
          );
        case 'oldest':
          return (
            new Date(a.created_at ?? 0).getTime() -
            new Date(b.created_at ?? 0).getTime()
          );
        case 'salary_high':
          return (b.salary_to ?? 0) - (a.salary_to ?? 0);
        case 'salary_low':
          return (a.salary_from ?? 0) - (b.salary_from ?? 0);
        case 'openings':
          return (b.openings ?? 0) - (a.openings ?? 0);
        default:
          return 0;
      }
    });
  }, [allJobs, filters, debouncedSearch, sort]);

  // Reset page on filter changes
  useEffect(() => {
    setPage(1);
    setInfiniteCount(INFINITE_BATCH);
  }, [processed.length]);

  // Infinite scroll observer
  useEffect(() => {
    if (viewMode !== 'infinite' || !loaderRef.current) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setInfiniteCount((c) => Math.min(c + INFINITE_BATCH, processed.length));
        }
      },
      { threshold: 0.1 }
    );
    observer.observe(loaderRef.current);
    return () => observer.disconnect();
  }, [viewMode, processed.length]);

  // Derived display slices
  const totalPages = Math.ceil(processed.length / JOBS_PER_PAGE);
  const pagedJobs = processed.slice((page - 1) * JOBS_PER_PAGE, page * JOBS_PER_PAGE);
  const infiniteJobs = processed.slice(0, infiniteCount);
  const displayJobs = viewMode === 'pagination' ? pagedJobs : infiniteJobs;

  const showToast = useCallback((msg: string) => setToast(msg), []);

  function handleExportCSV() {
    exportCSV(processed);
    showToast('✓ CSV exported successfully!');
  }

  function handleExportPDF() {
    exportPDF(processed, chips, filters);
    showToast('✓ PDF ready to print!');
  }

  return (
    <div className="min-h-screen surface-1 flex flex-col">
      <Header
        filters={filters}
        setFilters={setFilters}
        dark={dark}
        onToggleTheme={toggleTheme}
        onExportCSV={handleExportCSV}
        onExportPDF={handleExportPDF}
        onOpenSidebar={() => setSidebarOpen(true)}
      />

      <div className="flex flex-1 max-w-screen-2xl mx-auto w-full">
        {/* Sidebar overlay on mobile */}
        {sidebarOpen && (
          <div
            className="fixed inset-0 bg-black/60 z-40 lg:hidden"
            onClick={() => setSidebarOpen(false)}
          />
        )}

        {/* Sidebar */}
        <aside
          className={`
            w-72 flex-shrink-0 surface-2 border-r border-base overflow-y-auto
            fixed top-0 bottom-0 left-0 z-50 transition-transform duration-300 pt-16
            lg:static lg:translate-x-0 lg:z-auto lg:pt-0
            ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}
          `}
        >
          <FilterPanel
            jobs={allJobs}
            filters={filters}
            setFilters={setFilters}
            onClose={() => setSidebarOpen(false)}
          />
        </aside>

        {/* Main content */}
        <main className="flex-1 p-4 sm:p-6 overflow-hidden">
          {/* Controls row */}
          <div className="flex flex-wrap items-center gap-3 mb-4">
            {/* Stats */}
            <div className="surface-3 rounded-xl px-4 py-2.5 border border-base flex-1 min-w-0">
              <span
                className="font-bold text-lg"
                style={{ fontFamily: 'Syne, sans-serif' }}
              >
                {processed.length.toLocaleString()}
              </span>
              <span className="text-muted text-sm ml-2">
                {loading
                  ? 'loading…'
                  : `jobs found${allJobs.length > 0 ? ` of ${allJobs.length.toLocaleString()} total` : ''}`}
              </span>
            </div>

            {/* Sort */}
            <select
              className="input-base w-auto flex-shrink-0"
              value={sort}
              onChange={(e) => setSort(e.target.value as SortOption)}
            >
              {SORT_OPTIONS.map((o) => (
                <option key={o.value} value={o.value}>
                  {o.label}
                </option>
              ))}
            </select>

            {/* View mode toggle */}
            <div className="flex surface-3 rounded-xl p-1 border border-base flex-shrink-0">
              {(['pagination', 'infinite'] as ViewMode[]).map((m) => (
                <button
                  key={m}
                  onClick={() => setViewMode(m)}
                  className="btn btn-sm rounded-lg transition-all"
                  style={{
                    background:
                      viewMode === m ? 'var(--accent)' : 'transparent',
                    color: viewMode === m ? '#0d0d0f' : undefined,
                    border: 'none',
                  }}
                >
                  {m === 'pagination' ? '📄 Pages' : '♾ Scroll'}
                </button>
              ))}
            </div>

            {/* Mobile exports */}
            <div className="flex gap-2 sm:hidden">
              <button className="btn-ghost btn btn-sm" onClick={handleExportCSV}>
                📥
              </button>
              <button className="btn-ghost btn btn-sm" onClick={handleExportPDF}>
                📄
              </button>
            </div>
          </div>

          {/* Active filter chips */}
          <FilterChipsBar chips={chips} onRemove={removeChip} onClearAll={resetAll} />

          {/* Error state */}
          {error && (
            <div className="mb-4 p-4 rounded-xl border border-red-800/50 bg-red-950/30 text-red-400 text-sm flex items-center justify-between">
              <span>⚠ {error}</span>
              <button
                className="btn-ghost btn btn-sm"
                onClick={retry}
                style={{ color: 'var(--accent)' }}
              >
                Retry
              </button>
            </div>
          )}

          {/* Job Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
            {loading
              ? Array.from({ length: 6 }).map((_, i) => (
                  <SkeletonCard key={i} />
                ))
              : displayJobs.map((job) => (
                  <JobCard key={job.id} job={job} onClick={setSelectedJob} />
                ))}
          </div>

          {/* Empty state */}
          {!loading && processed.length === 0 && (
            <div className="text-center py-20">
              <div className="text-5xl mb-4">🔍</div>
              <h3
                className="font-bold text-xl mb-2"
                style={{ fontFamily: 'Syne, sans-serif' }}
              >
                No jobs found
              </h3>
              <p className="text-muted mb-4">
                Try adjusting your filters or search terms
              </p>
              <button className="btn-accent btn" onClick={resetAll}>
                Clear all filters
              </button>
            </div>
          )}

          {/* Infinite scroll sentinel */}
          {viewMode === 'infinite' && !loading && (
            <div ref={loaderRef} className="py-8 text-center">
              {infiniteCount < processed.length ? (
                <span className="text-muted text-sm">Loading more…</span>
              ) : processed.length > 0 ? (
                <span className="text-muted text-sm">
                  ✓ All {processed.length.toLocaleString()} jobs loaded
                </span>
              ) : null}
            </div>
          )}

          {/* Pagination */}
          {viewMode === 'pagination' && !loading && (
            <Pagination
              page={page}
              totalPages={totalPages}
              total={processed.length}
              perPage={JOBS_PER_PAGE}
              onChange={(p) => {
                setPage(p);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
            />
          )}
        </main>
      </div>

      {/* Job detail modal */}
      {selectedJob && (
        <JobModal job={selectedJob} onClose={() => setSelectedJob(null)} />
      )}

      {/* Toast */}
      {toast && <Toast message={toast} onDone={() => setToast(null)} />}
    </div>
  );
}
  