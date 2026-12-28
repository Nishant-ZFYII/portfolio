'use client';

import { useState } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { ClipFrame } from '@/components/gokart/film';

export interface Pick {
  tab: string;
  stem: string;
  t: string;
  was: string;
  now: string;
}

/** Click through short clips. Two sentences explain each one. */
export function Picker({ items, a, b, next, label }: { items: Pick[]; a: string; b: string; next: string; label: string }) {
  const [i, setI] = useState(0);
  const c = items[i];
  const go = (n: number) => setI((i + n + items.length) % items.length);
  return (
    <div className="cs-res">
      <div className="cs-res-tabs" role="group" aria-label={label}>
        {items.map((x, n) => (
          <button type="button" key={x.stem} aria-pressed={n === i} onClick={() => setI(n)}>
            {x.tab}
          </button>
        ))}
      </div>
      <ClipFrame key={c.stem} clip={{ stem: c.stem, ratio: '16 / 9', caption: c.t }} />
      <div className="tp-two" aria-live="polite">
        <div>
          <small>{a}</small>
          <p>{c.was}</p>
        </div>
        <div>
          <small>{b}</small>
          <p>{c.now}</p>
        </div>
      </div>
      <div className="cs-dia-go tp-go">
        <button type="button" onClick={() => go(-1)} aria-label="Back">
          <ArrowLeft size={18} />
        </button>
        <button type="button" onClick={() => go(1)}>
          {next}
          <ArrowRight size={18} />
        </button>
      </div>
    </div>
  );
}
