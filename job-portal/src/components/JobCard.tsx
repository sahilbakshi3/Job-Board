import { Job } from '@/types';
import { TYPE_COLORS } from '@/utils/constants';
import { formatSalary, daysSince, companyInitial, companyHue, formatDate } from '@/utils/helpers';

interface Props {
  job: Job;
  onClick: (job: Job) => void;
}

export function JobCard({ job, onClick }: Props) {
  const isNew = daysSince(job.created_at) <= 7;
  const hue = companyHue(job.company);

  return (
    <article className="job-card fade-up" onClick={() => onClick(job)}>
      {/* Header */}
      <div className="flex items-start gap-3 mb-3">
        <div
          className="w-12 h-12 rounded-xl flex-shrink-0 flex items-center justify-center
                     text-xl font-bold border border-base"
          style={{
            background: `hsl(${hue}, 45%, 15%)`,
            color: `hsl(${hue}, 70%, 65%)`,
            fontFamily: 'Syne, sans-serif',
          }}
        >
          {companyInitial(job.company)}
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2">
            <h3
              className="font-bold text-base leading-tight truncate"
              style={{ fontFamily: 'Syne, sans-serif' }}
            >
              {job.title}
            </h3>
            {isNew && (
              <span
                className="text-xs font-bold px-2 py-0.5 rounded-full flex-shrink-0"
                style={{ background: 'var(--accent)', color: '#0d0d0f' }}
              >
                NEW
              </span>
            )}
          </div>
          <p className="text-sm text-muted mt-0.5 truncate">{job.company}</p>
        </div>
      </div>

      {/* Description */}
      <p
        className="text-sm text-muted leading-relaxed mb-3 overflow-hidden"
        style={{
          display: '-webkit-box',
          WebkitLineClamp: 2,
          WebkitBoxOrient: 'vertical',
        }}
      >
        {job.description}
      </p>

      {/* Badges */}
      <div className="flex flex-wrap gap-1.5 mb-3">
        {job.location && <span className="badge">📍 {job.location}</span>}
        {job.employment_type && (
          <span className={TYPE_COLORS[job.employment_type] ?? 'badge'}>
            {job.employment_type}
          </span>
        )}
        {job.is_remote_work == 1 && (
          <span className="badge-green">🌐 Remote</span>
        )}
        {job.job_category && (
          <span className="badge">{job.job_category}</span>
        )}
      </div>

      {/* Footer */}
      <div className="flex items-center justify-between pt-3 border-t border-base">
        <span
          className="text-base font-bold"
          style={{ fontFamily: 'Syne, sans-serif', color: 'var(--accent)' }}
        >
          {job.salary_from && job.salary_to
            ? `${formatSalary(job.salary_from)} – ${formatSalary(job.salary_to)}`
            : job.salary_from
            ? `From ${formatSalary(job.salary_from)}`
            : 'Salary TBD'}
        </span>
        <span className="text-xs text-muted">{formatDate(job.created_at)}</span>
      </div>

      {job.application_deadline && (
        <p className="text-xs text-muted mt-2">
          ⏰ Deadline: {job.application_deadline}
        </p>
      )}
    </article>
  );
}
