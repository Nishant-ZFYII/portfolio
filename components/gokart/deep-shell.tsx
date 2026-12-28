'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, ChevronDown } from 'lucide-react';
import { BASE, DEEP_PAGES } from './data';

export interface TocItem {
  id: string;
  title: string;
}

/** The walkthrough's top bar, with the deep pages on the rail instead of the chapters. The go-kart is the default project. */
export function DeepBar({
  slug,
  chapter,
  base = BASE,
  title = 'Autonomous go-kart',
  pages = DEEP_PAGES,
  back = 'Back to the walkthrough',
}: {
  slug: string;
  chapter: string;
  base?: string;
  title?: string;
  pages?: { slug: string; href: string; rail: string }[];
  back?: string;
}) {
  const bar = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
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
      window.removeEventListener('scroll', onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <header className="gk-bar" data-deep="true">
      <Link href={`${base}#${chapter}`} className="gk-bar-home">
        <ArrowLeft size={14} />
        {back}
      </Link>
      <Link href={base} className="gk-bar-title">
        {title}
      </Link>
      <nav className="gk-rail" aria-label="Pages in this project">
        {pages.map((p, i) => (
          <Link key={p.slug} href={p.href} aria-current={p.slug === slug ? 'page' : undefined}>
            <span>Page {i + 1}</span>
            <b>{p.rail}</b>
          </Link>
        ))}
      </nav>
      <div className="gk-progress" ref={bar} />
    </header>
  );
}

/** Sections of the page on a vertical line that fills in as you read, like the timeline on the walkthrough. */
export function SectionLine({ items, slug }: { items: TocItem[]; slug: string }) {
  const [cur, setCur] = useState(-1);

  useEffect(() => {
    let raf = 0;
    const pick = () => {
      raf = 0;
      let at = -1;
      items.forEach((it, i) => {
        const el = document.getElementById(it.id);
        if (el && el.getBoundingClientRect().top < window.innerHeight * 0.35) at = i;
      });
      // at the very end the last section is the one being read, however short it is
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) at = items.length - 1;
      setCur(at);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(pick);
    };
    pick();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [items]);

  const list = (
    <ol>
      {items.map((it, i) => (
        <li key={it.id}>
          <a href={`#${it.id}`} aria-current={cur === i ? 'true' : undefined} data-done={cur > i}>
            <i />
            {it.title}
          </a>
        </li>
      ))}
    </ol>
  );

  return (
    <>
      <nav className="gk-secline" aria-label="On this page">
        <div className="gk-side-l">On this page</div>
        {list}
      </nav>
      <details className="gk-secfold">
        <summary>
          <span>On this page, and other pages</span>
          <ChevronDown size={16} />
        </summary>
        <nav aria-label="On this page">{list}</nav>
        {/* the page links in the top bar are hidden at this width */}
        <nav aria-label="Pages in this project">
          <div className="gk-foldpages">
            <div className="gk-side-l">Other pages</div>
            {DEEP_PAGES.map((p) => (
              <Link key={p.slug} href={p.href} aria-current={p.slug === slug ? 'page' : undefined}>
                {p.rail}
              </Link>
            ))}
          </div>
        </nav>
      </details>
    </>
  );
}
