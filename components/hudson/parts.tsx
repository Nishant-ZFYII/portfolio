'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowRight, ArrowUpRight, Play } from 'lucide-react';
import type { Fact } from '@/components/gokart/data';
import { LoopThumb, Rich, Rise } from '@/components/gokart/film';
import { I, PAIRS, TOOLS, USE, type Tool } from './data';
import { DEEP, type DeepPage, type Go } from './deep-data';

export function Head({ id, num, when, title, lede }: { id: string; num: string; when: string; title: string; lede: string[] }) {
  return (
    <Rise>
      <div className="gk-ch-head">
        <div className="gk-ch-numwrap">
          <div className="gk-ch-num" aria-hidden="true">
            {num}
          </div>
          <div className="gk-ch-when">{when}</div>
        </div>
        <div>
          <h2 id={`${id}-h`}>{title}</h2>
          {lede.map((p) => (
            <p className="gk-ch-lede" key={p}>
              <Rich text={p} />
            </p>
          ))}
        </div>
      </div>
    </Rise>
  );
}

export function Facts({ items }: { items: Fact[] }) {
  return (
    <div className="hr-facts">
      {items.map((f) => (
        <div key={f.label}>
          <span className="gk-fact-l">{f.label}</span>
          <b>
            {f.before && <s>{f.before} → </s>}
            {f.after}
          </b>
          {f.note && <span className="hr-fact-n">{f.note}</span>}
        </div>
      ))}
    </div>
  );
}

/** Two pictures of the same place on top of each other, with a divider the reader drags. */
export function Compare() {
  const [place, setPlace] = useState(PAIRS[0].places[0].id);
  const [pairId, setPair] = useState(PAIRS[0].id);
  const [x, setX] = useState(50);
  const pair = PAIRS.find((p) => p.id === pairId) ?? PAIRS[0];
  const choose = (p: (typeof PAIRS)[number]) => {
    setPair(p.id);
    if (!p.places.some((q) => q.id === place)) setPlace(p.places[0].id);
  };
  return (
    <div className="hr-cmp">
      <div className="hr-cmp-bar">
        <div role="group" aria-label="What to compare">
          {PAIRS.map((p) => (
            <button type="button" key={p.id} aria-pressed={p.id === pairId} onClick={() => choose(p)}>
              {p.t}
            </button>
          ))}
        </div>
        <div role="group" aria-label="Place">
          {pair.places.map((p) => (
            <button type="button" key={p.id} aria-pressed={p.id === place} onClick={() => setPlace(p.id)}>
              {p.t}
            </button>
          ))}
        </div>
      </div>
      <div className="hr-cmp-view">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={`${I}/${place}-${pair.b}.jpg`} alt={pair.lb} width={1440} height={810} loading="lazy" />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={`${I}/${place}-${pair.a}.jpg`} alt={pair.la} width={1440} height={810} loading="lazy" style={{ clipPath: `inset(0 ${100 - x}% 0 0)` }} />
        <span className="hr-cmp-l" data-off={x < 22}>
          {pair.la}
        </span>
        <span className="hr-cmp-r" data-off={x > 86}>
          {pair.lb}
        </span>
        <i style={{ left: `${x}%` }} aria-hidden="true" />
        <input type="range" min={0} max={100} step={0.5} value={x} onChange={(e) => setX(+e.target.value)} aria-label={`Slide between ${pair.la} and ${pair.lb}`} />
      </div>
    </div>
  );
}

/** The two public viewers, opened inside the page. Nothing is loaded from them until the reader presses start. */
export function LiveMaps() {
  const [id, setId] = useState(0);
  const [on, setOn] = useState(false);
  const u = USE[id];
  return (
    <div className="hr-cmp hr-live">
      <div className="hr-cmp-bar">
        <div role="group" aria-label="Which map">
          {USE.map((m, i) => (
            <button
              type="button"
              key={m.href}
              aria-pressed={i === id}
              onClick={() => {
                if (i === id) return;
                setId(i);
                setOn(false);
              }}
            >
              {m.t}
            </button>
          ))}
        </div>
        <a href={u.embed} target="_blank" rel="noreferrer">
          Full screen
          <ArrowUpRight size={14} />
        </a>
      </div>
      <div className="hr-live-view">
        {on ? (
          <iframe key={u.embed} src={u.embed} title={u.t} allow="fullscreen; xr-spatial-tracking" />
        ) : (
          <button type="button" onClick={() => setOn(true)}>
            <LoopThumb stem={u.stem} />
            <span>
              <Play size={18} />
              Start the live map
            </span>
          </button>
        )}
      </div>
      <p className="gk-cap">{u.d}</p>
    </div>
  );
}

/** A slow scrolling row of the tools. It stops under the pointer, and stands still for people who ask for less motion. */
/** Tool names sliding past. The list is repeated until it is wider than any screen; only the first copy is read out. */
export function ToolRow({ names, tools, title = 'Built with' }: { names?: string[]; tools?: Tool[]; title?: string }) {
  const list: Tool[] = tools ? tools : names ? names.map((n) => TOOLS.find((x) => x.t === n) ?? { t: n }) : TOOLS;
  const copies = Math.max(2, Math.ceil(24 / list.length) + 1);
  return (
    <div className="hr-tools">
      <p>{title}</p>
      <div className="hr-tools-view">
        {Array.from({ length: copies }, (_, copy) => (
          <ul key={copy} aria-hidden={copy > 0} style={{ animationDuration: `${list.length * 3.2}s` }}>
            {list.map((x) => (
              <li key={x.t}>
                {x.icon && (
                  <svg viewBox={x.box ?? '0 0 24 24'} data-wide={x.box ? '' : undefined} aria-hidden="true">
                    <path d={x.icon} />
                  </svg>
                )}
                {x.t}
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}

/** Links that should not be missed: large, the first one filled. */
export function BigLinks({ items }: { items: Go[] }) {
  return (
    <div className="hr-go" data-n={items.length}>
      {items.map((l) => {
        const own = l.href.startsWith('/');
        const Icon = own ? ArrowRight : ArrowUpRight;
        const body = (
          <>
            <small>{l.k}</small>
            <strong>
              {l.t}
              <Icon size={24} aria-hidden="true" />
            </strong>
            <span>{l.d}</span>
          </>
        );
        return own ? (
          <Link key={l.href} href={l.href}>
            {body}
          </Link>
        ) : (
          <a key={l.href} href={l.href} target="_blank" rel="noreferrer">
            {body}
          </a>
        );
      })}
    </div>
  );
}

/** Cards for the "How it was made" pages, each with its own quick-cut reel. */
/** What a card needs; the pages of other projects fit in here too. */
export type Card = Pick<DeepPage, 'slug' | 'href' | 'hero' | 'title' | 'card' | 'chapter' | 'scenes'>;
export function DeepCards({ skip, pages = DEEP }: { skip?: string; pages?: Card[] }) {
  const list = pages.filter((p) => p.slug !== skip);
  return (
    <div className="gk-pages hr-pages" data-n={list.length === 4 ? 'four' : undefined}>
      {list.map((p) => (
        <Link className="gk-page" href={p.href} key={p.slug}>
          <div className="gk-page-img">
            <LoopThumb stem={p.hero} />
          </div>
          <div className="gk-page-b">
            <div className="gk-side-l">{p.scenes.length} short clips</div>
            <div className="gk-page-t">
              {p.title}
              <ArrowRight size={16} />
            </div>
            <p className="gk-page-d">{p.card}</p>
          </div>
        </Link>
      ))}
    </div>
  );
}

/** The way from a chapter to its deeper page. */
export function Deeper({ chapter, pages = DEEP }: { chapter: string; pages?: Card[] }) {
  const p = pages.find((d) => d.chapter === chapter);
  if (!p) return null;
  return (
    <Link className="gk-btn hr-deeper" href={p.href}>
      See how: {p.title}
      <ArrowRight size={16} />
    </Link>
  );
}
