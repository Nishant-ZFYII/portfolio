'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { ArrowDown, ArrowRight, ArrowUpRight, Menu, X } from 'lucide-react';
import { siteConfig } from '@/lib/shared';
import type { Project, Skill } from './data';

/** Sticky bar: the name, the parts of the site, and the two ways to reach him. `at` is '/' on every page but the first. */
export function HomeBar({ mail, linkedin, at = '' }: { mail: string; linkedin: string; at?: string }) {
  const [open, setOpen] = useState(false);
  const links = [
    ['#work', 'Work'],
    ['#skills', 'Skills'],
    ['#about', 'About'],
  ];
  return (
    <header className="gk-bar hm-bar" onKeyDown={(e) => e.key === 'Escape' && setOpen(false)}>
      <a href={at || '#top'} className="hm-bar-name">
        Nishant Pushparaju
      </a>
      <nav id="hm-menu" aria-label="Site" data-open={open || undefined} onClick={(e) => (e.target as Element).closest('a') && setOpen(false)}>
        {links.map(([h, t]) => (
          <a key={h} href={at + h}>
            {t}
          </a>
        ))}
        <Link href="/work/papers">Papers</Link>
        <Link href="/work/timeline">Timeline</Link>
        <a className="hm-menu-only" href={siteConfig.resume} target="_blank" rel="noreferrer">
          Résumé
        </a>
        <a className="hm-menu-only" href={linkedin} target="_blank" rel="noreferrer">
          LinkedIn
        </a>
      </nav>
      <div className="hm-bar-go">
        <a className="hm-pill" href={siteConfig.resume} target="_blank" rel="noreferrer">
          Résumé
          <ArrowUpRight size={14} />
        </a>
        <a className="hm-pill" href={linkedin} target="_blank" rel="noreferrer">
          LinkedIn
          <ArrowUpRight size={14} />
        </a>
        <a className="hm-pill" data-fill="" href={mail}>
          Email
        </a>
        <button type="button" className="hm-menu-btn" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} aria-controls="hm-menu" onClick={() => setOpen(!open)}>
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>
    </header>
  );
}

/** The film behind the headline: a wall of clips from all projects. The line in the corner names the one on screen and links to it. */
export function Opening({ stem, stops, children }: { stem: string; stops: { at: number; t: string; href: string }[]; children: React.ReactNode }) {
  const video = useRef<HTMLVideoElement | null>(null);
  const [i, setI] = useState(0);

  useEffect(() => {
    const el = video.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    el.src = `${stem}${window.matchMedia('(max-width: 700px)').matches ? '-s' : ''}.mp4`;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) el.play().catch(() => {});
        else el.pause();
      },
      { threshold: 0.05 },
    );
    io.observe(el);
    let raf = 0;
    const tick = () => {
      raf = requestAnimationFrame(tick);
      let n = 0;
      stops.forEach((x, j) => {
        if (el.currentTime >= x.at) n = j;
      });
      setI((p) => (p === n ? p : n));
    };
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
    };
  }, [stem, stops]);

  const s = stops[i];
  const inside = (
    <>
      <span key={s.t}>{s.t}</span>
      {s.href.startsWith('#') ? <ArrowDown size={16} /> : <ArrowRight size={16} />}
    </>
  );
  return (
    <section className="hm-hero" id="top" aria-labelledby="hm-title">
      <div className="hm-film" aria-hidden="true">
        <video ref={video} poster={`${stem}.jpg`} muted loop playsInline preload="auto" />
      </div>
      <div className="gk-wrap hm-hero-in">
        <div className="hm-hero-txt">{children}</div>
        {s.href.startsWith('#') ? (
          <a className="hm-now" href={s.href}>
            {inside}
          </a>
        ) : (
          <Link className="hm-now" href={s.href}>
            {inside}
          </Link>
        )}
      </div>
    </section>
  );
}

/** A muted loop for a tile. It plays while it is on screen and loads nothing before that. */
export function Loop({ stem }: { stem: string }) {
  const ref = useRef<HTMLVideoElement | null>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) el.play().catch(() => {});
        else el.pause();
      },
      { threshold: 0.3 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return <video ref={ref} src={`${stem}.mp4`} poster={`${stem}.jpg`} muted loop playsInline preload="none" aria-hidden="true" tabIndex={-1} />;
}

/** "go-kart" never breaks at its hyphen */
const title = (t: string) => t.split('go-kart').flatMap((s, n) => (n ? [<span className="hm-nb" key={n}>go-kart</span>, s] : [s]));

/** The projects: the first one as wide as the page with its text on the film, the others as rows with the film on the left. */
export function Projects({ items, lead = true }: { items: Project[]; lead?: boolean }) {
  return (
    <div className="hm-rows">
      {items.map((p, i) => (
        <Link className="hm-row" data-lead={lead && i === 0 ? '' : undefined} href={p.href} key={p.href}>
          <div className="hm-row-pic">
            <Loop stem={p.stem} />
            {p.tag && <span className="gk-clip-tag">{p.tag}</span>}
          </div>
          <div className="hm-row-in">
            <small>{p.k}</small>
            <h3>{title(p.t)}</h3>
            <p>{p.d}</p>
            <dl>
              {p.nums.map((x) => (
                <div key={x.v}>
                  <dt>{x.v}</dt>
                  <dd>{x.l}</dd>
                </div>
              ))}
            </dl>
            <div className="hm-row-end">
              <ul className="hm-chips">
                {p.tools.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
              <span className="hm-row-go">
                Open project
                <ArrowRight size={17} />
              </span>
            </div>
          </div>
        </Link>
      ))}
    </div>
  );
}

/** The skills as a list; the one that is open shows the projects behind it, each with its own clip. All panels lie in one cell, so the page never jumps. */
export function Skills({ items }: { items: Skill[] }) {
  const [i, setI] = useState(0);
  return (
    <div className="hm-skills">
      <div className="hm-skill-tabs" role="group" aria-label="Which skill">
        {items.map((x, n) => (
          <button type="button" key={x.tab} aria-pressed={n === i} onClick={() => setI(n)}>
            {x.tab}
            <ArrowRight size={18} aria-hidden="true" />
          </button>
        ))}
      </div>
      <div className="hm-skill-stack">
        {items.map((x, n) => (
          <div className="hm-skill-txt" key={x.tab} data-on={n === i} inert={n !== i}>
            <h3>{x.tab}</h3>
            <p>{x.line}</p>
            <div className="hm-skill-work" data-n={x.work.length}>
              {x.work.map((w) => (
                <Link href={w.href} key={w.stem}>
                  <div>{n === i && <Loop stem={w.stem} />}</div>
                  <strong>
                    {w.t}
                    <ArrowRight size={17} aria-hidden="true" />
                  </strong>
                  <span>{w.d}</span>
                </Link>
              ))}
            </div>
            <ul className="hm-chips">
              {x.tools.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}
