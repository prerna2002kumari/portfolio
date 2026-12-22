import React, { useState } from 'react';

function FallbackGraphic({ type = 'svg-ui', accent = '#ffdb70', title = '' }) {
  return (
    <div className="relative h-full w-full overflow-hidden bg-[#18181a] flex items-center justify-center p-5 select-none">
      <div
        className="absolute inset-0 opacity-50 bg-subtle-grid"
        aria-hidden="true"
      />
      <div
        className="absolute -right-10 -top-10 h-32 w-32 rounded-full blur-2xl opacity-15"
        style={{ backgroundColor: accent }}
        aria-hidden="true"
      />

      {type === 'svg-mobile' && (
        <div className="relative z-10 flex items-end gap-3">
          <div className="w-16 h-28 rounded-[10px] border border-jet bg-eerie-2 p-2 flex flex-col gap-1.5 shadow-lg">
            <div className="w-6 h-1 rounded-full bg-jet mx-auto mb-1" />
            <div className="h-2.5 w-3/4 rounded-sm opacity-90" style={{ backgroundColor: accent }} />
            <div className="h-1.5 w-full rounded-sm bg-onyx" />
            <div className="h-1.5 w-2/3 rounded-sm bg-onyx" />
            <div className="mt-auto grid grid-cols-2 gap-1">
              <div className="h-5 rounded-sm bg-onyx" />
              <div className="h-5 rounded-sm bg-onyx" />
            </div>
          </div>
          <div className="w-14 h-24 rounded-[10px] border border-jet bg-eerie-1 p-2 flex flex-col gap-1.5 translate-y-1">
            <div className="h-8 w-full rounded-sm bg-onyx flex items-center justify-center">
              <div className="h-2 w-2 rounded-full" style={{ backgroundColor: accent }} />
            </div>
            <div className="h-1.5 w-5/6 rounded-sm bg-onyx" />
            <div className="h-1.5 w-1/2 rounded-sm bg-jet" />
          </div>
        </div>
      )}

      {type === 'svg-analytics' && (
        <div className="relative z-10 w-full max-w-[220px] rounded-[10px] border border-jet bg-eerie-2 p-3 flex flex-col gap-2.5">
          <div className="flex items-center justify-between">
            <div className="h-2 w-16 rounded-sm bg-onyx" />
            <div className="h-2 w-8 rounded-sm" style={{ backgroundColor: accent }} />
          </div>
          <div className="flex items-end gap-1.5 h-14 pt-2 border-b border-jet/70">
            {[35, 58, 42, 74, 60, 88, 70].map((h, idx) => (
              <div
                key={idx}
                className="flex-1 rounded-t-sm"
                style={{
                  height: `${h}%`,
                  backgroundColor: idx === 5 ? accent : '#323236',
                }}
              />
            ))}
          </div>
          <div className="grid grid-cols-3 gap-1.5">
            <div className="h-3 rounded-sm bg-onyx" />
            <div className="h-3 rounded-sm bg-onyx" />
            <div className="h-3 rounded-sm bg-onyx" />
          </div>
        </div>
      )}

      {type === 'svg-code' && (
        <div className="relative z-10 w-full max-w-[220px] rounded-[10px] border border-jet bg-eerie-2 p-3 font-mono text-[10px] leading-relaxed text-muted">
          <div className="flex items-center gap-1.5 mb-2 pb-1.5 border-b border-jet/60">
            <span className="h-1.5 w-1.5 rounded-full bg-jet" />
            <span className="h-1.5 w-1.5 rounded-full bg-jet" />
            <span className="h-1.5 w-1.5 rounded-full bg-jet" />
            <span className="ml-auto text-[9px] text-muted truncate max-w-[100px]">index.js</span>
          </div>
          <div className="space-y-1">
            <div>
              <span style={{ color: accent }}>export</span> function init() {'{'}
            </div>
            <div className="pl-3 text-light-gray/80">const ready = true;</div>
            <div className="pl-3 text-light-gray/60">return ready;</div>
            <div>{'}'}</div>
          </div>
        </div>
      )}

      {type === 'svg-ui' && (
        <div className="relative z-10 w-full max-w-[220px] grid grid-cols-3 gap-2">
          <div className="col-span-2 h-14 rounded-lg border border-jet bg-eerie-2 p-2.5 flex flex-col justify-between">
            <div className="h-2 w-12 rounded-sm" style={{ backgroundColor: accent }} />
            <div className="h-1.5 w-full rounded-sm bg-onyx" />
          </div>
          <div className="h-14 rounded-lg border border-jet bg-eerie-1 p-2 flex items-center justify-center">
            <div className="h-5 w-5 rounded-full border-2" style={{ borderColor: accent }} />
          </div>
          <div className="h-10 rounded-lg border border-jet bg-eerie-1" />
          <div className="col-span-2 h-10 rounded-lg border border-jet bg-eerie-2 px-2.5 flex items-center gap-2">
            <div className="h-2 w-2 rounded-sm" style={{ backgroundColor: accent }} />
            <div className="h-1.5 flex-1 rounded-sm bg-onyx" />
          </div>
        </div>
      )}

      {type === 'svg-editorial' && (
        <div className="relative z-10 w-full max-w-[220px] rounded-[10px] border border-jet bg-eerie-2 p-3 flex gap-3 items-stretch">
          <div className="w-12 rounded-md bg-onyx flex flex-col justify-end p-1.5">
            <div className="h-1.5 w-full rounded-sm" style={{ backgroundColor: accent }} />
          </div>
          <div className="flex-1 flex flex-col gap-2 py-0.5">
            <div className="h-2.5 w-4/5 rounded-sm bg-light-gray/80" />
            <div className="h-1.5 w-full rounded-sm bg-onyx" />
            <div className="h-1.5 w-3/4 rounded-sm bg-onyx" />
            <div className="mt-auto h-1.5 w-1/3 rounded-sm" style={{ backgroundColor: accent }} />
          </div>
        </div>
      )}

      {title && (
        <span className="sr-only">{title}</span>
      )}
    </div>
  );
}

export default function ProjectArtwork({ image, alt, artworkType = 'svg-ui', accent = '#ffdb70', className = '' }) {
  const [failed, setFailed] = useState(false);

  if (image && !failed) {
    return (
      <div className={`relative overflow-hidden bg-eerie-1 ${className}`}>
        <img
          src={image}
          alt={alt}
          loading="lazy"
          referrerPolicy="no-referrer"
          onError={() => setFailed(true)}
          className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
        />
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden bg-eerie-1 ${className}`}>
      <FallbackGraphic type={artworkType} accent={accent} title={alt} />
    </div>
  );
}
