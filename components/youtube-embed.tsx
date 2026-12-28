'use client';

import { useState } from 'react';
import { Play, ExternalLink } from 'lucide-react';

interface YouTubeEmbedProps {
  id: string;
  title: string;
  caption?: string;
  tag?: string;
}

export function YouTubeEmbed({ id, title, caption, tag }: YouTubeEmbedProps) {
  const [playing, setPlaying] = useState(false);
  const watchUrl = `https://www.youtube.com/watch?v=${id}`;
  const thumbUrl = `https://i.ytimg.com/vi/${id}/hqdefault.jpg`;

  return (
    <div className="not-prose group flex flex-col overflow-hidden rounded-xl border border-fd-border bg-fd-card transition-colors hover:border-fd-primary/45">
      <div className="relative aspect-video w-full bg-black overflow-hidden">
        {playing ? (
          <iframe
            className="h-full w-full border-0"
            src={`https://www.youtube.com/embed/${id}?autoplay=1&rel=0&modestbranding=1&playsinline=1`}
            title={title}
            referrerPolicy="strict-origin-when-cross-origin"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
          />
        ) : (
          <button
            type="button"
            onClick={() => setPlaying(true)}
            className="relative block h-full w-full cursor-pointer text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-fd-ring"
            aria-label={`Play video: ${title}`}
          >
            <img
              src={thumbUrl}
              alt={title}
              loading="lazy"
              className="h-full w-full scale-[1.34] object-cover opacity-90 transition-transform duration-300 group-hover:scale-[1.38] group-hover:opacity-100"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-transparent" />
            {tag && (
              <span className="absolute left-3 top-3 rounded-md border border-white/15 bg-black/75 px-2.5 py-0.5 font-mono text-xs font-medium text-zinc-100 backdrop-blur-sm">
                {tag}
              </span>
            )}
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="flex size-14 items-center justify-center rounded-full border border-white/25 bg-black/75 text-white shadow-lg backdrop-blur-sm transition-transform duration-200 group-hover:scale-110 group-hover:bg-fd-primary group-hover:text-fd-primary-foreground">
                <Play className="size-6 fill-current translate-x-[1px]" />
              </span>
            </div>
          </button>
        )}
      </div>

      <div className="flex items-start justify-between gap-3 px-4 py-3">
        <div className="min-w-0">
          <div className="text-base font-medium text-fd-foreground leading-snug">{title}</div>
          {caption && (
            <p className="mt-1 text-sm text-fd-muted-foreground leading-relaxed">{caption}</p>
          )}
        </div>
        <a
          href={watchUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="shrink-0 inline-flex items-center gap-1 rounded-md border border-fd-border px-2.5 py-1 font-mono text-xs text-fd-muted-foreground transition-colors hover:border-fd-primary/50 hover:text-fd-foreground"
          title="Watch on YouTube"
        >
          YouTube
          <ExternalLink className="size-3.5" />
        </a>
      </div>
    </div>
  );
}

export function VideoGrid({
  children,
  cols = 2,
}: {
  children: React.ReactNode;
  cols?: 1 | 2 | 3;
}) {
  const colClass =
    cols === 1
      ? 'grid-cols-1'
      : cols === 3
        ? 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3'
        : 'grid-cols-1 md:grid-cols-2';

  return <div className={`not-prose my-5 grid gap-5 ${colClass}`}>{children}</div>;
}
