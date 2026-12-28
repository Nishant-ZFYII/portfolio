'use client';

import { useState } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import { LoopThumb } from '@/components/gokart/film';
import { LOSSES, VERSIONS, type Doc, type Loss } from './train-data';

/** Picture cards that open the exact page of the documentation. One card stands across, several share a row. */
export function DocCards({ items }: { items: Doc[] }) {
  return (
    <ul className="cs-docs" data-n={items.length}>
      {items.map((x) => (
        <li key={x.href}>
          <a href={x.href} target="_blank" rel="noreferrer">
            {x.vid ? (
              <LoopThumb stem={x.vid} />
            ) : (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={x.img} alt="" loading="lazy" />
            )}
            <span>
              <small>{x.k ?? 'Read in detail'}</small>
              <strong>
                {x.t}
                <ArrowUpRight size={22} aria-hidden="true" />
              </strong>
              <em>{x.d}</em>
            </span>
          </a>
        </li>
      ))}
    </ul>
  );
}

function Sketch({ id }: { id: Loss['id'] }) {
  if (id === 'big')
    return (
      <svg viewBox="0 0 320 130" aria-hidden="true">
        <path d="M20 112H304M20 112V10" className="cs-l-axis" />
        <path d="M20 112L300 70" className="cs-l-soft" strokeDasharray="5 6" />
        <path d="M20 112L76 103.600Q190 84 300 14" className="cs-l-main" />
        <text x="304" y="127" textAnchor="end">
          larger mistake
        </text>
        <text x="28" y="20">
          counts more
        </text>
      </svg>
    );
  if (id === 'type') {
    const c = ['#45515c', '#6fb7ff', '#b7f03d', '#e0a83a', '#9fd3ff', '#252e36'];
    const rows = ['1111144444511', '1111144444511', '1122144444511', '1122144333511', '1122100333011', '0022000333000', '0022000303000', '0000000000000'];
    return (
      <svg viewBox="0 0 320 130" aria-hidden="true">
        {rows.flatMap((r, y) => [...r].map((k, x) => <rect key={`${x}-${y}`} x={10 + x * 16} y={1 + y * 16} width="14" height="14" rx="2" fill={c[[0, 1, 2, 3, 4, 5][+k]]} opacity={+k < 2 ? 0.55 : 1} />))}
        {(
          [
            ['person', 2],
            ['furniture', 3],
            ['glass', 4],
            ['wall', 1],
            ['floor', 0],
          ] as const
        ).map(([t, k], i) => (
          <g key={t}>
            <rect x="232" y={8 + i * 24} width="12" height="12" rx="2" fill={c[k]} opacity={k < 2 ? 0.7 : 1} />
            <text x="251" y={19 + i * 24}>
              {t}
            </text>
          </g>
        ))}
      </svg>
    );
  }
  if (id === 'edge')
    return (
      <svg viewBox="0 0 320 130" aria-hidden="true">
        <rect x="20" y="8" width="150" height="34" fill="#45515c" />
        <rect x="170" y="8" width="130" height="34" fill="#c3ccd4" />
        <text x="28" y="30" fill="#fff">
          photo
        </text>
        <path d="M170 8V120" className="cs-l-soft" strokeDasharray="4 5" />
        <path d="M20 104H168L172 66H300" className="cs-l-main" />
        <path d="M20 104q9-14 18 0t18 0t18 0t18 0t18 0t18 0t18 0" className="cs-l-bad" />
        <text x="180" y="100">
          a jump is fine here
        </text>
        <text x="28" y="84">
          not here
        </text>
      </svg>
    );
  return (
    <svg viewBox="0 0 320 130" aria-hidden="true">
      <rect x="20" y="38" width="284" height="58" fill="#b7f03d" opacity="0.1" />
      <path d="M20 38H304M20 96H304" className="cs-l-lim" />
      <path d="M20 67C90 66 130 52 170 41S240 40 304 40" className="cs-l-main" />
      <path d="M158 43C196 30 214 20 226 2" className="cs-l-bad" />
      <text x="236" y="16">
        without a limit
      </text>
      <text x="28" y="118">
        the limit: −2 to 2
      </text>
    </svg>
  );
}

/** The four parts of the loss, each with a drawing, a plain sentence and the formula. */
export function Losses() {
  return (
    <ul className="cs-loss">
      {LOSSES.map((l) => (
        <li key={l.id}>
          <Sketch id={l.id} />
          <h4>{l.t}</h4>
          <p>{l.d}</p>
          <div>
            <b>{l.k}</b>
            <span>{l.f}</span>
          </div>
        </li>
      ))}
    </ul>
  );
}

const TOP = 7.4;
/** All nine versions: a bar chart that is also the menu, and the story of the chosen one. */
export function Versions() {
  const [i, setI] = useState(3);
  const v = VERSIONS[i];
  const go = (n: number) => setI((i + n + VERSIONS.length) % VERSIONS.length);
  return (
    <div className="cs-ver">
      <div className="cs-ver-key">
        <span data-k="rooms">Ordinary rooms</span>
        <span data-k="hall">Our corridor</span>
        <em>Typical depth error in feet. Lower is better.</em>
      </div>
      <div className="cs-ver-bars" role="group" aria-label="Choose a version">
        {VERSIONS.map((x, n) => (
          <button type="button" key={x.v} aria-pressed={n === i} aria-label={`${x.v}: ${x.t}`} onClick={() => setI(n)}>
            <span className="cs-ver-plot">
              {x.rooms ? (
                <>
                  <i data-k="rooms" style={{ height: `${(x.rooms / TOP) * 100}%` }}>
                    <b>{x.rooms}</b>
                  </i>
                  {x.hall && (
                    <i data-k="hall" style={{ height: `${(x.hall / TOP) * 100}%` }}>
                      <b>{x.hall}</b>
                    </i>
                  )}
                </>
              ) : (
                <small>{x.v === 'V1' ? 'no real score' : 'short tests'}</small>
              )}
            </span>
            <strong>{x.v}</strong>
          </button>
        ))}
      </div>
      <div className="cs-ver-say" aria-live="polite">
        <h4>
          <span>{v.v}</span> {v.t}
        </h4>
        <ul className="cs-story">
          <li>
            <small>What changed</small>
            <p>{v.d}</p>
          </li>
          <li>
            <small>What the test said</small>
            <p>{v.r}</p>
          </li>
          <li>
            <small>What we took from it</small>
            <p>{v.l}</p>
          </li>
        </ul>
        <div className="cs-dia-go">
          <button type="button" onClick={() => go(-1)} aria-label="Previous version">
            <ArrowLeft size={18} />
          </button>
          <button type="button" onClick={() => go(1)}>
            Next version
            <ArrowRight size={18} />
          </button>
        </div>
      </div>
    </div>
  );
}
