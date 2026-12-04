"use client";

import { useState } from "react";
import { MediaImage } from "@/components/media-image";

export function BeforeAfter({
  before,
  after,
  beforeAlt,
  afterAlt,
}: {
  before: string;
  after: string;
  beforeAlt: string;
  afterAlt: string;
}) {
  const [position, setPosition] = useState(50);

  return (
    <div className="flex flex-col gap-3">
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-forest-2 select-none">
        <MediaImage id={after} alt={afterAlt} fill sizes="(max-width: 1024px) 100vw, 60vw" />
        <div
          className="absolute inset-0"
          style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
        >
          <MediaImage
            id={before}
            alt={beforeAlt}
            fill
            sizes="(max-width: 1024px) 100vw, 60vw"
          />
        </div>
        <span className="absolute bottom-4 left-4 bg-ink px-3 py-2 text-[0.62rem] tracking-[0.3em] uppercase text-cream">
          Before
        </span>
        <span className="absolute right-4 bottom-4 bg-gold px-3 py-2 text-[0.62rem] font-semibold tracking-[0.3em] uppercase text-ink">
          After
        </span>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 w-0.5 bg-cream"
          style={{ left: `${position}%`, marginLeft: "-1px" }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 flex size-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-cream text-ink"
          style={{ left: `${position}%` }}
        >
          <svg width="22" height="12" viewBox="0 0 26 14" fill="none" stroke="currentColor" strokeWidth="1.8">
            <path d="M7 1 1 7l6 6M19 1l6 6-6 6" />
          </svg>
        </div>
        <input
          type="range"
          min={0}
          max={100}
          value={position}
          onChange={(e) => setPosition(Number(e.target.value))}
          aria-label="Drag to compare before and after"
          className="ba-range absolute inset-0 h-full w-full"
        />
      </div>
      <p className="text-center text-[0.7rem] tracking-[0.24em] text-sage uppercase">
        Drag to compare
      </p>
    </div>
  );
}
