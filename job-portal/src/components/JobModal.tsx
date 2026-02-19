import { Job } from '@/types';
import { TYPE_COLORS } from '@/utils/constants';
import {
  formatSalary,
  parseQualifications,
  companyInitial,
  companyHue,
} from '@/utils/helpers';

interface Props {
  job: Job;
  onClose: () => void;
}

export function JobModal({ job, onClose }: Props) {
  const quals = parseQualifications(job.qualifications);
  const hue = companyHue(job.company);

  return (
    <div
      className="modal-overlay"
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div className="modal-box">
        {/* Header */}
        <div className="flex items-start justify-between mb-6">
          <div className="flex items-center gap-4">
            <div
              className="w-14 h-14 rounded-2xl flex-shrink-0 flex items-center
                         justify-center text-2xl font-bold border border-base"
              style={{
                background: `hsl(${hue}, 45%, 15%)`,
                color: `hsl(${hue}, 70%, 65%)`,
                fontFamily: 'Syne, sans-serif',
              }}
            >
              {companyInitial(job.company)}
            </div>
            <div>
              <h2
                className="font-extrabold text-xl"
                style={{ fontFamily: 'Syne, sans-serif' }}
              >
                {job.title}
              </h2>
              <p className="text-muted text-sm mt-0.5">{job.company}</p>
            </div>
          </div>
          <button className="btn-ghost btn btn-sm" onClick={onClose}>
            ✕
          </button>
        </div>

        {/* Badges */}
        <div className="flex flex-wrap gap-2 mb-6">
          {job.location && <span className="badge">📍 {job.location}</span>}
          {job.employment_type && (
            <span className={TYPE_COLORS[job.employment_type] ?? 'badge'}>
              {job.employment_type}
            </span>
          )}
          {job.is_remote_work == 1 && (
            <span className="badge-green">🌐 Remote</span>
          )}
          {job.job_category && <span className="badge">{job.job_category}</span>}
        </div>

        {/* Salary */}
        {(job.salary_from || job.salary_to) && (
          <div className="surface-3 rounded-xl p-4 mb-5 border border-base">
            <p className="text-xs text-muted uppercase tracking-widest mb-1">
              Salary Range
            </p>
            <p
              className="text-2xl font-bold"
              style={{ fontFamily: 'Syne, sans-serif', color: 'var(--accent)' }}
            >
              {formatSalary(job.salary_from)} – {formatSalary(job.salary_to)}
            </p>
            <div
              className="mt-3 h-1 rounded-full"
              style={{
                background:
                  'linear-gradient(90deg, var(--accent), #5fafff)',
              }}
            />
          </div>
        )}

        {/* Description */}
        <div className="mb-5">
          <h4
            className="font-bold text-base mb-2"
            style={{ fontFamily: 'Syne, sans-serif' }}
          >
            Description
          </h4>
          <p className="text-muted text-sm leading-relaxed">{job.description}</p>
        </div>

        {/* Qualifications */}
        {quals.length > 0 && (
          <div className="mb-5">
            <h4
              className="font-bold text-base mb-3"
              style={{ fontFamily: 'Syne, sans-serif' }}
            >
              Qualifications
            </h4>
            <ul className="space-y-2">
              {quals.map((q, i) => (
                <li key={i} className="flex gap-3 text-sm text-muted">
                  <span style={{ color: 'var(--accent)', flexShrink: 0 }}>▸</span>
                  {q}
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Meta grid */}
        <div className="grid grid-cols-2 gap-3 mb-6">
          {job.application_deadline && (
            <div className="surface-3 rounded-xl p-3 border border-base">
              <p className="text-xs text-muted uppercase tracking-widest mb-1">
                Deadline
              </p>
              <p className="font-semibold text-sm">{job.application_deadline}</p>
            </div>
          )}
          {job.contact && (
            <div className="surface-3 rounded-xl p-3 border border-base">
              <p className="text-xs text-muted uppercase tracking-widest mb-1">
                Contact
              </p>
              <p className="font-semibold text-sm break-all">{job.contact}</p>
            </div>
          )}
          {job.openings != null && (
            <div className="surface-3 rounded-xl p-3 border border-base">
              <p className="text-xs text-muted uppercase tracking-widest mb-1">
                Openings
              </p>
              <p className="font-semibold text-sm">{job.openings}</p>
            </div>
          )}
        </div>

        {/* CTA */}
        <button
          className="btn-accent btn w-full justify-center py-3 text-base font-bold"
          onClick={() =>
            job.contact &&
            (window.location.href = job.contact.includes('@')
              ? `mailto:${job.contact}`
              : `tel:${job.contact}`)
          }
        >
          Apply Now →
        </button>
      </div>
    </div>
  );
}
