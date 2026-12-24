import React, { useState } from 'react';
import { MoveHorizontal } from 'lucide-react';
import { resolveImage } from '../data/images';

export default function BeforeAfterSlider({
  imageKey = 'heroLiving',
  title = 'Interior Finish Transformation Preview',
  caption = 'Drag the slider to compare an unstyled monochrome base view with the finished champagne, ivory and textured interior palette. Real site Before & After photos can be uploaded anytime via the Admin Dashboard.',
}) {
  const [position, setPosition] = useState(50);
  const src = resolveImage(imageKey, 'heroLiving');

  return (
    <div className="mx-auto max-w-4xl">
      <div className="relative aspect-[16/10] w-full overflow-hidden rounded-sm border border-sand shadow-luxury select-none">
        {/* After (Full Color Finished Luxury Space) */}
        <img
          src={src}
          alt={`${title} - After styling`}
          className="h-full w-full object-cover"
          draggable={false}
        />

        {/* Before (Desaturated / Raw Concept Overlay clipped by slider) */}
        <div
          className="absolute inset-0 overflow-hidden"
          style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
        >
          <img
            src={src}
            alt={`${title} - Before styling preview`}
            className="h-full w-full object-cover grayscale brightness-105 contrast-75"
            draggable={false}
          />
          <div className="absolute inset-0 bg-ivory/25" />
        </div>

        {/* Labels */}
        <span className="pointer-events-none absolute left-4 top-4 rounded-sm bg-charcoal/80 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-white backdrop-blur-sm">
          Base Concept
        </span>
        <span className="pointer-events-none absolute right-4 top-4 rounded-sm bg-gold px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-white shadow">
          Finished Palette
        </span>

        {/* Divider line & handle */}
        <div
          className="pointer-events-none absolute inset-y-0 w-[2px] bg-white shadow-lg"
          style={{ left: `${position}%` }}
        >
          <div className="absolute left-1/2 top-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-gold bg-charcoal text-gold-light shadow-xl">
            <MoveHorizontal className="h-5 w-5" />
          </div>
        </div>

        {/* Accessible range control overlay */}
        <input
          type="range"
          min="5"
          max="95"
          value={position}
          onChange={(e) => setPosition(Number(e.target.value))}
          aria-label="Compare before and after interior styling preview"
          className="absolute inset-0 h-full w-full cursor-ew-resize opacity-0"
        />
      </div>

      <p className="mt-4 text-center text-xs sm:text-sm text-ink/70 leading-relaxed">
        {caption}
      </p>
    </div>
  );
}
