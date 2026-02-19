interface Props {
  page: number;
  totalPages: number;
  total: number;
  perPage: number;
  onChange: (p: number) => void;
}

export function Pagination({ page, totalPages, total, perPage, onChange }: Props) {
  if (totalPages <= 1) return null;

  // Build page numbers with ellipsis
  const pages: (number | '...')[] = [];
  const delta = 2;
  for (let i = 1; i <= totalPages; i++) {
    if (
      i === 1 ||
      i === totalPages ||
      (i >= page - delta && i <= page + delta)
    ) {
      pages.push(i);
    } else if (pages[pages.length - 1] !== '...') {
      pages.push('...');
    }
  }

  const from = (page - 1) * perPage + 1;
  const to = Math.min(page * perPage, total);

  return (
    <div className="mt-8 space-y-3">
      <div className="flex items-center justify-center gap-1.5 flex-wrap">
        <button
          className="page-btn"
          disabled={page === 1}
          onClick={() => onChange(page - 1)}
          aria-label="Previous page"
        >
          ‹
        </button>
        {pages.map((p, i) =>
          p === '...' ? (
            <span key={`e${i}`} className="w-9 flex items-center justify-center text-muted text-sm">
              …
            </span>
          ) : (
            <button
              key={p}
              className={`page-btn ${page === p ? 'active' : ''}`}
              onClick={() => onChange(p)}
              aria-current={page === p ? 'page' : undefined}
            >
              {p}
            </button>
          )
        )}
        <button
          className="page-btn"
          disabled={page === totalPages}
          onClick={() => onChange(page + 1)}
          aria-label="Next page"
        >
          ›
        </button>
      </div>
      <p className="text-center text-xs text-muted">
        Showing {from}–{to} of {total.toLocaleString()} jobs
      </p>
    </div>
  );
}
