import type { ReactNode } from 'react';
import Link from 'next/link';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { ClipFrame, HeroReel, Rise, TopBar } from '@/components/gokart/film';
import type { Clip, Fact } from '@/components/gokart/data';
import { BigLinks, Facts, Head, ToolRow } from '@/components/hudson/parts';
import type { Tool } from '@/components/hudson/data';
import { Diagram, type Plan } from '@/components/case/tech';
import type { Story } from '@/components/nchsb/data';
import '@/components/gokart/film.css';
import '@/components/hudson/hudson.css';
import '@/components/case/case.css';
import '@/components/terra/terra.css';
import './onepage.css';

type Item = { t: string; d: string };
export interface Chapter {
  id: string;
  num: string;
  /** short words for the chapter list at the top */
  rail: string;
  month: string;
  when: string;
  title: string;
  lede: string;
  clips?: Clip[];
  /** heading over the middle part of this story */
  decided?: string;
  story?: Story;
  facts?: Fact[];
  /** shown before and after the clips and the story */
  before?: ReactNode;
  after?: ReactNode;
}
export interface OnePageData {
  name: string;
  reel: string;
  kicker: string[];
  h1: string;
  em: string;
  sub: string;
  stats: { value: string; label: string; date: string }[];
  quick: { t: string; href: string }[];
  goal: { h: string; p: string; media: ReactNode };
  /** heading over the middle part of every story, when it was a team decision */
  decided?: string;
  chapters: Chapter[];
  tech: { h: string; lede: string; plan: Plan; methods: Item[]; parts: Item[]; tools: Tool[] };
  end: { k: string; h: string; go: string; links: { k: string; t: string; d: string; href: string }[]; more?: string; after?: ReactNode };
}

export function Told({ s, decided = 'What I decided' }: { s: Story; decided?: string }) {
  return (
    <ul className="cs-story">
      <li>
        <small>The problem</small>
        <p>{s.problem}</p>
      </li>
      <li>
        <small>{decided}</small>
        <p>{s.decision}</p>
      </li>
      <li>
        <small>What came of it</small>
        <p>{s.result}</p>
      </li>
    </ul>
  );
}

/** One clip uses the full width, two stand side by side. */
export function Clips({ items }: { items: Clip[] }) {
  return (
    <div className={items.length > 1 ? 'hr-media op-pair' : 'hr-media'}>
      {items.map((c) => (
        <ClipFrame clip={c} key={c.stem} />
      ))}
    </div>
  );
}

export function Brag({ items }: { items: Fact[] }) {
  return (
    <div className="cs-brag">
      <Facts items={items} />
    </div>
  );
}

export function Shot({ src, alt, caption, w, h }: { src: string; alt: string; caption: string; w: number; h: number }) {
  return (
    <figure className="hr-shot op-shot">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={src} alt={alt} width={w} height={h} loading="lazy" />
      <figcaption className="gk-cap">{caption}</figcaption>
    </figure>
  );
}

function Rules({ items }: { items: Item[] }) {
  return (
    <div className="gk-rules">
      {items.map((c) => (
        <div className="gk-rule" key={c.t}>
          <h3>{c.t}</h3>
          <p>{c.d}</p>
        </div>
      ))}
    </div>
  );
}

/** A project told on a single page: film, goal, chapters, technical work, links. */
export function OnePage({ d }: { d: OnePageData }) {
  return (
    <div className="gk">
      <noscript>
        <style>{'.gk-rise{opacity:1!important;transform:none!important}'}</style>
      </noscript>
      <TopBar title={d.name} chapters={d.chapters} go={[{ href: '#under-the-hood', t: 'Technical', more: ' work' }, { href: '#code', t: d.end.go }]} />
      <main>
        <section className="gk-hero" aria-labelledby="gk-title">
          <HeroReel stem={d.reel} />
          <div className="gk-wrap gk-hero-inner">
            <div className="gk-kicker">
              <i />
              {d.kicker.map((k) => (
                <span key={k}>{k}</span>
              ))}
            </div>
            <h1 id="gk-title">
              {d.h1} <em>{d.em}</em>
            </h1>
            <p className="gk-hero-sub">{d.sub}</p>
            <div className="gk-stats">
              {d.stats.map((s) => (
                <div className="gk-stat" key={s.value}>
                  <div className="gk-stat-v">{s.value}</div>
                  <div className="gk-stat-l">{s.label}</div>
                  <div className="gk-stat-d">{s.date}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <nav className="gk-quick hr-quick" aria-label="Shortcuts">
          <div className="gk-wrap gk-quick-in">
            <span>Where to start?</span>
            {d.quick.map((q) =>
              q.href.startsWith('#') ? (
                <a href={q.href} key={q.href}>
                  {q.t}
                  <ArrowDown size={14} />
                </a>
              ) : (
                <a href={q.href} target="_blank" rel="noreferrer" key={q.href}>
                  {q.t}
                  <ArrowUpRight size={14} />
                </a>
              ),
            )}
          </div>
        </nav>

        <section className="gk-sec" id="goal" aria-labelledby="goal-h">
          <div className="gk-wrap">
            <Rise>
              <div className="gk-sec-k">The goal</div>
              <h2 id="goal-h">{d.goal.h}</h2>
              <p className="gk-ch-lede">{d.goal.p}</p>
            </Rise>
            <Rise>{d.goal.media}</Rise>
          </div>
        </section>

        {d.chapters.map((c) => (
          <section className="gk-chapter" id={c.id} aria-labelledby={`${c.id}-h`} key={c.id}>
            <div className="gk-wrap">
              <Head id={c.id} num={c.num} when={c.when} title={c.title} lede={[c.lede]} />
              {c.before && <Rise>{c.before}</Rise>}
              <Rise>
                {c.clips && <Clips items={c.clips} />}
                {c.story && <Told s={c.story} decided={c.decided ?? d.decided} />}
                {c.facts && <Brag items={c.facts} />}
              </Rise>
              {c.after && <Rise>{c.after}</Rise>}
            </div>
          </section>
        ))}

        <section className="gk-sec" data-tone="panel" id="under-the-hood" aria-labelledby="work-h">
          <div className="gk-wrap">
            <Rise>
              <div className="gk-sec-k">The technical work</div>
              <h2 id="work-h">{d.tech.h}</h2>
              <p className="gk-ch-lede">{d.tech.lede}</p>
              <div className="tp-dia">
                <Diagram plan={d.tech.plan} />
              </div>
              <h3 className="hr-h3">The methods, by name</h3>
              <Rules items={d.tech.methods} />
              <h3 className="hr-h3">Who did what</h3>
              <Rules items={d.tech.parts} />
              <ToolRow tools={d.tech.tools} />
            </Rise>
          </div>
        </section>

        <section className="gk-sec" id="code" aria-labelledby="code-h">
          <div className="gk-wrap">
            <Rise>
              <div className="gk-sec-k">{d.end.k}</div>
              <h2 id="code-h">{d.end.h}</h2>
              <BigLinks items={d.end.links} />
              {d.end.after}
              {d.end.more && <p className="op-more">{d.end.more}</p>}
            </Rise>
          </div>
        </section>
      </main>

      <footer className="gk-foot">
        <div className="gk-wrap gk-foot-in">
          <span>Nishant Pushparaju · {d.name}</span>
          <span>
            <Link href="/">Back to the portfolio</Link>
          </span>
        </div>
      </footer>
    </div>
  );
}
