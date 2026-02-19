# JobBoard — Job Listing Portal

A modern, production-ready job listing portal built with React + Vite + TypeScript + Tailwind CSS.

## 🔗 Live URL

> **[https://your-deployment-url.vercel.app](https://your-deployment-url.vercel.app)**
> _(Update this after deployment)_

---

## 🚀 Setup Instructions

### Prerequisites
- Node.js 18+
- npm or pnpm

### Installation

```bash
git clone https://github.com/your-username/job-portal.git
cd job-portal
npm install
```

### Development

```bash
npm run dev
# Open http://localhost:5173
```

### Production Build

```bash
npm run build
npm run preview
```

### Deploy to Vercel

```bash
npm install -g vercel
vercel
```

---

## 🛠 Tech Stack

| Layer | Choice |
|---|---|
| Framework | React 18 |
| Build Tool | Vite 4 |
| Language | TypeScript (strict) |
| Styling | Tailwind CSS 3 |
| Icons | Lucide React |
| HTTP | Native `fetch` |
| Exports | Native browser CSV + Print PDF |

---

## 🏗 Architectural Decisions

### Component Architecture
```
src/
├── components/        # Pure UI components
│   ├── Header.tsx
│   ├── FilterPanel.tsx
│   ├── FilterChipsBar.tsx
│   ├── JobCard.tsx
│   ├── JobModal.tsx
│   ├── Pagination.tsx
│   ├── SkeletonCard.tsx
│   └── Toast.tsx
├── hooks/             # Custom hooks (logic separation)
│   ├── useJobs.ts     # API fetching + module-level cache
│   ├── useFilters.ts  # All filter state + chips
│   ├── useDebounce.ts # 500ms search debounce
│   └── useTheme.ts    # Dark/light mode + localStorage
├── utils/
│   ├── constants.ts   # API URL, sort options, type colors
│   ├── helpers.ts     # Pure functions: filter, format, parse
│   └── export.ts      # CSV + PDF export logic
├── types/index.ts     # All TypeScript interfaces
├── App.tsx            # Root layout + state orchestration
└── index.css          # Tailwind + design tokens (CSS vars)
```

### Performance & Caching
- **Module-level cache** in `useJobs.ts` — page responses are cached in a `Map` that survives React re-renders and remounts. All jobs are loaded once and stored in a `cachedJobs` variable.
- **`useMemo`** for filtering/sorting — recomputes only when `allJobs`, `filters`, `debouncedSearch`, or `sort` change.
- **Debounced search** — 500ms delay prevents excessive filtering on every keystroke.
- **Parallel API fetches** — all pages fetched with `Promise.all` for fast initial load.

### State Management
No external state library needed. Filter state lives in `useFilters`, job data in `useJobs`, and they're composed together in `App.tsx`. This keeps things simple and avoids unnecessary complexity.

### Design System
CSS custom properties (`--accent`, etc.) are used as design tokens in `index.css`, paired with Tailwind utility classes. This gives the consistency of a design system without a heavy library dependency.

---

## ✅ Feature Checklist

- [x] Fetch from JSONFakery `/jobs/paginated` (all pages)
- [x] Responsive grid layout (1 / 2 / 3 columns)
- [x] Search with 500ms debounce
- [x] Location dropdown filter
- [x] Employment type multi-select
- [x] Job category dropdown
- [x] Remote Only toggle
- [x] Salary range (inputs + slider)
- [x] Minimum Openings filter
- [x] Created Within 7 / 30 days
- [x] Active filter chips with individual remove
- [x] Sort: Newest, Oldest, Salary High/Low, Most Openings
- [x] Skeleton loading (6 cards)
- [x] Dark mode + localStorage persistence
- [x] Pagination with ellipsis
- [x] Infinite scroll (IntersectionObserver)
- [x] Toggle: Pagination ↔ Infinite Scroll
- [x] CSV export (filtered data)
- [x] PDF export (with filters summary + timestamp)
- [x] Job detail modal with qualifications
- [x] Error state with retry
- [x] Empty state
- [x] Module-level API cache
- [x] TypeScript strict mode

---

## 📬 Contact

For questions, email **rishabh@windmark.co**
