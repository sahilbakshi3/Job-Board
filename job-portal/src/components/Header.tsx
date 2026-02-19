import { Filters } from '@/types';

interface Props {
  filters: Filters;
  setFilters: React.Dispatch<React.SetStateAction<Filters>>;
  dark: boolean;
  onToggleTheme: () => void;
  onExportCSV: () => void;
  onExportPDF: () => void;
  onOpenSidebar: () => void;
}

export function Header({
  filters,
  setFilters,
  dark,
  onToggleTheme,
  onExportCSV,
  onExportPDF,
  onOpenSidebar,
}: Props) {
  return (
    <header className="surface-2 border-b border-base sticky top-0 z-40 backdrop-blur-md">
      <div className="max-w-screen-2xl mx-auto px-4 sm:px-6 h-16 flex items-center gap-3">
        {/* Logo */}
        <div className="flex items-center gap-2.5 flex-shrink-0">
          <div
            className="logo-dot w-8 h-8 rounded-lg flex items-center justify-center
                       text-gray-900 font-extrabold text-base"
            style={{ background: 'var(--accent)', fontFamily: 'Syne, sans-serif' }}
          >
            J
          </div>
          <span
            className="font-extrabold text-xl hidden sm:block"
            style={{ fontFamily: 'Syne, sans-serif' }}
          >
            JobBoard
          </span>
        </div>

        {/* Search */}
        <div className="flex-1 relative max-w-lg mx-2">
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted pointer-events-none text-sm">
            🔍
          </span>
          <input
            className="input-base pl-8"
            placeholder="Search jobs, companies, keywords..."
            value={filters.search}
            onChange={(e) =>
              setFilters((f) => ({ ...f, search: e.target.value }))
            }
          />
        </div>

        {/* Actions */}
        <div className="flex items-center gap-2 ml-auto flex-shrink-0">
          {/* Mobile filter btn */}
          <button
            className="btn-ghost btn btn-sm lg:hidden"
            onClick={onOpenSidebar}
          >
            ⚙ Filters
          </button>

          {/* Exports */}
          <button
            className="btn-ghost btn btn-sm hidden sm:inline-flex"
            onClick={onExportCSV}
            title="Export CSV"
          >
            📥 CSV
          </button>
          <button
            className="btn-ghost btn btn-sm hidden sm:inline-flex"
            onClick={onExportPDF}
            title="Export PDF"
          >
            📄 PDF
          </button>

          {/* Theme toggle */}
          <button
            className={`toggle-track ${!dark ? 'active' : ''}`}
            onClick={onToggleTheme}
            aria-label="Toggle dark mode"
            title="Toggle dark/light mode"
          >
            <span className="toggle-thumb" />
          </button>
          <span className="text-sm">{dark ? '🌙' : '☀️'}</span>
        </div>
      </div>
    </header>
  );
}
