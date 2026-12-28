import type { ReactNode } from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { siteConfig } from '@/lib/shared';
import { HomeBar, Loop } from './parts';
import { PROJECTS } from './data';
import '@/components/gokart/film.css';
import '@/components/hudson/hudson.css';
import '@/components/case/case.css';
import '@/components/terra/terra.css';
import './home.css';

export const MAIL = `mailto:${siteConfig.email}`;

export function Foot() {
  return (
    <footer className="gk-foot">
      <div className="gk-wrap gk-foot-in">
        <span>© 2026 Nishant Pushparaju</span>
        <span>
          <Link href="/work">All projects</Link>
        </span>
        <span>
          <Link href="/work/papers">Papers</Link>
        </span>
        <span>
          <Link href="/work/open-source">Open source</Link>
        </span>
        <span>
          <Link href="/work/stack">Tools</Link>
        </span>
        <span>
          <Link href="/work/timeline">Timeline</Link>
        </span>
      </div>
    </footer>
  );
}

export function Plain({ k, h, lede, children }: { k: string; h: string; lede?: string; children: ReactNode }) {
  return (
    <div className="gk">
      <noscript>
        <style>{'.gk-rise{opacity:1!important;transform:none!important}'}</style>
      </noscript>
      <HomeBar mail={MAIL} linkedin={siteConfig.linkedin} at="/" />
      <main className="gk-wrap hm-page">
        <div className="gk-sec-k">{k}</div>
        <h1>{h}</h1>
        {lede && <p className="hm-page-lede">{lede}</p>}
        {children}
      </main>
      <Foot />
    </div>
  );
}

/** small moving links to projects */
export function Minis({ items }: { items: { href: string; t: string }[] }) {
  return (
    <div className="hm-minis">
      {items.map((m) => (
        <Link className="hm-mini" href={m.href} key={m.href}>
          <div>
            <Loop stem={PROJECTS.find((p) => p.href === m.href)!.stem} />
          </div>
          <span>
            {m.t}
            <ArrowRight size={16} aria-hidden="true" />
          </span>
        </Link>
      ))}
    </div>
  );
}
