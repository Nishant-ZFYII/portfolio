'use client';

import { useRef, useState } from 'react';
import { Pause, Play, SlidersHorizontal } from 'lucide-react';

interface LocalVideoProps {
  src: string;
  title: string;
  caption?: string;
  tag?: string;
  date?: string;
  status?: string;
  aspect?: 'video' | 'auto';
}

export function LocalVideo({
  src,
  title,
  caption,
  tag,
  date,
  status,
  aspect = 'video',
}: LocalVideoProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [paused, setPaused] = useState(false);
  const [showControls, setShowControls] = useState(false);

  const togglePlay = () => {
    const el = videoRef.current;
    if (!el) return;
    if (el.paused) {
      el.play().catch(() => {});
      setPaused(false);
    } else {
      el.pause();
      setPaused(true);
    }
  };

  return (
    <figure className="not-prose overflow-hidden rounded-xl border border-fd-border bg-fd-card">
      <div
        className={`relative w-full overflow-hidden bg-black ${
          aspect === 'video' ? 'aspect-video' : ''
        }`}
      >
        <video
          ref={videoRef}
          src={src}
          autoPlay
          loop
          muted
          playsInline
          controls={showControls}
          preload="metadata"
          className={
            aspect === 'video'
              ? 'h-full w-full object-contain bg-black'
              : 'w-full h-auto block bg-black'
          }
        />
      </div>

      <figcaption className="border-t border-fd-border px-4 py-3.5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-1.5">
            {tag && (
              <span className="whitespace-nowrap rounded-md border border-fd-primary/35 bg-fd-primary/10 px-2 py-0.5 font-mono text-[11px] text-fd-primary">
                {tag}
              </span>
            )}
            {date && (
              <span className="whitespace-nowrap font-mono text-[11px] text-fd-muted-foreground">
                {date}
              </span>
            )}
            {status && (
              <span className="whitespace-nowrap rounded-md border border-fd-border bg-fd-secondary px-2 py-0.5 font-mono text-[11px] text-fd-foreground">
                {status}
              </span>
            )}
          </div>

          <div className="flex shrink-0 items-center gap-1.5">
            <button
              type="button"
              onClick={togglePlay}
              className="inline-flex cursor-pointer items-center gap-1 rounded-md border border-fd-border bg-fd-secondary px-2 py-1 font-mono text-[11px] text-fd-foreground transition-colors hover:border-fd-primary/60 hover:text-fd-primary"
              title={paused ? 'Play loop' : 'Pause loop'}
            >
              {paused ? <Play className="size-3" /> : <Pause className="size-3" />}
              {paused ? 'Play' : 'Pause'}
            </button>
            <button
              type="button"
              onClick={() => setShowControls((v) => !v)}
              className={`inline-flex cursor-pointer items-center gap-1 rounded-md border px-2 py-1 font-mono text-[11px] transition-colors ${
                showControls
                  ? 'border-fd-primary bg-fd-primary/15 text-fd-primary'
                  : 'border-fd-border bg-fd-secondary text-fd-muted-foreground hover:border-fd-primary/60 hover:text-fd-foreground'
              }`}
              title="Toggle timeline scrubber"
            >
              <SlidersHorizontal className="size-3" />
              Scrub
            </button>
          </div>
        </div>

        <div className="mt-2 text-base font-semibold text-fd-foreground">{title}</div>
        {caption && (
          <p className="mt-1 text-sm leading-relaxed text-fd-muted-foreground">{caption}</p>
        )}
      </figcaption>
    </figure>
  );
}

export function LocalVideoGrid({
  children,
  cols = 2,
}: {
  children: React.ReactNode;
  cols?: 1 | 2;
}) {
  return (
    <div
      className={`not-prose my-5 grid gap-5 ${
        cols === 1 ? 'grid-cols-1' : 'grid-cols-1 lg:grid-cols-2'
      }`}
    >
      {children}
    </div>
  );
}
