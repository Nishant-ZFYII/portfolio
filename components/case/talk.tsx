'use client';

import { useState } from 'react';
import { ArrowUpRight, Play } from 'lucide-react';

/** The conference talk. Nothing is loaded from YouTube until the reader presses play. The link below is for browsers that block the player. */
export function Talk({ id, poster, title }: { id: string; poster: string; title: string }) {
  const [on, setOn] = useState(false);
  return (
    <>
      <div className="cs-talk">
        {on ? (
          <iframe
            src={`https://www.youtube.com/embed/${id}?autoplay=1&rel=0&playsinline=1`}
            title={title}
            referrerPolicy="strict-origin-when-cross-origin"
            allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
            allowFullScreen
          />
        ) : (
          <button type="button" onClick={() => setOn(true)}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={poster} alt="" width={1280} height={720} loading="lazy" />
            <span>
              <Play size={24} aria-hidden="true" />
              Watch the talk
            </span>
          </button>
        )}
      </div>
      <a className="cs-talk-out" href={`https://www.youtube.com/watch?v=${id}`} target="_blank" rel="noreferrer">
        Open on YouTube
        <ArrowUpRight size={18} aria-hidden="true" />
      </a>
    </>
  );
}
