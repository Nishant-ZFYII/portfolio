import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowDown, ArrowLeft } from 'lucide-react';
import { Fan } from '@/components/gokart/fan';
import { HeroReel, Rise } from '@/components/gokart/film';
import { DeepBar } from '@/components/gokart/deep-shell';
import { BASE, D, DEEP } from '@/components/hudson/deep-data';
import { RAIL } from '@/components/hudson/data';
import { BigLinks, DeepCards, LiveMaps, ToolRow } from '@/components/hudson/parts';
import { Picker } from '@/components/hudson/picker';
import '@/components/gokart/film.css';
import '@/components/hudson/hudson.css';

export const dynamicParams = false;

export function generateStaticParams() {
  return DEEP.map((p) => ({ page: p.slug }));
}

type Props = { params: Promise<{ page: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { page } = await params;
  const p = DEEP.find((d) => d.slug === page);
  if (!p) notFound();
  return { title: `${p.title} · Hudson River Park mapping`, description: p.line };
}

export default async function HudsonDeepPage({ params }: Props) {
  const { page } = await params;
  const i = DEEP.findIndex((d) => d.slug === page);
  if (i < 0) notFound();
  const p = DEEP[i];
  const chapter = RAIL.find((c) => c.id === p.chapter);

  return (
    <div className="gk">
      <noscript>
        <style>{'.gk-rise{opacity:1!important;transform:none!important}.gk .hr-pick-say ol{display:block!important}.gk .hr-pick-say li{visibility:visible!important;opacity:1!important;margin-bottom:2rem}.gk .hr-pick-pic{min-height:0!important;align-self:start!important}.gk .hr-pick-go{display:none!important}'}</style>
      </noscript>
      <DeepBar slug={p.slug} chapter={p.chapter} base={BASE} title="Hudson River Park" pages={DEEP} back="Back to the main page" />

      <main>
        <section className="gk-hero gk-dhero hr-dhero" aria-labelledby="gk-title">
          <HeroReel stem={p.hero} />
          <div className="gk-wrap gk-hero-inner">
            <div className="gk-kicker">
              <i />
              <span>Hudson River Park</span>
              <span>
                Page {i + 1} of {DEEP.length}
              </span>
            </div>
            <h1 id="gk-title">{p.title}</h1>
            <p className="gk-hero-sub">{p.line}</p>
            <div className="hr-start">
              <a className="hr-play" href="#clips">
                See the {p.scenes.length} short clips
                <ArrowDown size={18} />
              </a>
              <a href="#under-the-hood">
                Under the hood
                <ArrowDown size={16} />
              </a>
            </div>
            <div className="gk-stats">
              {p.stats.map((s) => (
                <div className="gk-stat" key={s.label}>
                  <div className="gk-stat-v">{s.value}</div>
                  <div className="gk-stat-l">{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="gk-sec" id="clips" aria-labelledby="clips-h">
          <div className="gk-wrap">
            <Rise>
              <div className="gk-sec-k">{p.scenes.length} short clips</div>
              <h2 id="clips-h">How it went, step by step.</h2>
              <Picker items={p.scenes} dir={D} label={p.title} wide />
            </Rise>
          </div>
        </section>

        <section className="gk-sec" aria-labelledby="end-h">
          <div className="gk-wrap">
            <Rise>
              <h2 id="end-h">{p.end.t}</h2>
              <p className="gk-ch-lede">{p.end.d}</p>
              {p.chapter === 'use' && (
                <div className="hr-media">
                  <LiveMaps />
                </div>
              )}
              <BigLinks items={p.end.links} />
            </Rise>
            <Rise>
              <h3 className="hr-h3">The technical guide</h3>
              <p>{p.guide.d}</p>
              <Fan pics={p.guide.pics} href={p.guide.href} label="Read the guide" />
            </Rise>
          </div>
        </section>

        <section className="gk-sec" id="under-the-hood" aria-labelledby="work-h">
          <div className="gk-wrap">
            <Rise>
              <div className="gk-sec-k">The technical work</div>
              <h2 id="work-h">Under the hood.</h2>
              <ul className="hr-work" data-n={p.work.length}>
                {p.work.map((w) => (
                  <li key={w.t}>
                    <h3>{w.t}</h3>
                    <p>{w.d}</p>
                  </li>
                ))}
              </ul>
              <ToolRow names={p.tools} />
            </Rise>
          </div>
        </section>

        <section className="gk-sec" data-tone="panel" aria-labelledby="gk-next-h">
          <div className="gk-wrap">
            <div className="gk-sec-k">Keep going</div>
            <h2 id="gk-next-h">The other pages.</h2>
            <DeepCards skip={p.slug} />
            <Link className="gk-btn gk-dback" href={`${BASE}#${p.chapter}`}>
              <ArrowLeft size={15} />
              {chapter ? `Back to chapter ${chapter.num} of the main page` : 'Back to the main page'}
            </Link>
          </div>
        </section>
      </main>

      <footer className="gk-foot">
        <div className="gk-wrap gk-foot-in">
          <span>Nishant Pushparaju · Hudson River Park mapping · ASAS Labs, NYU · August – December 2026</span>
          <span>
            <Link href="/">Back to the portfolio</Link>
          </span>
        </div>
      </footer>
    </div>
  );
}
