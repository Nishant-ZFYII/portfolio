'use client';

import { useEffect, useRef, useState, type CSSProperties, type KeyboardEvent } from 'react';
import { ArrowLeft, ArrowRight, Pause, Play } from 'lucide-react';

export interface Pick {
  /** file name in `dir`, without .mp4 */
  clip: string;
  /** short name under the small picture; `k` is used when there is none */
  name?: string;
  k: string;
  t: string;
  d: string;
  /** small print under the text */
  n?: string;
  big?: { v: string; l: string };
  /** which side is which: shown on phones only, where the labels inside the clip are too small to read */
  cap?: string;
  /** what the colours in the picture mean: colour, meaning */
  key?: [string, string][];
}

/**
 * Short clips in one screen. Every clip is one press away and the page scrolls on as usual.
 * All texts sit in the same grid cell, so the height does not change from one clip to the next.
 * `wide` is for clips in 16:9; the others are 6:5.
 */
export function Picker({ items, dir, label, wide = false }: { items: Pick[]; dir: string; label: string; wide?: boolean }) {
  const [at, setAt] = useState(0);
  const [paused, setPaused] = useState(true);
  const box = useRef<HTMLDivElement | null>(null);
  const vid = useRef<HTMLVideoElement | null>(null);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const held = useRef(false);
  const seen = useRef(false);
  const last = items.length - 1;
  const cur = items[at];

  useEffect(() => {
    held.current = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const io = new IntersectionObserver(
      ([e]) => {
        seen.current = e.isIntersecting;
        if (e.isIntersecting && !held.current) vid.current?.play().catch(() => {});
        else vid.current?.pause();
      },
      { threshold: 0.25 },
    );
    if (box.current) io.observe(box.current);
    return () => io.disconnect();
  }, []);

  // a new clip starts by itself, and its picture is brought into the strip
  useEffect(() => {
    if (seen.current && !held.current) vid.current?.play().catch(() => {});
    const t = tabs.current[at];
    const strip = t?.parentElement;
    if (t && strip && strip.scrollWidth > strip.clientWidth) strip.scrollTo({ left: t.offsetLeft - (strip.clientWidth - t.offsetWidth) / 2, behavior: held.current ? 'auto' : 'smooth' });
  }, [at]);

  const go = (i: number, focus = false) => {
    const n = (i + items.length) % items.length;
    setAt(n);
    if (focus) tabs.current[n]?.focus({ preventScroll: true });
  };
  const key = (e: KeyboardEvent) => {
    const to = { ArrowRight: at + 1, ArrowLeft: at - 1, Home: 0, End: last }[e.key];
    if (to === undefined) return;
    e.preventDefault();
    go(to, true);
  };
  const toggle = () => {
    const v = vid.current;
    if (!v) return;
    held.current = !v.paused;
    if (v.paused) v.play().catch(() => {});
    else v.pause();
  };

  return (
    <div className="hr-pick" data-wide={wide || undefined} ref={box} style={{ '--n': items.length } as CSSProperties}>
      <div className="hr-tabs" role="tablist" aria-label={label} onKeyDown={key}>
        {items.map((c, i) => (
          <button
            type="button"
            role="tab"
            key={c.clip}
            id={`pick-${c.clip}`}
            ref={(b) => {
              tabs.current[i] = b;
            }}
            aria-selected={i === at}
            aria-controls="pick-panel"
            tabIndex={i === at ? 0 : -1}
            onClick={() => go(i)}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={`${dir}/${c.clip}.jpg`} alt="" loading="lazy" />
            <span>{c.name ?? c.k}</span>
          </button>
        ))}
      </div>
      <div className="hr-pick-in" role="tabpanel" id="pick-panel" aria-labelledby={`pick-${cur.clip}`}>
        <div className="hr-pick-pic">
          <video
            key={cur.clip}
            ref={vid}
            src={`${dir}/${cur.clip}.mp4`}
            poster={`${dir}/${cur.clip}.jpg`}
            muted
            loop
            playsInline
            preload="none"
            aria-label={cur.t}
            onPlay={() => setPaused(false)}
            onPause={() => setPaused(true)}
          />
        </div>
        <div className="hr-pick-say">
          <ol>
            {items.map((c, i) => (
              <li key={c.clip} data-on={i === at} aria-hidden={i !== at}>
                {c.cap && <p className="hr-pick-cap">{c.cap}</p>}
                <small>{c.k}</small>
                <h3>{c.t}</h3>
                <p>{c.d}</p>
                {c.n && <p className="hr-pick-n">{c.n}</p>}
                {c.key && (
                  <div className="hr-colors">
                    {c.key.map(([col, m]) => (
                      <span key={m}>
                        <i style={{ background: col }} />
                        {m}
                      </span>
                    ))}
                  </div>
                )}
                {c.big && (
                  <div className="hr-pick-big">
                    <b>{c.big.v}</b>
                    <span>{c.big.l}</span>
                  </div>
                )}
              </li>
            ))}
          </ol>
          <div className="hr-pick-go">
            <button type="button" onClick={() => go(at - 1)}>
              <ArrowLeft size={20} aria-hidden="true" />
              Previous
            </button>
            <button type="button" onClick={toggle} aria-label={paused ? 'Play the clip' : 'Pause the clip'}>
              {paused ? <Play size={18} aria-hidden="true" /> : <Pause size={18} aria-hidden="true" />}
            </button>
            <button type="button" onClick={() => go(at + 1)}>
              Next
              <ArrowRight size={20} aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
