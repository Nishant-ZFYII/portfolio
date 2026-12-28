import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { createRelativeLink } from 'fumadocs-ui/mdx';
import { source } from '@/lib/source';
import { BASE, CHAPTERS, DEEP_PAGES, MAP_URL, PAGE_DOCS, PAGE_LINKS } from '@/components/gokart/data';
import { Fan, PAGES } from '@/components/gokart/fan';
import { HeroReel, LoopThumb, OutLinks } from '@/components/gokart/film';
import { DeepBar, SectionLine } from '@/components/gokart/deep-shell';
import { ClipRow, DeepClip, Diagram, Milestone, Milestones, Result, Skills, Spec, Specs, Story } from '@/components/gokart/deep';
import '@/components/gokart/film.css';

// The go-kart deep pages. The text is the MDX in content/work/asas-labs/autonomous-gokart; the frame around it
// is the walkthrough's own (same bar, type, colours and clips), not the docs layout.

export const dynamicParams = false;

export function generateStaticParams() {
  return DEEP_PAGES.map((p) => ({ page: p.slug }));
}

type Props = { params: Promise<{ page: string }> };

function find(slug: string) {
  const i = DEEP_PAGES.findIndex((p) => p.slug === slug);
  const doc = source.getPage(['asas-labs', 'autonomous-gokart', slug]);
  return i >= 0 && doc ? { i, card: DEEP_PAGES[i], doc } : undefined;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const hit = find((await params).page);
  if (!hit) notFound();
  return { title: `${hit.doc.data.title} · Autonomous go-kart`, description: hit.doc.data.description };
}

export default async function GoKartDeepPage({ params }: Props) {
  const hit = find((await params).page);
  if (!hit) notFound();
  const { i, card, doc } = hit;
  const { body: MDX, toc } = await doc.data.load();

  const sections = toc
    .filter((t) => t.depth === 2)
    .map((t) => ({ id: t.url.replace(/^#/, ''), title: typeof t.title === 'string' ? t.title : headingText(t.title) }));
  const prev = DEEP_PAGES[i - 1];
  const next = DEEP_PAGES[i + 1];
  const docs = PAGE_LINKS[card.slug]?.find((l) => l.t === 'Full documentation');
  const chapter = CHAPTERS.find((c) => c.id === card.chapter);

  return (
    <div className="gk">
      <DeepBar slug={card.slug} chapter={card.chapter} />

      <main>
        <section className="gk-hero gk-dhero" aria-labelledby="gk-title">
          <HeroReel stem={card.hero} />
          <div className="gk-wrap gk-hero-inner">
            <div className="gk-kicker">
              <i />
              <span>Go deeper</span>
              <span>
                Page {i + 1} of {DEEP_PAGES.length}
              </span>
            </div>
            <h1 id="gk-title">{doc.data.title}</h1>
            <p className="gk-hero-sub">{doc.data.description}</p>
            <OutLinks items={PAGE_LINKS[card.slug]} />
            <div className="gk-stats">
              {card.stats.map((s) => (
                <div className="gk-stat" key={s.label}>
                  <div className="gk-stat-v">{s.value}</div>
                  <div className="gk-stat-l">{s.label}</div>
                  <div className="gk-stat-d">{s.date}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <div className="gk-wrap gk-dgrid">
          <SectionLine items={sections} slug={card.slug} />
          <article className="gk-doc">
            <MDX
              components={{
                a: createRelativeLink(source, doc),
                ClipRow,
                DeepClip,
                Diagram,
                Milestone,
                Milestones,
                MapLink: () => <OutLinks items={[{ t: 'Explore this map in 3D', href: MAP_URL }]} />,
                Result,
                Skills,
                Spec,
                Specs,
                Story,
              }}
            />
          </article>
        </div>

        {docs && (
          <section className="gk-sec" aria-labelledby="gk-docs-h">
            <div className="gk-wrap">
              <div className="gk-sec-k">Documentation</div>
              <h2 id="gk-docs-h">All the details on this part.</h2>
              <Fan pics={[3, 1, 0, 2].map((n) => `${PAGES}/${PAGE_DOCS[card.slug]}-${n}.jpg`)} href={docs.href} label="Read the documentation" />
            </div>
          </section>
        )}

        <section className="gk-sec" data-tone="panel" aria-labelledby="gk-next-h">
          <div className="gk-wrap">
            <div className="gk-sec-k">Keep going</div>
            <h2 id="gk-next-h">{next ? 'Next page, or back to the story.' : 'That was the last page.'}</h2>
            <div className="gk-pages" data-n="2">
              {[prev && { p: prev, k: 'Previous' }, next && { p: next, k: 'Next' }].map(
                (it) =>
                  it && (
                    <Link className="gk-page" href={it.p.href} key={it.p.slug}>
                      <div className="gk-page-img">
                        <LoopThumb stem={it.p.poster} />
                      </div>
                      <div className="gk-page-b">
                        <div className="gk-side-l">{it.k}</div>
                        <div className="gk-page-t">
                          {it.p.t}
                          {it.k === 'Next' ? <ArrowRight size={16} /> : <ArrowLeft size={16} />}
                        </div>
                        <p className="gk-page-d">{it.p.d}</p>
                      </div>
                    </Link>
                  ),
              )}
            </div>
            <Link className="gk-btn gk-dback" href={`${BASE}#${card.chapter}`}>
              <ArrowLeft size={15} />
              {chapter ? `Back to chapter ${chapter.num} of the walkthrough` : 'Back to the walkthrough'}
            </Link>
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

/** Plain text of a heading that the table of contents hands over as elements. */
function headingText(node: unknown): string {
  if (node == null || typeof node === 'boolean') return '';
  if (typeof node === 'string' || typeof node === 'number') return String(node);
  if (Array.isArray(node)) return node.map(headingText).join('');
  return headingText((node as { props?: { children?: unknown } }).props?.children);
}
