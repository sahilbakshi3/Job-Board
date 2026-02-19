import { Job, Filters, FilterChip } from '@/types';
import { csvEscape, formatSalary } from './helpers';

export function exportCSV(jobs: Job[]): void {
  const headers = [
    'Title',
    'Company',
    'Location',
    'Salary From',
    'Salary To',
    'Employment Type',
    'Job Category',
    'Remote',
    'Openings',
    'Created At',
  ];
  const rows = jobs.map((j) =>
    [
      j.title,
      j.company,
      j.location,
      j.salary_from,
      j.salary_to,
      j.employment_type,
      j.job_category,
      j.is_remote_work == 1 ? 'Yes' : 'No',
      j.openings ?? '',
      j.created_at ?? '',
    ].map(csvEscape)
  );
  const csv = [headers.join(','), ...rows.map((r) => r.join(','))].join('\n');
  const a = document.createElement('a');
  a.href = 'data:text/csv;charset=utf-8,' + encodeURIComponent(csv);
  a.download = `jobs-export-${Date.now()}.csv`;
  a.click();
}

export function exportPDF(
  jobs: Job[],
  chips: FilterChip[],
  _filters: Filters
): void {
  const filterText =
    chips.map((c) => c.label).join(', ') || 'None';
  const rows = jobs
    .slice(0, 200)
    .map(
      (j) => `
      <tr>
        <td>${j.title ?? ''}</td>
        <td>${j.company ?? ''}</td>
        <td>${j.location ?? ''}</td>
        <td>${j.employment_type ?? ''}</td>
        <td>${j.salary_from ? formatSalary(j.salary_from) : '—'} – ${j.salary_to ? formatSalary(j.salary_to) : '—'}</td>
        <td>${j.job_category ?? ''}</td>
        <td>${j.is_remote_work == 1 ? '✓' : ''}</td>
        <td>${j.openings ?? ''}</td>
      </tr>`
    )
    .join('');

  const html = `<!DOCTYPE html>
<html>
<head>
  <title>Filtered Job Results</title>
  <style>
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body { font-family: Arial, sans-serif; padding: 40px; color: #111; font-size: 13px; }
    h1 { font-size: 26px; margin-bottom: 4px; font-weight: 800; }
    .subtitle { color: #666; margin-bottom: 20px; font-size: 14px; }
    .filters-box {
      background: #f5f5f7; border-radius: 10px;
      padding: 14px 18px; margin-bottom: 24px; font-size: 13px;
      border-left: 4px solid #e8ff47;
    }
    .filters-box strong { display: block; margin-bottom: 4px; font-size: 11px;
      text-transform: uppercase; letter-spacing: 0.05em; color: #888; }
    table { width: 100%; border-collapse: collapse; margin-bottom: 32px; }
    thead tr { background: #0d0d0f; color: #e8ff47; }
    th { padding: 9px 10px; text-align: left; font-size: 11px; text-transform: uppercase; letter-spacing: 0.05em; }
    td { padding: 7px 10px; border-bottom: 1px solid #eee; font-size: 12px; }
    tr:nth-child(even) td { background: #f9f9f9; }
    .footer {
      border-top: 1px solid #ddd; padding-top: 14px;
      display: flex; justify-content: space-between;
      font-size: 11px; color: #888;
    }
  </style>
</head>
<body>
  <h1>Filtered Job Results</h1>
  <p class="subtitle">${jobs.length} result${jobs.length !== 1 ? 's' : ''} found</p>
  <div class="filters-box">
    <strong>Applied Filters</strong>
    ${filterText}
  </div>
  <table>
    <thead>
      <tr>
        <th>Title</th><th>Company</th><th>Location</th><th>Type</th>
        <th>Salary</th><th>Category</th><th>Remote</th><th>Openings</th>
      </tr>
    </thead>
    <tbody>${rows}</tbody>
  </table>
  <div class="footer">
    <span>Generated: ${new Date().toLocaleString()}</span>
    <span>Total results: ${jobs.length}</span>
  </div>
</body>
</html>`;

  const w = window.open('', '_blank');
  if (!w) return;
  w.document.write(html);
  w.document.close();
  setTimeout(() => w.print(), 500);
}
