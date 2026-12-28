'use client';

import { useCallback, useEffect, useRef, useState, type CSSProperties } from 'react';
import { ArrowUpRight, Pause, Play } from 'lucide-react';
import { VERSIONS } from './train-data';

// The six comparison videos of the documentation (ml_inference, videos.html). Every file is one 1920x720 picture made of 640x360 or
// 480x360 cells; the first lines of a cell hold a burnt-in label, which is cropped away here. V5, V6, V7 and V9 show the same 459 frames
// as the corridor score in train-data.ts, so that score belongs to this drive.
const DIR = '/videos/case/demo';
const ALL = 'https://nishant-zfyii.github.io/ml_inference/videos.html';

interface Panel {
  id: string;
  /** under the small picture */
  t: string;
  /** over the large picture */
  long: string;
  d: string;
  col: number;
  row: number;
}
interface Demo {
  id: string;
  /** on the button */
  b: string;
  t: string;
  look: string;
  /** typical error on this drive, in feet */
  err?: number;
  /** width of a cell and height of its burnt-in label */
  cell: [number, number];
  first: string;
  panels: Panel[];
  start: number;
  length: number;
  moments: [number, string][];
}

const RGB = { id: 'rgb', t: 'Color camera', long: 'Color camera', d: 'What the car sees.', col: 0, row: 0 };
const TOF = { id: 'sensor', t: 'Depth camera', long: 'Depth camera alone', d: 'Everything in dark gray has no value.', col: 1, row: 0 };
const REPAIR = 'The depth camera where it has a value, the model everywhere else.';

const LOOK: Record<string, string> = {
  V5: 'The picture is smooth, and the shape of the corridor is easy to make out. But its distances are the least accurate of the four.',
  V6: 'Switch between V5 and V6. The two pictures are almost the same: more training on other rooms helped in rooms, not in this corridor.',
  V7: 'The floor and the walls beside the car now read as near. The picture is rougher, and dark spots appear where lamps reflect in the floor.',
  V9: 'This version is on the car. It has the lowest error of the four on this drive. Reflections in the floor still leave dark spots, and the glass front at the end is noisy.',
};

const DEMOS: Demo[] = [
  ...['V5', 'V6', 'V7', 'V9'].map((v): Demo => {
    const x = VERSIONS.find((n) => n.v === v)!;
    return {
      id: v.toLowerCase(),
      b: v,
      t: `${v} ${x.t}`,
      look: LOOK[v],
      err: x.hall,
      cell: [640, 20],
      first: 'fused',
      panels: [
        RGB,
        TOF,
        { id: 'da3', t: 'Large model', long: 'Large model alone', d: 'Depth Anything 3 Small. It guesses the depth from the color picture.', col: 2, row: 0 },
        { id: 'fused-da3', t: 'Repaired by large model', long: 'Repaired by the large model', d: REPAIR, col: 1, row: 1 },
        { id: 'solo', t: `${v} alone`, long: `${v} alone`, d: 'Our small model. It guesses the depth from the color picture.', col: 0, row: 1 },
        { id: 'fused', t: `Repaired by ${v}`, long: `Repaired by ${v}`, d: REPAIR, col: 2, row: 1 },
      ],
      start: 8.6,
      length: 45.9,
      moments: [
        [5.5, 'Person up close'],
        [8.6, 'Chair'],
        [17.5, 'Person walking away'],
        [38, 'Shiny floor'],
        [44, 'Glass front'],
      ],
    };
  }),
  {
    id: 'glass',
    b: 'Glass corridor',
    t: 'The glass corridor',
    look: 'Most of the windows on the right and the far end are missing from the depth camera. The small models give the windows a distance. The large model and V6 leave the largest gaps at the far end.',
    ...side(),
    start: 4.5,
    length: 12.1,
    moments: [
      [1.5, 'First windows'],
      [7.5, 'Halfway'],
      [10.5, 'Near the end'],
    ],
  },
  {
    id: 'night',
    b: 'Night hallway',
    t: 'A hallway at night',
    look: 'The depth camera catches the chairs and the nearby walls by itself, so they look almost the same in every version. Look at the far end and at the edges of the picture, where the models fill in. V9 is noisier here than V5 and V6.',
    ...side(),
    start: 10.2,
    length: 15,
    moments: [
      [4.4, 'Row of chairs'],
      [7.4, 'Chairs on the left'],
      [13, 'Door to the lobby'],
    ],
  },
];

/** Glass corridor and hallway: every version in one picture, already put together with the depth camera. */
function side(): Pick<Demo, 'cell' | 'first' | 'panels'> {
  const fill = (id: string, t: string, long: string, col: number, row: number): Panel => ({ id, t, long: `Repaired by ${long}`, d: REPAIR, col, row });
  return {
    cell: [480, 26],
    first: 'v9',
    panels: [
      RGB,
      TOF,
      fill('fused-da3', 'Large model', 'the large model', 2, 0),
      fill('v5', 'V5', 'V5', 3, 0),
      fill('v6', 'V6', 'V6', 0, 1),
      fill('v7', 'V7', 'V7', 1, 1),
      fill('v9', 'V9', 'V9', 2, 1),
    ],
  };
}

/** Where a panel sits in the file, in pixels. One line is left off at the bottom so the next label never shows. */
const area = (d: Demo, p: Panel) => ({ x: p.col * d.cell[0], y: p.row * 360 + d.cell[1], w: d.cell[0], h: 359 - d.cell[1] });
const pct = (n: number) => `${n * 100}%`;
/** Both crops stretch the panel to 16:9, which is the shape the pictures had before they were put in the grid. */
const videoCrop = (d: Demo, p: Panel): CSSProperties => {
  const a = area(d, p);
  return { width: pct(1920 / a.w), height: pct(720 / a.h), left: pct(-a.x / a.w), top: pct(-a.y / a.h) };
};
const posterCrop = (d: Demo, p: Panel, near: boolean): CSSProperties | undefined => {
  if (!near) return undefined;
  const a = area(d, p);
  return {
    backgroundImage: `url(${DIR}/${d.id}.jpg)`,
    backgroundSize: `${pct(1920 / a.w)} ${pct(720 / a.h)}`,
    backgroundPosition: `${pct(a.x / (1920 - a.w))} ${pct(a.y / (720 - a.h))}`,
  };
};
const clock = (t: number) => `0:${String(Math.floor(t)).padStart(2, '0')}`;

/**
 * One video at a time. The large picture is the video itself, cropped to one panel; the small ones are canvases drawn from the same
 * video, so all of them always show the same frame. Changing the version keeps the time.
 */
export function Demos() {
  const [at, setAt] = useState(0);
  const [pick, setPick] = useState('fused');
  const [near, setNear] = useState(false);
  const [ready, setReady] = useState(false);
  const [paused, setPaused] = useState(true);
  const d = DEMOS[at];
  const p = d.panels.find((x) => x.id === pick) ?? d.panels[0];

  const box = useRef<HTMLDivElement | null>(null);
  const vid = useRef<HTMLVideoElement | null>(null);
  const hold = useRef<HTMLCanvasElement | null>(null);
  const small = useRef<Record<string, HTMLCanvasElement | null>>({});
  const bar = useRef<HTMLInputElement | null>(null);
  const time = useRef<HTMLSpanElement | null>(null);
  const held = useRef(false);
  const seen = useRef(false);
  const shown = useRef(false);
  /** the time the next loaded file has to jump to */
  const want = useRef<number | null>(DEMOS[0].start);
  const demo = useRef(d);
  demo.current = d;

  const mark = useCallback((t: number) => {
    if (bar.current) {
      bar.current.value = String(t);
      bar.current.setAttribute('aria-valuetext', `${Math.floor(t)} seconds`);
    }
    if (time.current) time.current.textContent = `${clock(t)} / ${clock(demo.current.length)}`;
  }, []);

  const draw = useCallback(() => {
    const v = vid.current;
    if (!v || !shown.current || v.readyState < 2) return;
    for (const x of demo.current.panels) {
      const c = small.current[x.id];
      const a = area(demo.current, x);
      c?.getContext('2d')?.drawImage(v, a.x, a.y, a.w, a.h, 0, 0, c.width, c.height);
    }
    mark(v.currentTime);
  }, [mark]);

  useEffect(() => {
    const el = box.current;
    if (!el) return;
    held.current = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const soon = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        setNear(true);
        soon.disconnect();
      },
      { rootMargin: '500px 0px' },
    );
    const now = new IntersectionObserver(
      ([e]) => {
        seen.current = e.isIntersecting;
        if (e.isIntersecting && !held.current) vid.current?.play().catch(() => {});
        else vid.current?.pause();
      },
      { threshold: 0.3 },
    );
    soon.observe(el);
    now.observe(el);
    return () => {
      soon.disconnect();
      now.disconnect();
    };
  }, []);

  // the file is there (near the screen for the first time, or another one was chosen): go on playing if it was playing
  useEffect(() => {
    if (near && seen.current && !held.current) vid.current?.play().catch(() => {});
  }, [near, at]);

  useEffect(() => {
    if (paused) return;
    let raf = 0;
    let last = 0;
    const loop = (n: number) => {
      if (n - last > 60) {
        last = n;
        draw();
      }
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [paused, draw]);

  const show = () => {
    if (want.current !== null) return;
    shown.current = true;
    setReady(true);
    draw();
  };

  const seek = (t: number) => {
    const v = vid.current;
    if (!v) return;
    mark(t);
    if (v.readyState > 0) {
      v.currentTime = t;
      return;
    }
    want.current = t;
    v.preload = 'auto';
    v.load();
    if (!held.current) v.play().catch(() => {});
  };

  const choose = (n: number) => {
    const v = vid.current;
    if (n === at || !v) return;
    const next = DEMOS[n];
    const same = next.length === d.length;
    const h = hold.current;
    const live = shown.current && v.readyState > 1;
    // the same drive: keep the time, and keep the old picture (dimmed) until the new one is there
    want.current = same ? (want.current ?? v.currentTime) : next.start;
    const keep = same && live && !held.current;
    if (h) {
      const g = h.getContext('2d');
      const a = area(d, p);
      g?.clearRect(0, 0, h.width, h.height);
      if (keep) g?.drawImage(v, a.x, a.y, a.w, a.h, 0, 0, h.width, h.height);
    }
    if (!keep) Object.values(small.current).forEach((c) => c?.getContext('2d')?.clearRect(0, 0, c.width, c.height));
    // paused, but not at the first picture: the frame still has to be loaded
    if (held.current && live) v.preload = 'auto';
    shown.current = false;
    setReady(false);
    setAt(n);
    if (!next.panels.some((x) => x.id === pick)) setPick(next.first);
    if (bar.current) bar.current.max = String(next.length);
    demo.current = next;
    mark(want.current);
  };

  const toggle = () => {
    const v = vid.current;
    if (!v) return;
    held.current = !v.paused;
    if (v.paused) v.play().catch(() => {});
    else v.pause();
  };

  const tab = (x: Demo) => {
    const n = DEMOS.indexOf(x);
    return (
      <button type="button" key={x.id} aria-pressed={n === at} onClick={() => choose(n)}>
        {x.b}
      </button>
    );
  };

  return (
    <div className="cs-demo">
      <div className="cs-demo-top">
        <div role="group" aria-label="Our corridor, one version at a time">
          <small>Our corridor, one version at a time</small>
          {DEMOS.filter((x) => x.err).map(tab)}
        </div>
        <div role="group" aria-label="Other places, all versions at once">
          <small>Other places, all versions at once</small>
          {DEMOS.filter((x) => !x.err).map(tab)}
        </div>
      </div>

      <div className="cs-demo-in" data-n={d.panels.length} data-ready={ready}>
        <div className="cs-demo-main">
          <div className="cs-demo-name">
            <strong>{p.long}</strong>
            <span>{p.d}</span>
          </div>
          <div className="cs-demo-big" ref={box}>
            <video
              ref={vid}
              src={near ? `${DIR}/${d.id}.mp4` : undefined}
              style={videoCrop(d, p)}
              muted
              loop
              playsInline
              preload="none"
              aria-label={`${d.t}. ${p.long}.`}
              onLoadedMetadata={(e) => {
                if (want.current === null) return;
                e.currentTarget.currentTime = want.current;
                want.current = null;
              }}
              onSeeked={show}
              onPlaying={show}
              onPlay={() => setPaused(false)}
              onPause={() => setPaused(true)}
            />
            {/* on top of the video until it shows the right moment: the still, and on a change of version the last picture */}
            <div className="cs-demo-still" style={posterCrop(d, p, near)} />
            <canvas ref={hold} width={640} height={340} aria-hidden="true" />
          </div>
          <div className="cs-demo-bar">
            <button type="button" onClick={toggle} aria-label={paused ? 'Play video' : 'Pause video'}>
              {paused ? <Play size={18} /> : <Pause size={18} />}
            </button>
            <input ref={bar} type="range" min={0} max={d.length} step={0.1} defaultValue={d.start} aria-label="Time in the video" onChange={(e) => seek(Math.min(Number(e.target.value), d.length - 0.1))} />
            <span ref={time}>
              {clock(DEMOS[0].start)} / {clock(DEMOS[0].length)}
            </span>
          </div>
          <div className="cs-demo-jump" role="group" aria-label="Jump to a moment">
            {d.moments.map(([t, l]) => (
              <button type="button" key={t} onClick={() => seek(t)}>
                {l}
              </button>
            ))}
          </div>
        </div>
        <div className="cs-demo-side">
          <div className="cs-demo-small" role="group" aria-label="Choose the large picture">
            {d.panels.map((x) => (
              <button type="button" key={x.id} aria-pressed={x.id === p.id} onClick={() => setPick(x.id)}>
                <span style={posterCrop(d, x, near)}>
                  <canvas
                    ref={(c) => {
                      small.current[x.id] = c;
                    }}
                    width={320}
                    height={170}
                    aria-hidden="true"
                  />
                </span>
                {x.t}
              </button>
            ))}
          </div>
          <div className="cs-demo-key">
            <span>Near</span>
            <i />
            <span>Far</span>
            <b />
            <span>No value</span>
          </div>
        </div>
      </div>

      {/* all texts share one cell, so the height stays the same from one video to the next */}
      <div className="cs-demo-say">
        {DEMOS.map((x, n) => (
          <div key={x.id} data-on={n === at} aria-hidden={n !== at}>
            <div>
              <h4>{x.t}</h4>
              <p>{x.look}</p>
            </div>
            {x.err && (
              <p className="cs-demo-err">
                <b>{x.err} ft</b>
                Typical error of {x.b} alone on this drive. Lower is better.
              </p>
            )}
          </div>
        ))}
      </div>
      <a className="cs-demo-all" href={ALL} target="_blank" rel="noreferrer">
        All six videos and how they were made
        <ArrowUpRight size={17} aria-hidden="true" />
      </a>
    </div>
  );
}
