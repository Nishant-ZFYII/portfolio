import { Fragment, type ReactNode } from 'react';
import { ClipFrame } from './film';
import { DIAGRAMS, type Dia } from './diagrams';

// Building blocks for the go-kart deep pages (MDX). They use the same classes as the walkthrough
// (film.css, scoped under .gk), so a deep page looks like the page it was opened from.
// These pages say what I did and what came of it. The full engineering record is the public documentation.

/** A looping clip that plays only while on screen. stem is a file name under /videos/gokart/film. */
export function DeepClip({
  stem,
  ratio = '16 / 9',
  caption,
  fit = 'cover',
}: {
  stem: string;
  ratio?: string;
  caption: string;
  fit?: 'cover' | 'contain';
}) {
  return (
    <div className="gk-dclip">
      <ClipFrame clip={{ stem, ratio, caption, fit }} />
    </div>
  );
}

/** Two clips side by side. mixed: a landscape one, then a portrait one. */
export function ClipRow({ children, mixed }: { children: ReactNode; mixed?: boolean }) {
  return (
    <div className="gk-dclips" data-mixed={mixed}>
      {children}
    </div>
  );
}

/** The skills and tools a page draws on, separated by commas. */
export function Skills({ list }: { list: string }) {
  return (
    <div className="gk-skills">
      <span className="gk-side-l">Skills and tools</span>
      <ul>
        {list.split(',').map((s) => (
          <li key={s}>{s.trim()}</li>
        ))}
      </ul>
    </div>
  );
}

/** One result, large, with a plain sentence beside it. */
export function Result({ value, children }: { value: string; children: ReactNode }) {
  return (
    <div className="gk-result">
      <b>{value}</b>
      <div>{children}</div>
    </div>
  );
}

/** One problem in three steps: the problem, what I did, what came of it. */
export function Story({ title, problem, did, result }: { title: string; problem: string; did: string; result: string }) {
  const steps: [string, string][] = [
    ['Problem', problem],
    ['What I did', did],
    ['Result', result],
  ];
  return (
    <section className="gk-story">
      <h3>{title}</h3>
      <dl>
        {steps.map(([k, v]) => (
          <div key={k} data-k={k}>
            <dt>{k}</dt>
            <dd>{v}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

/** A small panel of facts, such as the figures of a map. */
export function Specs({ children }: { children: ReactNode }) {
  return <dl className="gk-specs">{children}</dl>;
}

export function Spec({ k, v }: { k: string; v: string }) {
  return (
    <div>
      <dt>{k}</dt>
      <dd>{v}</dd>
    </div>
  );
}

/** A dated line of events. */
export function Milestones({ children }: { children: ReactNode }) {
  return <ol className="gk-miles">{children}</ol>;
}

export function Milestone({ date, title, big, children }: { date: string; title: string; big?: boolean; children?: ReactNode }) {
  return (
    <li data-big={big}>
      <span>{date}</span>
      <div>
        <b>{title}</b>
        {children}
      </div>
    </li>
  );
}

/** A block diagram from diagrams.ts. Lime blocks were custom-built for the kart; grey ones are Autoware or bought hardware. */
export function Diagram({ id }: { id: keyof typeof DIAGRAMS }) {
  const d: Dia = DIAGRAMS[id];
  return (
    <figure className="gk-dia">
      <div className="gk-path">
        <div className="gk-dia-row">
          {d.cols.map((c, i) => (
            <Fragment key={i}>
              {i > 0 && (
                <div className="gk-dia-to">
                  <div className="gk-wire" data-delay={i % 2} aria-hidden="true" />
                  {c.via && <span>{c.via}</span>}
                </div>
              )}
              <div className="gk-dia-col" data-seq={c.seq} data-frame={!!c.title} data-wide={c.wide}>
                {c.title && <div className="gk-dia-h">{c.title}</div>}
                {c.nodes.map((n) => (
                  <div className="gk-node" data-mine={!!n.mine} key={n.t}>
                    <span className="gk-node-t">{n.t}</span>
                    {n.d && <span className="gk-node-d">{n.d}</span>}
                  </div>
                ))}
              </div>
            </Fragment>
          ))}
        </div>
        <div className="gk-path-foot">
          <span>
            <i data-k="lime" />
            Custom-built for this kart
          </span>
          <span>
            <i data-k="grey" />
            {d.other}
          </span>
        </div>
      </div>
      <figcaption className="gk-cap">{d.caption}</figcaption>
    </figure>
  );
}
