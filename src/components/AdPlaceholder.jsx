import React from 'react';
import { Megaphone } from 'lucide-react';

export default function AdPlaceholder({ slot = 'Footer Banner', className = '' }) {
  return (
    <aside
      aria-label="Advertisement placeholder"
      className={`no-print rounded-xl border border-dashed border-jet bg-eerie-1/60 px-4 py-3 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 text-xs text-muted ${className}`}
    >
      <div className="flex items-center gap-2.5 min-w-0">
        <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-onyx text-light-gray/70">
          <Megaphone className="h-3.5 w-3.5" aria-hidden="true" />
        </span>
        <div className="min-w-0">
          <p className="font-medium text-light-gray/85 truncate">Advertisement Space</p>
          <p className="text-[11px] text-muted truncate">
            Placeholder slot ({slot}) · No live ads or tracking scripts loaded.
          </p>
        </div>
      </div>
      <span className="font-mono text-[11px] text-muted tabular-nums shrink-0 self-start sm:self-center">
        728 × 90 Responsive
      </span>
    </aside>
  );
}
