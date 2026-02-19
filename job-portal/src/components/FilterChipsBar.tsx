import { FilterChip } from '@/types';

interface Props {
  chips: FilterChip[];
  onRemove: (key: string) => void;
  onClearAll: () => void;
}

export function FilterChipsBar({ chips, onRemove, onClearAll }: Props) {
  if (chips.length === 0) return null;

  return (
    <div className="flex items-center gap-2 overflow-x-auto pb-1 mb-4 flex-wrap">
      <span className="text-xs text-muted flex-shrink-0">Active:</span>
      {chips.map((chip) => (
        <button
          key={chip.key}
          className="filter-chip"
          onClick={() => onRemove(chip.key)}
        >
          {chip.label}
          <span className="text-muted text-xs">✕</span>
        </button>
      ))}
      <button
        className="btn-ghost btn btn-sm flex-shrink-0 text-xs"
        onClick={onClearAll}
      >
        Clear all
      </button>
    </div>
  );
}
