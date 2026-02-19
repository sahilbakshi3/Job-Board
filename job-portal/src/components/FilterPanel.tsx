import { useMemo } from 'react';
import { Job, Filters } from '@/types';
import { EMPLOYMENT_TYPES, TYPE_COLORS } from '@/utils/constants';
import { formatSalary } from '@/utils/helpers';

interface Props {
  jobs: Job[];
  filters: Filters;
  setFilters: React.Dispatch<React.SetStateAction<Filters>>;
  onClose?: () => void;
}

export function FilterPanel({ jobs, filters, setFilters, onClose }: Props) {
  const locations = useMemo(
    () => [...new Set(jobs.map((j) => j.location).filter(Boolean))].sort(),
    [jobs]
  );
  const categories = useMemo(
    () =>
      [...new Set(jobs.map((j) => j.job_category).filter(Boolean))].sort(),
    [jobs]
  );
  const maxSalary = useMemo(
    () => Math.max(...jobs.map((j) => j.salary_to || 0), 200_000),
    [jobs]
  );

  function toggleType(t: string) {
    setFilters((f) => ({
      ...f,
      employmentTypes: f.employmentTypes.includes(t)
        ? f.employmentTypes.filter((x) => x !== t)
        : [...f.employmentTypes, t],
    }));
  }

  function resetAll() {
    setFilters({
      search: '',
      location: '',
      employmentTypes: [],
      category: '',
      remoteOnly: false,
      salaryMin: 0,
      salaryMax: 999_999,
      minOpenings: 0,
      createdWithin: 0,
    });
  }

  return (
    <div className="p-5 space-y-6">
      {/* Panel header */}
      <div className="flex items-center justify-between">
        <h3
          className="font-bold text-lg"
          style={{ fontFamily: 'Syne, sans-serif' }}
        >
          Filters
        </h3>
        <div className="flex gap-2">
          <button className="btn-ghost btn btn-sm" onClick={resetAll}>
            Reset all
          </button>
          {onClose && (
            <button className="btn-ghost btn btn-sm lg:hidden" onClick={onClose}>
              ✕
            </button>
          )}
        </div>
      </div>

      {/* Location */}
      <div className="space-y-1.5">
        <label className="text-xs text-muted uppercase tracking-wider block">
          Location
        </label>
        <select
          className="input-base"
          value={filters.location}
          onChange={(e) =>
            setFilters((f) => ({ ...f, location: e.target.value }))
          }
        >
          <option value="">All locations</option>
          {locations.map((l) => (
            <option key={l}>{l}</option>
          ))}
        </select>
      </div>

      {/* Employment type */}
      <div className="space-y-2">
        <label className="text-xs text-muted uppercase tracking-wider block">
          Employment Type
        </label>
        {EMPLOYMENT_TYPES.map((t) => (
          <label
            key={t}
            className="flex items-center gap-2.5 cursor-pointer text-sm select-none"
          >
            <input
              type="checkbox"
              className="w-4 h-4 rounded accent-yellow-300 cursor-pointer"
              checked={filters.employmentTypes.includes(t)}
              onChange={() => toggleType(t)}
            />
            <span className={TYPE_COLORS[t] ?? 'badge'}>{t}</span>
          </label>
        ))}
      </div>

      {/* Category */}
      <div className="space-y-1.5">
        <label className="text-xs text-muted uppercase tracking-wider block">
          Job Category
        </label>
        <select
          className="input-base"
          value={filters.category}
          onChange={(e) =>
            setFilters((f) => ({ ...f, category: e.target.value }))
          }
        >
          <option value="">All categories</option>
          {categories.map((c) => (
            <option key={c}>{c}</option>
          ))}
        </select>
      </div>

      {/* Remote toggle */}
      <div className="flex items-center justify-between">
        <span className="text-sm font-medium">🌐 Remote Only</span>
        <button
          role="switch"
          aria-checked={filters.remoteOnly}
          className={`toggle-track ${filters.remoteOnly ? 'active' : ''}`}
          onClick={() =>
            setFilters((f) => ({ ...f, remoteOnly: !f.remoteOnly }))
          }
        >
          <span className="toggle-thumb" />
        </button>
      </div>

      {/* Salary range */}
      <div className="space-y-2">
        <label className="text-xs text-muted uppercase tracking-wider block">
          Salary Range
        </label>
        <div className="flex gap-2">
          <input
            type="number"
            className="input-base"
            placeholder="Min $"
            value={filters.salaryMin || ''}
            onChange={(e) =>
              setFilters((f) => ({ ...f, salaryMin: Number(e.target.value) || 0 }))
            }
          />
          <input
            type="number"
            className="input-base"
            placeholder="Max $"
            value={filters.salaryMax === 999_999 ? '' : filters.salaryMax}
            onChange={(e) =>
              setFilters((f) => ({
                ...f,
                salaryMax: Number(e.target.value) || 999_999,
              }))
            }
          />
        </div>
        <input
          type="range"
          min={0}
          max={maxSalary}
          step={5_000}
          value={filters.salaryMax === 999_999 ? maxSalary : filters.salaryMax}
          onChange={(e) =>
            setFilters((f) => ({ ...f, salaryMax: Number(e.target.value) }))
          }
        />
        <div className="flex justify-between text-xs text-muted">
          <span>$0</span>
          <span>{formatSalary(maxSalary)}+</span>
        </div>
      </div>

      {/* Min openings */}
      <div className="space-y-1.5">
        <label className="text-xs text-muted uppercase tracking-wider block">
          Minimum Openings
        </label>
        <input
          type="number"
          className="input-base"
          placeholder="0"
          min={0}
          value={filters.minOpenings || ''}
          onChange={(e) =>
            setFilters((f) => ({
              ...f,
              minOpenings: Number(e.target.value) || 0,
            }))
          }
        />
      </div>

      {/* Created within */}
      <div className="space-y-1.5">
        <label className="text-xs text-muted uppercase tracking-wider block">
          Posted Within
        </label>
        <select
          className="input-base"
          value={filters.createdWithin}
          onChange={(e) =>
            setFilters((f) => ({
              ...f,
              createdWithin: Number(e.target.value),
            }))
          }
        >
          <option value={0}>Any time</option>
          <option value={7}>Last 7 days</option>
          <option value={30}>Last 30 days</option>
        </select>
      </div>
    </div>
  );
}
