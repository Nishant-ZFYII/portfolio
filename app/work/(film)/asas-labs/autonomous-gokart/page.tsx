import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowDown, ArrowRight } from 'lucide-react';
import {
  BASE,
  CHAPTERS,
  DEEP_PAGES,
  DOCS_MAIN,
  HERO_STATS,
  INTERLUDE,
  LINKS,
  NEXT_ITEMS,
  NUMBERS,
  RULES,
  STATUS_LEGEND,
} from '@/components/gokart/data';
import { Fan, PAGES } from '@/components/gokart/fan';
import { ChapterSection, ExternalLink, HeroReel, LoopThumb, Rise, StackMap, TimelineFilm, TopBar } from '@/components/gokart/film';
import '@/components/gokart/film.css';

export const metadata: Metadata = {
  title: 'Autonomous go-kart',
  description:
    'How I took over an electric go-kart that had never driven itself and made it autonomous within five months: it drives from A to B by itself and has stopped for people in its way. A video walkthrough.',
};

export default function GoKartFilm() {
  const [first, second, ...rest] = CHAPTERS;

  return (
    <div className="gk">
      <noscript>
        <style>{'.gk-rise{opacity:1!important;transform:none!important}'}</style>
      </noscript>
      <TopBar />

      <main>
        {/* ── Hero ── */}
        <section className="gk-hero" aria-labelledby="gk-title">
          <HeroReel />
          <div className="gk-wrap gk-hero-inner">
            <div className="gk-kicker">
              <i />
              <span>ASAS Labs · NYU</span>
              <span>July – December 2026</span>
              <Link className="gk-short" href={`${BASE}/timeline-and-status`}>
                Short on time? 2-minute summary
                <ArrowRight size={14} />
              </Link>
            </div>
            <h1 id="gk-title">
              I took over a <span style={{ whiteSpace: 'nowrap' }}>go-kart</span> that had never driven itself. Within five months <em>it was autonomous.</em>
            </h1>
            <p className="gk-hero-sub">
              It steers, accelerates and brakes by itself from A to B on a mapped route, and at walking pace it has stopped
              for people in its way. A person walks alongside with a gamepad, watches it the whole time and can take
              over at any moment. That makes it Level 2 on the SAE scale used for cars.
            </p>
            <div className="gk-stats">
              {HERO_STATS.map((s) => (
                <div className="gk-stat" key={s.value}>
                  <div className="gk-stat-v">{s.value}</div>
                  <div className="gk-stat-l">{s.label}</div>
                  <div className="gk-stat-d">{s.date}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── Shortcut for readers who came for the engineering ── */}
        <nav className="gk-quick" aria-label="Go to the technical pages">
          <div className="gk-wrap gk-quick-in">
            <span>Here for the engineering?</span>
            <a href="#technical">
              Technical pages
              <ArrowDown size={14} />
            </a>
            <a href="#docs">
              Code and documentation
              <ArrowDown size={14} />
            </a>
          </div>
        </nav>

        {/* ── The timeline film ── */}
        <TimelineFilm />

        {/* ── How to read the status words ── */}
        <section className="gk-legend" aria-label="What the status words mean">
          <div className="gk-wrap gk-legend-in">
            <p>
              Every chapter ends with how far that part was tested. This is what the labels mean.
            </p>
            {STATUS_LEGEND.map((s) => (
              <p key={s.label}>
                <span className="gk-status" data-s={s.kind}>
                  {s.label}
                </span>
                <br />
                {s.meaning}
              </p>
            ))}
          </div>
        </section>

        {/* ── The story ── */}
        <ChapterSection chapter={first} />
        <ChapterSection chapter={second} />

        <section className="gk-inter" aria-labelledby="gk-inter-h">
          <div className="gk-wrap gk-inter-in">
            <Rise>
              <div className="gk-inter-big">
                {INTERLUDE.big}
                <small>{INTERLUDE.bigNote}</small>
              </div>
            </Rise>
            <Rise>
              <h2 id="gk-inter-h">{INTERLUDE.title}</h2>
              {INTERLUDE.body.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </Rise>
          </div>
        </section>

        {rest.map((c) => (
          <ChapterSection chapter={c} key={c.id} />
        ))}

        {/* ── The stack ── */}
        <section className="gk-sec" data-tone="panel" id="stack" aria-labelledby="gk-stack-h">
          <div className="gk-wrap">
            <Rise>
              <div className="gk-sec-k">The whole system</div>
              <h2 id="gk-stack-h">How the kart works, part by part.</h2>
              <p className="gk-sec-lede">
                The sensors see, the computer works out where it is and what is around it, decides what to do, and the kart
                acts. Pick a part to see what it does and what I did on it.
              </p>
            </Rise>
            <Rise>
              <StackMap />
            </Rise>
          </div>
        </section>

        {/* ── Numbers ── */}
        <section className="gk-sec" id="numbers" aria-labelledby="gk-num-h">
          <div className="gk-wrap">
            <Rise>
              <div className="gk-sec-k">Results</div>
              <h2 id="gk-num-h">What changed in five months.</h2>
            </Rise>
            <Rise>
              <div className="gk-nums">
                {NUMBERS.map((n) => (
                  <div className="gk-num" key={n.label}>
                    <div className="gk-num-v">
                      {n.from && (
                        <>
                          <span>{n.from}</span>
                          <ArrowRight aria-label="to" />
                        </>
                      )}
                      <b>{n.to}</b>
                    </div>
                    <h3>{n.label}</h3>
                    <p>{n.d}</p>
                  </div>
                ))}
              </div>
            </Rise>
          </div>
        </section>

        {/* ── How I work ── */}
        <section className="gk-sec" data-tone="panel" aria-labelledby="gk-rules-h">
          <div className="gk-wrap">
            <Rise>
              <div className="gk-sec-k">How I work</div>
              <h2 id="gk-rules-h">What this project taught me.</h2>
              <p className="gk-sec-lede">
                Most of these come from a mistake I made once.
              </p>
            </Rise>
            <Rise>
              <div className="gk-rules">
                {RULES.map((r, i) => (
                  <div className="gk-rule" key={r.title}>
                    <div className="gk-rule-n">0{i + 1}</div>
                    <h3>{r.title}</h3>
                    <p>{r.body}</p>
                  </div>
                ))}
              </div>
            </Rise>
          </div>
        </section>

        {/* ── Handover ── */}
        <section className="gk-sec" aria-labelledby="gk-open-h">
          <div className="gk-wrap">
            <Rise>
              <div className="gk-sec-k">Handover</div>
              <h2 id="gk-open-h">For the next lab members.</h2>
              <p className="gk-sec-lede">
                The kart stays in the lab as a research vehicle. This is the list I am handing over, with what is ready and what comes next.
              </p>
            </Rise>
            <Rise>
              <div className="gk-open">
                {NEXT_ITEMS.map((o) => (
                  <div className="gk-open-i" key={o.t}>
                    <div>
                      {o.t}
                      <span>{o.d}</span>
                    </div>
                  </div>
                ))}
              </div>
            </Rise>
          </div>
        </section>

        {/* ── Go deeper ── */}
        <section className="gk-sec" data-tone="panel" id="technical" aria-labelledby="gk-deep-h">
          <div className="gk-wrap">
            <Rise>
              <div className="gk-sec-k">Go deeper</div>
              <h2 id="gk-deep-h">My work, part by part.</h2>
            </Rise>
            <Rise>
              <div className="gk-pages">
                {DEEP_PAGES.map((p) => (
                  <Link className="gk-page" href={p.href} key={p.href}>
                    <div className="gk-page-img">
                      <LoopThumb stem={p.poster} />
                    </div>
                    <div className="gk-page-b">
                      <div className="gk-page-t">
                        {p.t}
                        <ArrowRight size={16} />
                      </div>
                      <p className="gk-page-d">{p.d}</p>
                    </div>
                  </Link>
                ))}
              </div>
            </Rise>
            <Rise>
              <h3 className="gk-links-h" id="docs">
                The documentation
              </h3>
              <p>{DOCS_MAIN.d}</p>
              <Fan pics={DOCS_MAIN.pics.map((n) => `${PAGES}/${n}.jpg`)} href={DOCS_MAIN.href} label="Read the documentation" />
            </Rise>
            <Rise>
              <h3 className="gk-links-h">The code and the 3D map</h3>
              <div className="gk-links">
                {LINKS.map((l) => (
                  <ExternalLink key={l.t} {...l} />
                ))}
              </div>
            </Rise>
          </div>
        </section>
      </main>

      <footer className="gk-foot">
        <div className="gk-wrap gk-foot-in">
          <span>Nishant Pushparaju · Autonomous go-kart · ASAS Labs, NYU · July – December 2026</span>
          <span>
            <Link href="/">Back to the portfolio</Link>
          </span>
        </div>
      </footer>
    </div>
  );
}
