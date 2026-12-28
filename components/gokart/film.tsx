'use client';

import { Fragment, useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, ArrowRight, ArrowUpRight, Box, Lock, Pause, Play } from 'lucide-react';
import {
  CHAPTERS,
  CLIPS,
  FAULTS,
  MAP_EMBED,
  MAP_URL,
  SIGNAL_PATH,
  STACK,
  TIMELINE,
  type Chapter,
  type Clip,
  type Fact,
  type StackNode,
} from './data';

/** A clip is a file name in the go-kart folder, or a full path under /videos for another project. */
const at = (stem: string) => (stem.startsWith('/') ? stem : `${CLIPS}/${stem}`);
const thumb = (stem: string) => at(stem).replace(/([^/]+)$/, 't-$1');

/** Renders **bold** spans inside a plain string. */
export function Rich({ text }: { text: string }) {
  const parts = text.split(/\*\*(.+?)\*\*/g);
  return (
    <>
      {parts.map((p, i) => (i % 2 === 1 ? <strong key={i}>{p}</strong> : <Fragment key={i}>{p}</Fragment>))}
    </>
  );
}

/** Fades a block in the first time it scrolls into view. */
export function Rise({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShown(true);
          io.disconnect();
        }
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.05 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={ref} className={`gk-rise ${className}`} data-in={shown}>
      {children}
    </div>
  );
}

/**
 * A looping, muted clip that only plays while it is on screen.
 * Nothing downloads until the clip is near the viewport, so the page never plays more than
 * the one or two clips you are actually looking at.
 * A clip can carry notes: short lines of text timed to the footage, shown over the picture
 * (under it on a phone, where the picture is too small to write on).
 */
export function ClipFrame({ clip }: { clip: Clip }) {
  const ref = useRef<HTMLVideoElement | null>(null);
  const held = useRef(false);
  const [paused, setPaused] = useState(true);
  const [cur, setCur] = useState(-1);
  const [marked, setMarked] = useState(false);
  // nothing has played yet and nothing will by itself (reduced motion): the phone slot for notes stays closed
  const [idle, setIdle] = useState(false);
  const notes = clip.notes;

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      held.current = true;
      setIdle(true);
      return;
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !held.current) el.play().catch(() => {});
        else el.pause();
      },
      { threshold: 0.3 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const el = ref.current;
    if (!el || !notes || notes.length === 0) return;
    let raf = 0;
    const pick = () => {
      const now = el.currentTime;
      let i = -1;
      notes.forEach((n, j) => {
        if (now >= n.a && now < n.b) i = j;
      });
      setCur(i);
      setMarked(i >= 0 && !!notes[i].mark && now >= (notes[i].markFrom ?? notes[i].a));
    };
    // timeupdate alone fires about four times a second, which makes a note visibly late; follow the frames while playing
    const loop = () => {
      pick();
      raf = requestAnimationFrame(loop);
    };
    const start = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(loop);
    };
    const stop = () => {
      cancelAnimationFrame(raf);
      pick();
    };
    el.addEventListener('play', start);
    el.addEventListener('pause', stop);
    el.addEventListener('seeked', pick);
    if (!el.paused) start();
    return () => {
      cancelAnimationFrame(raf);
      el.removeEventListener('play', start);
      el.removeEventListener('pause', stop);
      el.removeEventListener('seeked', pick);
    };
  }, [notes]);

  const toggle = () => {
    const el = ref.current;
    if (!el) return;
    if (el.paused) {
      held.current = false;
      el.play().catch(() => {});
    } else {
      held.current = true;
      el.pause();
    }
  };

  const note = notes && cur >= 0 ? notes[cur] : undefined;

  return (
    <figure style={{ margin: 0 }}>
      <div className="gk-clipwrap" data-notes={notes ? clip.notePos ?? 'bl' : undefined} data-red={clip.noteRed ? 'true' : undefined}>
        <div className="gk-clip" style={{ aspectRatio: clip.ratio }} data-paused={paused}>
          <video
            ref={ref}
            src={`${at(clip.stem)}.mp4`}
            poster={`${at(clip.stem)}.jpg`}
            muted
            loop
            playsInline
            preload="none"
            onPlay={() => {
              setPaused(false);
              setIdle(false);
            }}
            onPause={() => setPaused(true)}
            style={{ objectFit: clip.fit ?? 'cover' }}
            aria-label={clip.caption}
          />
          {note?.mark && marked && (
            <span
              className="gk-mark"
              key={cur}
              style={{ left: `${note.mark[0]}%`, top: `${note.mark[1]}%`, width: `${note.mark[2]}%`, height: `${note.mark[3]}%` }}
            />
          )}
          {clip.tag && <span className="gk-clip-tag">{clip.tag}</span>}
          <button type="button" className="gk-clip-btn" onClick={toggle} aria-label={paused ? 'Play clip' : 'Pause clip'}>
            {paused ? <Play size={14} /> : <Pause size={14} />}
          </button>
        </div>
        {notes && (
          <div className="gk-note" data-on={!!note} data-idle={idle ? 'true' : undefined} aria-hidden="true">
            {/* every note is in the page, stacked in one cell, so the slot under a phone-width clip is as tall as the tallest */}
            {notes.map((n, j) => (
              <div className="gk-note-in" key={n.a} data-cur={j === cur ? 'true' : 'false'}>
                {n.k && <span className="gk-note-k">{n.k}</span>}
                <b>{n.t}</b>
                {n.d && <span className="gk-note-d">{n.d}</span>}
                {n.n && <span className="gk-note-n">{n.n}</span>}
              </div>
            ))}
          </div>
        )}
        {notes && (
          <ol className="gk-sr">
            {notes.map((n) => (
              <li key={n.a}>
                {n.k ? `${n.k}: ` : ''}
                {n.t}
                {/[.?!]$/.test(n.t) ? ' ' : ' – '}
                {n.d} {n.n}
              </li>
            ))}
          </ol>
        )}
      </div>
      <figcaption className="gk-cap">{clip.caption}</figcaption>
    </figure>
  );
}

/** A small muted loop for a card: it plays while the card is on screen and shows its poster otherwise. */
export function LoopThumb({ stem }: { stem: string }) {
  const ref = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) el.play().catch(() => {});
        else el.pause();
      },
      { threshold: 0.4 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // t-<stem>.mp4 is a short, small cut of the chapter clip, made for these cards
  return <video ref={ref} src={`${thumb(stem)}.mp4`} poster={`${at(stem)}.jpg`} muted loop playsInline preload="none" aria-hidden="true" tabIndex={-1} />;
}

/** Full-bleed hero reel. */
export function HeroReel({ stem = 'hero' }: { stem?: string }) {
  const ref = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    el.play().catch(() => {});
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) el.play().catch(() => {});
        else el.pause();
      },
      { threshold: 0.05 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div className="gk-hero-video" aria-hidden="true">
      <video ref={ref} src={`${at(stem)}.mp4`} poster={`${at(stem)}.jpg`} muted loop playsInline preload="auto" />
    </div>
  );
}

/** Sticky top bar: way back to the portfolio, and a chapter rail that follows the scroll. */
export function TopBar({
  title = 'Autonomous go-kart',
  chapters = CHAPTERS,
  go = [
    { href: '#technical', t: 'Technical', more: ' pages' },
    { href: '#docs', t: 'Docs' },
  ],
}: {
  title?: string;
  chapters?: { id: string; num: string; month: string; rail: string }[];
  go?: { href: string; t: string; more?: string }[];
}) {
  const [active, setActive] = useState('');
  const bar = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const sections = chapters.map((c) => document.getElementById(c.id)).filter(Boolean) as HTMLElement[];
    const extra = go.map((g) => document.getElementById(g.href.slice(1))).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id);
          else setActive((now) => (now === entry.target.id ? '' : now));
        }
      },
      { rootMargin: '-40% 0px -55% 0px' },
    );
    [...sections, ...extra].forEach((s) => io.observe(s));

    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const max = document.documentElement.scrollHeight - window.innerHeight;
        const p = max > 0 ? Math.min(1, window.scrollY / max) : 0;
        if (bar.current) bar.current.style.transform = `scaleX(${p})`;
      });
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      io.disconnect();
      window.removeEventListener('scroll', onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <header className="gk-bar">
      <Link href="/" className="gk-bar-home">
        <ArrowLeft size={14} />
        Nishant Pushparaju
      </Link>
      <span className="gk-bar-title">{title}</span>
      <nav className="gk-rail" aria-label="Chapters">
        {chapters.map((c) => (
          <a key={c.id} href={`#${c.id}`} aria-current={active === c.id}>
            <span>
              {c.num} · {c.month}
            </span>
            <b>{c.rail}</b>
          </a>
        ))}
      </nav>
      <nav className="gk-bar-go" aria-label="Technical pages and documentation">
        {go.map((g) => (
          <a key={g.href} href={g.href} aria-current={active === g.href.slice(1)}>
            {g.t}
            {g.more && <span>{g.more}</span>}
          </a>
        ))}
      </nav>
      <div className="gk-progress" ref={bar} />
    </header>
  );
}

function Delta({ fact }: { fact: Fact }) {
  return (
    <span className="gk-delta">
      {fact.before && (
        <>
          <s>{fact.before}</s>
          <ArrowRight size={13} />
        </>
      )}
      <b>{fact.after}</b>
    </span>
  );
}

export function SignalPath() {
  return (
    <div className="gk-path" role="img" aria-label="Signal path from Autoware through the vehicle interface and the microcontroller to the steering, brake and throttle">
      <div className="gk-path-row">
        {SIGNAL_PATH.nodes.map((n, i) => (
          <Fragment key={n.t}>
            <div className="gk-node" data-mine={n.mine}>
              <span className="gk-node-k">{n.k}</span>
              <span className="gk-node-t">{n.t}</span>
              <span className="gk-node-d">{n.d}</span>
            </div>
            {i < SIGNAL_PATH.nodes.length - 1 ? (
              <div className="gk-wire" data-delay={i} />
            ) : (
              // the microcontroller drives all three: one line in, one out to each actuator
              <div className="gk-fan">
                {['in', 'up', 'down', 'a', 'b', 'c'].map((s) => (
                  <i key={s} data-seg={s} />
                ))}
              </div>
            )}
          </Fragment>
        ))}
        <div className="gk-acts">
          {SIGNAL_PATH.acts.map((a) => (
            <div className="gk-node" key={a.k}>
              <span className="gk-node-k">{a.k}</span>
              <span className="gk-node-t">{a.t}</span>
            </div>
          ))}
        </div>
      </div>
      <div className="gk-path-foot">
        {SIGNAL_PATH.foot.map((f) => (
          <span key={f.t}>
            <i data-k={f.k} />
            {f.t}
          </span>
        ))}
      </div>
    </div>
  );
}

/**
 * The 3D map. With no viewer address set it is a fly-through video of the map.
 * With one, it is the public viewer, which only loads when asked because it streams a large point cloud.
 */
function MapEmbed() {
  const [live, setLive] = useState(false);
  if (!MAP_EMBED.live)
    return (
      <div>
        <ClipFrame clip={MAP_EMBED.clip} />
        <OutLinks items={[{ t: 'Explore this map in 3D', href: MAP_URL }]} />
      </div>
    );
  return (
    <div className="gk-embed">
      {live ? (
        <iframe src={MAP_EMBED.url} title={MAP_EMBED.title} allow="fullscreen" loading="lazy" />
      ) : (
        <>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={`${CLIPS}/${MAP_EMBED.poster}.jpg`} alt="" loading="lazy" />
          <div className="gk-embed-over">
            <h3>{MAP_EMBED.title}</h3>
            <p>
              {MAP_EMBED.note} {MAP_EMBED.liveNote}
            </p>
            <div className="gk-embed-row">
              <button type="button" className="gk-embed-go" onClick={() => setLive(true)}>
                <Box size={16} />
                Explore the 3D map here
              </button>
              <a href={MAP_EMBED.url} target="_blank" rel="noreferrer">
                or open it in a new tab
              </a>
            </div>
          </div>
        </>
      )}
    </div>
  );
}

function FaultBoard() {
  return (
    <div className="gk-board">
      <div className="gk-board-top gk-mono">
        <span>29 NOV 2026 · FIELD DAY</span>
        <span>5 faults found in the recordings</span>
      </div>
      {FAULTS.map((f) => (
        <div className="gk-fault" key={f.n}>
          <span className="gk-fault-n">0{f.n}</span>
          <div>
            <h3>{f.title}</h3>
          </div>
          <div>
            <span className="gk-fault-k">Cause</span>
            <p>{f.cause}</p>
          </div>
          <div>
            <span className="gk-fault-k">What I did</span>
            <p data-k="fix">{f.fix}</p>
            <span className="gk-fault-proof" data-open={!!f.open}>
              {f.open ? '○ ' : '✓ '}
              {f.proof}
            </span>
          </div>
        </div>
      ))}
    </div>
  );
}

export function ChapterSection({ chapter }: { chapter: Chapter }) {
  // chapter 04 puts its facts beside the clip, so the row under the diagram is full
  const beside = chapter.layout === 'path';
  const hasFacts = chapter.facts.length > 0 && !beside;
  const facts = (
    <div className="gk-facts">
      {chapter.facts.map((f) => (
        <div className="gk-fact" key={f.label}>
          <span className="gk-fact-l">{f.label}</span>
          <Delta fact={f} />
          {f.note && <span className="gk-fact-n">{f.note}</span>}
        </div>
      ))}
    </div>
  );
  return (
    <section className="gk-chapter" id={chapter.id} aria-labelledby={`${chapter.id}-h`}>
      <div className="gk-wrap">
        <Rise>
          <div className="gk-ch-head">
            <div className="gk-ch-numwrap">
              <div className="gk-ch-num" aria-hidden="true">
                {chapter.num}
              </div>
              <div className="gk-ch-when">{chapter.when}</div>
            </div>
            <div>
              <h2 id={`${chapter.id}-h`}>{chapter.title}</h2>
              {chapter.lede.map((p) => (
                <p className="gk-ch-lede" key={p}>
                  <Rich text={p} />
                </p>
              ))}
            </div>
          </div>
        </Rise>

        {chapter.layout === 'path' && (
          <Rise className="gk-ch-media">
            <SignalPath />
          </Rise>
        )}

        {chapter.layout === 'embed' && (
          <Rise className="gk-ch-media">
            <MapEmbed />
          </Rise>
        )}

        {chapter.clips.length > 0 && (
          <Rise>
            <div className="gk-ch-media" data-layout={chapter.layout}>
              {chapter.clips.map((clip) => (
                <ClipFrame clip={clip} key={clip.stem} />
              ))}
              {beside && facts}
            </div>
          </Rise>
        )}

        {chapter.layout === 'board' && (
          <Rise>
            <FaultBoard />
          </Rise>
        )}

        <Rise>
          <div className="gk-ch-body" style={hasFacts ? undefined : { gridTemplateColumns: 'minmax(0, 1fr)' }}>
            {hasFacts && facts}
            <aside className="gk-side">
              <div>
                <span className="gk-status" data-s={chapter.status.kind}>
                  {chapter.status.label}
                </span>
                <p className="gk-side-note">{chapter.statusNote}</p>
              </div>
              <div>
                <div className="gk-side-l" style={{ marginBottom: '0.55rem' }}>
                  Go deeper
                </div>
                <div className="gk-deep">
                  {chapter.deep.map((d) => (
                    <Link className="gk-btn" href={d.href} key={d.href}>
                      {d.label}
                      <ArrowRight size={15} />
                    </Link>
                  ))}
                </div>
              </div>
            </aside>
          </div>
        </Rise>
      </div>
    </section>
  );
}

/** Clickable map of the whole system. Each tile says what the part does and what I did to it. */
export function StackMap() {
  const all: StackNode[] = STACK.flatMap((c) => c.nodes);
  const [sel, setSel] = useState<string>('interface');
  const node = all.find((n) => n.id === sel) ?? all[0];

  return (
    <>
      <div className="gk-stack">
        {STACK.map((col) => (
          <div className="gk-stack-col" key={col.head}>
            <div className="gk-stack-h">{col.head}</div>
            {col.nodes.map((n) => (
              <button
                type="button"
                className="gk-tile"
                key={n.id}
                data-own={n.own}
                aria-pressed={sel === n.id}
                onClick={() => setSel(n.id)}
              >
                <span className="gk-tile-t">{n.title}</span>
                <span className="gk-tile-d">{n.short}</span>
                <span className="gk-tile-m">{n.ownLabel}</span>
              </button>
            ))}
          </div>
        ))}
      </div>

      <div className="gk-detail" aria-live="polite">
        <div>
          <span className="gk-side-l">{node.ownLabel}</span>
          <h3 style={{ marginTop: '0.5rem' }}>{node.title}</h3>
          <p className="gk-detail-what">{node.what}</p>
        </div>
        <div>
          <span className="gk-side-l">What I did</span>
          <ul>
            {node.did.map((d) => (
              <li key={d}>{d}</li>
            ))}
          </ul>
        </div>
        <div>
          <div className="gk-detail-num">{node.num}</div>
          <p className="gk-side-note">{node.numLabel}</p>
          <Link className="gk-btn" href={node.href} style={{ marginTop: '1rem' }}>
            {node.hrefLabel}
            <ArrowRight size={15} />
          </Link>
        </div>
      </div>
    </>
  );
}

/** Quiet text links that open the code, the documentation or the map in a new tab. */
export function OutLinks({ items }: { items: { t: string; href: string }[] }) {
  return (
    <p className="gk-out">
      {items.map((l) => (
        <a key={l.t} href={l.href} target="_blank" rel="noreferrer">
          {l.t}
          <ArrowUpRight size={14} />
        </a>
      ))}
    </p>
  );
}

/** Without `href` the card is a placeholder that says `soon`. */
export function ExternalLink({ k, t, d, href, soon }: { k: string; t: string; d: string; href?: string; soon?: string }) {
  if (!href)
    return (
      <div className="gk-link" data-soon="">
        <span className="gk-link-k">
          {k}
          <Lock size={14} aria-hidden="true" />
        </span>
        <span className="gk-link-t">{t}</span>
        <span className="gk-link-d">{d}</span>
        <em>{soon}</em>
      </div>
    );
  return (
    <a className="gk-link" href={href} target="_blank" rel="noreferrer">
      <span className="gk-link-k">
        {k}
        <ArrowUpRight size={14} />
      </span>
      <span className="gk-link-t">{t}</span>
      <span className="gk-link-d">{d}</span>
    </a>
  );
}

/**
 * The timeline film: a single video that runs along one line from July to December,
 * zooming into each stop to play its footage. The dates underneath jump to a stop.
 */
export function TimelineFilm() {
  const ref = useRef<HTMLVideoElement | null>(null);
  const [cur, setCur] = useState(-1);

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    const onTime = () => {
      let i = -1;
      TIMELINE.stops.forEach((s, j) => {
        if (v.currentTime >= s.from) i = j;
      });
      // past the last stop nothing is current and every stop reads as done
      if (v.currentTime >= TIMELINE.end) i = TIMELINE.stops.length;
      setCur(i);
    };
    v.addEventListener('timeupdate', onTime);
    v.addEventListener('seeked', onTime);

    // Start when it scrolls into view; always pause when it leaves. Leaving while it plays re-arms the
    // start, so scrolling past does not use it up; a pause by the viewer stays a pause.
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let started = false;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && entry.intersectionRatio >= 0.6) {
          if (!started && !calm) {
            started = true;
            v.play().catch(() => {});
          }
        } else if (!entry.isIntersecting) {
          const wasPlaying = !v.paused && !v.ended;
          v.pause();
          if (wasPlaying) {
            started = false;
            // not yet at the first stop: go back to the start so the poster-like opening shows on return
            if (v.currentTime < TIMELINE.stops[0].from) v.currentTime = 0;
          }
        }
      },
      { threshold: [0, 0.6] },
    );
    io.observe(v);
    return () => {
      v.removeEventListener('timeupdate', onTime);
      v.removeEventListener('seeked', onTime);
      io.disconnect();
    };
  }, []);

  const jump = (t: number) => {
    const v = ref.current;
    if (!v) return;
    v.currentTime = t;
    v.play().catch(() => {});
  };

  return (
    <section className="gk-tl" id="timeline" aria-labelledby="gk-tl-h">
      <div className="gk-wrap">
        <div className="gk-tl-head">
          <div>
            <div className="gk-sec-k">The timeline</div>
            <h2 id="gk-tl-h">From hand-driven to hands-off.</h2>
          </div>
          <p>
            July to December 2026. Pick a date to jump to it.
            <span className="gk-tl-phone"> On a phone, turn it sideways or go full screen to read the captions.</span>
          </p>
        </div>
        <div className="gk-tl-frame">
          <video
            ref={ref}
            src={`${CLIPS}/${TIMELINE.stem}.mp4`}
            poster={`${CLIPS}/${TIMELINE.stem}.jpg`}
            controls
            muted
            playsInline
            preload="metadata"
            aria-label="Timeline film of the go-kart project, July to December 2026"
          />
        </div>
        <ol className="gk-tl-stops">
          {TIMELINE.stops.map((s, i) => (
            <li key={s.label}>
              <button type="button" onClick={() => jump(s.from)} aria-current={cur === i} data-done={cur > i}>
                <i />
                <span>{s.date}</span>
                <b>{s.label}</b>
              </button>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
