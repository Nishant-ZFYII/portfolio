'use client';

import { useEffect, useRef, useState, type PointerEvent, type ReactNode } from 'react';
import { ArrowDown, ArrowUpRight, Play } from 'lucide-react';
import { Fan } from '@/components/gokart/fan';
import { LoopThumb } from '@/components/gokart/film';
import { AUTOWARE_URL, DIMOS_URL, DOG_STEPS, FLOW, I, JUMP, KINDS, RAILING_SPLIT, REGISTER, V } from './data';
import { DRIVE_1, DRIVE_2, RAILING, TILT, type Item } from './survey';
import { AUTOWARE, DIMOS } from './tools';

/** The path cut into four rows of 900 feet, north on the left. Distances across the path are stretched so the dots do not overlap. */
const ROW = 274.32; // 900 ft in metres
const START = -18; // the second drive began a little further north
const ACROSS = 9; // metres shown to each side
const FT = 3.28084;

function PathMap({ items, pick, hideDog, label }: { items: Item[]; pick?: string | null; hideDog?: boolean; label: string }) {
  return (
    <div className="pk-map" role="img" aria-label={label}>
      <div className="pk-side" aria-hidden="true">
        <span>City</span>
        <span>River</span>
      </div>
      {[0, 1, 2, 3].map((r) => (
        <div className="pk-row" key={r}>
          <small>{(r * 900).toLocaleString('en-US')} ft</small>
          <div>
            {items
              .filter(([x]) => Math.min(3, Math.floor((x - START) / ROW)) === r)
              .map(([x, y, kind, dog], i) => (
                <i
                  key={i}
                  data-dog={dog ? (hideDog ? 'gone' : 'here') : undefined}
                  data-off={pick ? kind !== pick : undefined}
                  data-on={pick ? kind === pick : undefined}
                  style={{ left: `${((x - START - r * ROW) / ROW) * 100}%`, top: `${50 - (Math.max(-ACROSS, Math.min(ACROSS, y)) / ACROSS) * 33}%` }}
                />
              ))}
          </div>
        </div>
      ))}
    </div>
  );
}

/** Eight kinds of objects. Choosing one lights it up on the map. */
export function Inventory() {
  const [pick, setPick] = useState<string | null>(null);
  const count = (k: string) => DRIVE_1.filter((a) => a[2] === k).length;
  const cur = KINDS.find((x) => x.k === pick);
  return (
    <div className="pk-inv">
      <div className="pk-kinds">
        {KINDS.map((x) => (
          <button type="button" key={x.k} aria-pressed={pick === x.k} onClick={() => setPick(pick === x.k ? null : x.k)}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={`${I}/${x.img}.jpg`} alt="" loading="lazy" />
            <b>{count(x.k)}</b>
            <span>{x.t}</span>
          </button>
        ))}
      </div>
      <p className="pk-now" aria-live="polite">
        <span>
          <b>{cur ? count(cur.k) : DRIVE_1.length}</b> {cur ? `${cur.t} along the path` : 'objects along the path'}
        </span>
        {cur && (
          <button type="button" onClick={() => setPick(null)}>
            Show all
          </button>
        )}
      </p>
      <PathMap items={DRIVE_1} pick={pick} label={`The path from above in four rows of 900 feet, with ${cur ? `${count(cur.k)} ${cur.t}` : 'all 178 objects'} marked`} />
    </div>
  );
}

/** The list with the robot dog in it, and the two attempts to get it out. Plays once, then waits for the reader. */
export function RobotDog() {
  const [at, setAt] = useState(0);
  const box = useRef<HTMLDivElement | null>(null);
  const mine = useRef(false);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let t: ReturnType<typeof setTimeout>;
    const next = (i: number) => {
      t = setTimeout(() => {
        if (mine.current) return;
        setAt(i);
        if (i < DOG_STEPS.length - 1) next(i + 1);
      }, 3200);
    };
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        io.disconnect();
        next(1);
      },
      { threshold: 0.6 },
    );
    if (box.current) io.observe(box.current);
    return () => {
      io.disconnect();
      clearTimeout(t);
    };
  }, []);

  return (
    <div className="pk-dog" ref={box}>
      <div className="pk-steps">
        {DOG_STEPS.map((s, i) => (
          <button
            type="button"
            key={s.t}
            aria-pressed={i === at}
            onClick={() => {
              mine.current = true;
              setAt(i);
            }}
          >
            <small>{s.t}</small>
            <b>
              {s.n} <em>objects</em>
            </b>
            <span>{s.d}</span>
          </button>
        ))}
      </div>
      <PathMap
        items={DRIVE_2}
        hideDog={at === 2}
        label={at === 2 ? 'The second drive with 237 objects, after the robot dog was removed' : 'The second drive with 277 objects, 40 of them the robot dog, marked in red'}
      />
      <p className="pk-key" aria-hidden="true">
        <span>
          <i style={{ background: 'var(--gk-ink)' }} />
          Everything else
        </span>
        <span>
          <i style={{ background: 'var(--gk-red)' }} />
          Robot dog
        </span>
      </p>
    </div>
  );
}

/** How high the railing is, one measurement per yard or so. The shaded part is where a single measurement cannot decide. */
export function RailingChart() {
  const [on, setOn] = useState<number | null>(null);
  const lo = RAILING[0][0];
  const hi = RAILING[RAILING.length - 1][0] + 0.25;
  const top = Math.max(...RAILING.map((r) => r[1]));
  const pos = (v: number) => ((v - lo) / (hi - lo)) * 100;
  const cur = on === null ? null : RAILING[on];
  return (
    <figure className="pk-chart">
      <figcaption>
        <b>Railing height on the first drive, in inches</b>
        <span>{cur ? `${cur[0]} to ${cur[0] + 0.25} in: ${cur[1]} ${cur[1] === 1 ? 'measurement' : 'measurements'}` : 'One measurement every 3 feet'}</span>
      </figcaption>
      <div className="pk-hist" onPointerLeave={() => setOn(null)} role="img" aria-label="Most measurements lie between 41 and 42.5 inches, around the 42 inch guard height. 11.3 percent are clearly below, 87.5 percent are too close to call and 1.2 percent are clearly high enough.">
        <div className="pk-band" style={{ left: `${pos(41)}%`, width: `${pos(43) - pos(41)}%` }}>
          <span>Too close to call</span>
        </div>
        <div className="pk-line" style={{ left: `${pos(42)}%` }}>
          <span>42 in</span>
        </div>
        {RAILING.map(([v, n], i) => (
          <div key={v} className="pk-bar" data-on={on === i} style={{ left: `${pos(v)}%`, width: `${100 / RAILING.length}%` }} onPointerEnter={() => setOn(i)} onPointerDown={() => setOn(i)}>
            <i style={{ height: `${(n / top) * 100}%` }} />
          </div>
        ))}
      </div>
      <div className="pk-axis" aria-hidden="true">
        {[39, 40, 41, 42, 43, 44, 45].map((v) => (
          <span key={v} style={{ left: `${pos(v)}%` }}>
            {v}
          </span>
        ))}
      </div>
      <dl className="pk-split">
        {RAILING_SPLIT.map((s) => (
          <div key={s.t}>
            <dt>{s.t}</dt>
            <dd>{s.v}</dd>
          </div>
        ))}
      </dl>
      <p className="pk-under">The band is for a typical measurement. Some of the higher ones are less certain, so they still count as too close to call.</p>
    </figure>
  );
}

/** Height of the map along the path, from the laser alone and after the correction. */
export function TiltChart() {
  const [on, setOn] = useState<number | null>(null);
  const X = 3400;
  const Y0 = 40;
  const Y1 = -290;
  const px = (m: number) => ((m * FT) / X) * 100;
  const py = (m: number) => ((Y0 - m * FT) / (Y0 - Y1)) * 100;
  const line = (c: 1 | 2) => TILT.map((p, i) => `${i ? 'L' : 'M'}${px(p[0]).toFixed(2)} ${py(p[c]).toFixed(2)}`).join('');
  const cur = on === null ? null : TILT[on];
  const move = (e: PointerEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    const at = ((e.clientX - r.left) / r.width) * (X / FT);
    let best = 0;
    TILT.forEach((p, i) => {
      if (Math.abs(p[0] - at) < Math.abs(TILT[best][0] - at)) best = i;
    });
    setOn(best);
  };
  const ft = (m: number) => `${Math.round(m * FT) || 0} ft`.replace('-', '−');
  return (
    <figure className="pk-chart pk-tilt-fig">
      <figcaption>
        <b>Height of the map along the path</b>
        <span>{cur ? `After ${Math.round(cur[0] * FT).toLocaleString('en-US')} ft: ${ft(cur[1])} before, ${ft(cur[2])} after` : 'In feet, compared with the start'}</span>
      </figcaption>
      <div className="pk-tilt" onPointerMove={move} onPointerDown={move} onPointerLeave={() => setOn(null)} role="img" aria-label="With the laser alone the map sinks to 270 feet below the start by the end of the path. After the correction it stays within about 13 feet of the start.">
        {[0, -100, -200].map((v) => (
          <div className="pk-grid" key={v} style={{ top: `${((Y0 - v) / (Y0 - Y1)) * 100}%` }}>
            <span>{v === 0 ? '0' : `−${-v}`}</span>
          </div>
        ))}
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
          <path d={line(1)} data-k="before" />
          <path d={line(2)} data-k="after" />
        </svg>
        <span className="pk-lab" data-k="after">
          After the correction
        </span>
        <span className="pk-lab" data-k="before">
          Laser alone
          <b>270 ft too low</b>
        </span>
        {!cur && <i className="pk-dot" data-k="before" style={{ left: `${px(TILT[TILT.length - 1][0])}%`, top: `${py(TILT[TILT.length - 1][1])}%` }} />}
        {cur && (
          <>
            <div className="pk-cross" style={{ left: `${px(cur[0])}%` }} />
            <i className="pk-dot" data-k="before" style={{ left: `${px(cur[0])}%`, top: `${py(cur[1])}%` }} />
            <i className="pk-dot" data-k="after" style={{ left: `${px(cur[0])}%`, top: `${py(cur[2])}%` }} />
          </>
        )}
      </div>
      <div className="pk-axis" aria-hidden="true">
        {[0, 1000, 2000, 3000].map((v) => (
          <span key={v} style={{ left: `${(v / X) * 100}%` }}>
            {v.toLocaleString('en-US')} ft
          </span>
        ))}
      </div>
    </figure>
  );
}

/** Three large picture links under the opening. */
export function Jump() {
  return (
    <nav className="pk-jump" aria-label="Shortcuts">
      {JUMP.map((j) => (
        <a key={j.href} href={j.href}>
          <span className="pk-jump-pic">
            {j.loop ? (
              <LoopThumb stem={j.loop} />
            ) : (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={j.img} alt="" data-top={j.top} />
            )}
          </span>
          <small>{j.k}</small>
          <strong>
            {j.t}
            <ArrowDown size={26} aria-hidden="true" />
          </strong>
        </a>
      ))}
    </nav>
  );
}

/** Plays a silent loop while it is on screen. It rests when less motion is asked for. */
function useLoop(margin = '10% 0px') {
  const ref = useRef<HTMLVideoElement | null>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const io = new IntersectionObserver(([e]) => (e.isIntersecting ? el.play().catch(() => {}) : el.pause()), { rootMargin: margin });
    io.observe(el);
    return () => io.disconnect();
  }, [margin]);
  return ref;
}

/** A clip as wide as the window, with one line on it. */
export function Band({ stem, children }: { stem: string; children: ReactNode }) {
  const ref = useLoop();
  return (
    <section className="pk-band-wide">
      <video ref={ref} src={`${stem}.mp4`} poster={`${stem}.jpg`} muted loop playsInline preload="none" aria-hidden="true" tabIndex={-1} />
      <div className="gk-wrap">
        <p>{children}</p>
      </div>
    </section>
  );
}

function FlowClip({ clip }: { clip: string }) {
  const ref = useLoop('0px');
  return <video ref={ref} src={`${V}/t-${clip}.mp4`} poster={`${V}/f-${clip}.jpg`} muted loop playsInline preload="none" aria-hidden="true" tabIndex={-1} />;
}

/** The whole system in five short loops. */
export function Flow() {
  return (
    <ol className="pk-flow">
      {FLOW.map((f, i) => (
        <li key={f.t}>
          <FlowClip clip={f.clip} />
          <small>{i + 1}</small>
          <h3>{f.t}</h3>
          <p>{f.d}</p>
        </li>
      ))}
    </ol>
  );
}

/** The railing, with the height marked on three posts. The marks were placed by hand on the picture (1400 by 1200). */
const POSTS = [
  { x: 365, top: 369, foot: 638 },
  { x: 940, top: 378, foot: 713 },
];
export function RailPhoto() {
  return (
    <figure className="hr-shot">
      <svg viewBox="0 0 1400 1200" preserveAspectRatio="xMidYMid slice" role="img" aria-label="The riverside railing. A line on each post marks the height from the ground to the top of the rail.">
        <image href={`${I}/railing-photo.jpg`} width="1400" height="1200" />
        {POSTS.map((p) => (
          <g key={p.x}>
            {['under', 'over'].map((k) => (
              <path key={k} data-k={k} d={`M${p.x} ${p.top}V${p.foot}M${p.x - 38} ${p.top}h76M${p.x - 38} ${p.foot}h76`} />
            ))}
          </g>
        ))}
      </svg>
      <figcaption className="gk-cap">What is measured: from the ground up to the top of the rail, once every 3 feet.</figcaption>
    </figure>
  );
}

/** Pages of the participant guide. */
export function Guide() {
  return (
    <figure className="pk-guide">
      <Fan pics={[20, 16, 1, 18].map((n) => `${I}/guide-${n}.jpg`)} alt="First page of the workshop guide" />
      <figcaption className="gk-cap">
        From the 22-page guide: <span className="pk-wide">the checklist, </span>an exercise, the first page and the reference card.
      </figcaption>
    </figure>
  );
}

const PEOPLE = 350;
const COUNT = 1800;
const HOLD = 5000;
/** One slim row: the number counts up, stays for five seconds and starts again while it is on screen. */
export function Registered() {
  const num = useRef<HTMLElement | null>(null);
  useEffect(() => {
    const el = num.current;
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let raf = 0;
    let wait = 0;
    const show = (n: number) => {
      el.textContent = `${n}+`;
    };
    const stop = () => {
      cancelAnimationFrame(raf);
      window.clearTimeout(wait);
      show(PEOPLE);
    };
    const count = () => {
      const t0 = performance.now();
      const step = (t: number) => {
        const p = Math.min(1, Math.max(0, (t - t0) / COUNT));
        show(Math.round(PEOPLE * (1 - (1 - p) ** 3)));
        if (p < 1) raf = requestAnimationFrame(step);
        else wait = window.setTimeout(count, HOLD);
      };
      raf = requestAnimationFrame(step);
    };
    const io = new IntersectionObserver(
      ([e]) => {
        stop();
        if (e.isIntersecting) count();
      },
      { threshold: 0.6 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      stop();
    };
  }, []);
  return (
    <div className="pk-reg">
      <b ref={num} aria-hidden="true">
        {PEOPLE}+
      </b>
      <p>
        <span className="sr-only">More than {PEOPLE} </span>engineers registered for the workshop so far, from CUNY, other civil offices and Hudson River Park.
      </p>
      {REGISTER ? (
        <a href={REGISTER} target="_blank" rel="noreferrer">
          Register
          <ArrowUpRight size={20} aria-hidden="true" />
        </a>
      ) : (
        <em>Public registration opens soon</em>
      )}
    </div>
  );
}

/** The two open-source projects this work leans on. */
export function Credits() {
  const items = [
    { tool: DIMOS, href: DIMOS_URL, d: 'An open-source operating system for robots. The YOLO‑E model that finds the objects, the layout of the 3D replay and the idea of an object map in 3D come from there.' },
    { tool: AUTOWARE, href: AUTOWARE_URL, d: 'Open-source software for self-driving vehicles. Its way of recording, mapping and finding objects is the model the guide uses to explain this survey.' },
  ];
  return (
    <div className="pk-credits">
      {items.map(({ tool, href, d }) => (
        <a key={tool.t} href={href} target="_blank" rel="noreferrer">
          <svg viewBox={tool.box} aria-hidden="true">
            <path d={tool.icon} />
          </svg>
          <strong>
            {tool.t}
            <ArrowUpRight size={24} aria-hidden="true" />
          </strong>
          <span>{d}</span>
        </a>
      ))}
    </div>
  );
}

/** One place from both drives. The marks name the same things in both pictures; x and y are percent of the picture. */
export function SamePlace({ items }: { items: { src: string; alt: string; cap: string; marks: { t: string; x: number; y: number }[] }[] }) {
  return (
    <div className="pk-two">
      {items.map((x) => (
        <figure className="hr-shot" key={x.src}>
          <div className="pk-same">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={x.src} alt={x.alt} width={1280} height={720} loading="lazy" />
            {x.marks.map((m) => (
              <span key={m.t} style={{ left: `${m.x}%`, top: `${m.y}%` }} aria-hidden="true">
                {m.t}
              </span>
            ))}
          </div>
          <figcaption className="gk-cap">{x.cap}</figcaption>
        </figure>
      ))}
    </div>
  );
}

/** The explainer film with one large play button. The normal controls appear once it runs. */
export function Explainer() {
  const ref = useRef<HTMLVideoElement | null>(null);
  const [on, setOn] = useState(false);
  return (
    <figure className="pk-video">
      <video ref={ref} src={`${V}/explainer.mp4`} poster={`${V}/project.jpg`} controls={on} onPlay={() => setOn(true)} playsInline preload="none" aria-label="Explainer film about the park survey, with captions and no sound" />
      {!on && (
        <button
          type="button"
          onClick={() => {
            setOn(true);
            ref.current?.play().catch(() => {});
            ref.current?.focus();
          }}
        >
          <span>
            <Play size={30} aria-hidden="true" />
            Play the film
          </span>
        </button>
      )}
    </figure>
  );
}
