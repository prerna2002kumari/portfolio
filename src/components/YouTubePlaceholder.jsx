import React from 'react';

/**
 * Blank 16:9 placeholder preserving video layout and aspect ratio
 * without embedding external YouTube iframes or linking to YouTube.
 */
export default function YouTubePlaceholder({ label = 'Video preview area' }) {
  return (
    <div
      role="img"
      aria-label={label}
      className="relative w-full aspect-video rounded-xl border border-jet bg-smoky/80 flex items-center justify-center overflow-hidden"
    >
      <div className="text-center px-6">
        <p className="text-xs font-medium text-muted">Video Preview Placeholder</p>
        <p className="mt-1 text-[11px] text-muted/75">{label}</p>
      </div>
    </div>
  );
}
