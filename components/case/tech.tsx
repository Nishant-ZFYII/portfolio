'use client';

import { useState } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { BLOCKS, CALLS, EDGES, RESULTS, type Block } from './tech-data';

type Lane = readonly [number, number, number, number, string];
/** Everything the block diagram draws, once for a wide screen (w) and once for a phone (m). */
export interface Plan {
  blocks: Block[];
  edges: [string, string, string, string][];
  view: { w: string; m: string };
  lanes: { w: readonly Lane[]; m: readonly Lane[] };
  start: string;
}
const PAPER_PLAN: Plan = {
  blocks: BLOCKS,
  edges: EDGES,
  view: { w: '0 0 1190 645', m: '0 0 390 806' },
  lanes: {
    w: [[8, 8, 590, 142, 'Before the drive, on NYU’s cluster'], [8, 172, 1174, 465, 'Live, on the car']],
    m: [[2, 8, 386, 114, 'Before the drive, on NYU’s cluster'], [2, 158, 386, 644, 'Live, on the car']],
  },
  start: 'scale',
};

/** The two formulas of the paper, in the same words as the text around them. */
export function Formula({ id }: { id: 'scale' | 'fuse' }) {
  return id === 'scale' ? (
    <p className="cs-math">
      <i>scale</i> = median ( <i>measured</i> ÷ <i>predicted</i> )<small>over all good pixels of the frame</small>
    </p>
  ) : (
    <p className="cs-math">
      <i>depth</i> = <i>measured</i> where the pixel is good, <i>scale</i> × <i>predicted</i> everywhere else
    </p>
  );
}

function Draw({ plan, phone, on, pick }: { plan: Plan; phone?: boolean; on: string; pick: (id: string) => void }) {
  const box = (b: Block) => (phone ? b.m : b.w);
  const tip = phone ? 'cs-tip-m' : 'cs-tip-w';
  return (
    <svg className={phone ? 'cs-dia-m' : 'cs-dia-w'} viewBox={phone ? plan.view.m : plan.view.w} role="group" aria-label="Block diagram of the system. Every block is a button.">
      <defs>
        {['', '-on'].map((s) => (
          <marker key={s} id={tip + s} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
            <path d="M0 0L10 5L0 10z" className={`cs-tip${s}`} />
          </marker>
        ))}
      </defs>
      {(phone ? plan.lanes.m : plan.lanes.w).map(([x, y, w, h, t]) => (
        <g key={t}>
          <rect x={x} y={y} width={w} height={h} rx="16" className="cs-lane" />
          <text x={x + (phone ? 14 : 22)} y={y + (phone ? 22 : 28)} className="cs-lane-t">
            {t}
          </text>
        </g>
      ))}
      {plan.edges.map(([a, b, w, m]) => {
        const lit = a === on || b === on;
        const d = phone ? m : w;
        return d && <path key={a + b} d={d} className="cs-edge" data-on={lit} data-opt={a === 'objects' || b === 'objects'} markerEnd={`url(#${tip}${lit ? '-on' : ''})`} />;
      })}
      {plan.blocks.map((b) => {
        const [x, y, w, h] = box(b);
        const sub = !phone && b.s;
        const lines = sub && b.t.length > 1 ? [b.t.join(' ')] : b.t;
        const top = y + h / 2 - ((lines.length - 1) * 18 + (sub ? 20 : 0)) / 2;
        return (
          <g
            key={b.id}
            className="cs-block"
            data-kind={b.kind}
            role="button"
            tabIndex={0}
            aria-pressed={b.id === on}
            aria-label={b.t.join(' ')}
            onClick={() => pick(b.id)}
            onKeyDown={(e) => {
              if (e.key !== 'Enter' && e.key !== ' ') return;
              e.preventDefault();
              pick(b.id);
            }}
          >
            <rect x={x} y={y} width={w} height={h} rx="12" />
            {lines.map((t, i) => (
              <text key={t} x={x + w / 2} y={top + i * 18} className="cs-block-t">
                {t}
              </text>
            ))}
            {sub && (
              <text x={x + w / 2} y={top + (lines.length - 1) * 18 + 21} className="cs-block-s">
                {b.s}
              </text>
            )}
          </g>
        );
      })}
    </svg>
  );
}

/** A block diagram; a click on a block explains it. Without a plan it is figure 1 of the paper, redrawn. */
export function Diagram({ plan = PAPER_PLAN }: { plan?: Plan }) {
  const BLOCKS = plan.blocks;
  const [on, setOn] = useState(plan.start);
  const i = BLOCKS.findIndex((b) => b.id === on);
  const b = BLOCKS[i];
  const go = (n: number) => setOn(BLOCKS[(i + n + BLOCKS.length) % BLOCKS.length].id);
  return (
    <div className="cs-dia">
      <Draw plan={plan} on={on} pick={setOn} />
      <Draw plan={plan} phone on={on} pick={setOn} />
      <div className="cs-dia-say">
        <div aria-live="polite">
          <small>{b.k}</small>
          <h4>{b.t.join(' ')}</h4>
          {b.math && <Formula id={b.math} />}
          <p>{b.d}</p>
        </div>
        {b.big && (
          <div className="cs-dia-big">
            <b>{b.big.v}</b>
            <span>{b.big.l}</span>
          </div>
        )}
        <div className="cs-dia-go">
          <button type="button" onClick={() => go(-1)} aria-label="Previous block">
            <ArrowLeft size={18} />
          </button>
          <button type="button" onClick={() => go(1)}>
            Next block
            <ArrowRight size={18} />
          </button>
        </div>
      </div>
    </div>
  );
}

/** The decision stories, all visible: number, title, then what happened, what was done, what came of it. */
export function Calls() {
  return (
    <div className="cs-calls">
      {CALLS.map((c) => (
        <article key={c.t}>
          <header>
            <b>{c.v}</b>
            <div>
              <h3>{c.t}</h3>
              <p>{c.l}</p>
            </div>
          </header>
          <ul className="cs-story">
            <li>
              <small>What happened</small>
              <p>{c.s}</p>
            </li>
            <li>
              <small>What I did</small>
              <p>{c.d}</p>
            </li>
            <li>
              <small>What came of it</small>
              <p>{c.r}</p>
            </li>
          </ul>
        </article>
      ))}
    </div>
  );
}

export function Results() {
  const [on, setOn] = useState(RESULTS[0].id);
  const r = RESULTS.find((x) => x.id === on) ?? RESULTS[0];
  const max = Math.max(...r.rows.map((x) => x.v));
  return (
    <div className="cs-res">
      <div className="cs-res-tabs" role="group" aria-label="Which result">
        {RESULTS.map((x) => (
          <button type="button" key={x.id} aria-pressed={x.id === on} onClick={() => setOn(x.id)}>
            {x.tab}
          </button>
        ))}
      </div>
      <h3>{r.t}</h3>
      <p className="cs-res-unit">{r.unit}</p>
      <table>
        <caption className="cs-hide">{r.t}</caption>
        <tbody>
          {r.rows.map((x) => (
            <tr key={x.l} data-ours={x.ours}>
              <th scope="row">{x.l}</th>
              <td className="cs-res-bar">
                <i style={{ width: `${(x.v / max) * 100}%` }} />
              </td>
              <td className="cs-res-v">{x.show}</td>
              <td className="cs-res-m">{x.more}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p className="cs-res-d">{r.d}</p>
      <p className="cs-res-how">{r.how}</p>
    </div>
  );
}
