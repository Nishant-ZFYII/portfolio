import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowDown, ArrowRight, ArrowUpRight } from 'lucide-react';
import { Rise } from '@/components/gokart/film';
import { ToolRow } from '@/components/hudson/parts';
import { HomeBar, Opening, Skills, Projects } from '@/components/home/parts';
import { Foot, MAIL } from '@/components/home/page';
import { ABOUT, CONTACT, HERO, PATH, PROJECTS, PROOF, SKILLS, STOPS, V } from '@/components/home/data';
import { TOOLS } from '@/components/home/tools';
import { siteConfig } from '@/lib/shared';

const title = 'Nishant Pushparaju · Robotics, Perception and Autonomy Engineer';
const description = 'Robotics engineer for perception and autonomy. Level 2 autonomous go-kart, LiDAR mapping, motion planning, and a first-author paper at IEEE CASE 2026.';

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: { absolute: title },
  description,
  openGraph: { title, description, type: 'website', images: [{ url: '/images/home/og.jpg', width: 1200, height: 630 }] },
};

export default function HomePage() {
  const [first, ...rest] = HERO.name.split(' ');
  return (
    <div className="gk">
      <noscript>
        <style>{'.gk-rise{opacity:1!important;transform:none!important}.gk .hm-skill-stack{display:block}.gk .hm-skill-txt{visibility:visible;opacity:1;margin-bottom:2rem}'}</style>
      </noscript>
      <HomeBar mail={MAIL} linkedin={siteConfig.linkedin} />
      <main>
        <Opening stem={`${V}/wall`} stops={STOPS}>
          <h1 id="hm-title">
            <span>{first}</span> <span>{rest.join(' ')}</span>
          </h1>
          <p className="hm-line">{HERO.line}</p>
          <p className="hm-role">
            LiDAR Characterization & Perception Engineer at{' '}
            <a href={siteConfig.companyUrl} target="_blank" rel="noreferrer">
              Aeva
            </a>
          </p>
          <div className="hm-cta">
            <a className="hm-btn" data-fill="" href="#work">
              See my work
              <ArrowDown size={18} />
            </a>
            <a className="hm-btn" href="#contact">
              Get in touch
            </a>
          </div>
        </Opening>

        <section className="hm-proof" aria-label="In short">
          <div className="gk-wrap hm-proof-in">
            {PROOF.map((p) => (
              <Link href={p.href} key={p.v}>
                <b>{p.v}</b>
                <span>{p.l}</span>
              </Link>
            ))}
          </div>
        </section>

        <section className="gk-sec hm-sec" id="work" aria-labelledby="work-h">
          <div className="gk-wrap">
            <Rise>
              <div className="gk-sec-k">Projects</div>
              <h2 id="work-h">Selected work</h2>
            </Rise>
            <Projects items={PROJECTS} />
          </div>
        </section>

        <section className="gk-sec hm-sec" data-tone="panel" id="skills" aria-labelledby="skills-h">
          <div className="gk-wrap">
            <Rise>
              <div className="gk-sec-k">Skills</div>
              <h2 id="skills-h">The full robotics stack</h2>
              <p className="gk-ch-lede">Pick an area to see the projects behind it, and what I did in each of them.</p>
            </Rise>
            <Skills items={SKILLS} />
            <ToolRow tools={TOOLS} title="Tools I work with" />
            <div className="hm-two">
              <Link className="hm-btn" href="/work/stack">
                All tools and platforms
                <ArrowRight size={18} />
              </Link>
            </div>
          </div>
        </section>

        <section className="gk-sec hm-sec" id="about" aria-labelledby="about-h">
          <div className="gk-wrap">
            <Rise>
              <div className="gk-sec-k">About</div>
              <h2 id="about-h">Robotics engineer, from sensor to actuator</h2>
            </Rise>
            <div className="hm-about">
              <img className="hm-face" src="/images/home/portrait.jpg" alt="Nishant Pushparaju" width={640} height={800} loading="lazy" />
              <div className="hm-about-txt">
                {ABOUT.map((p) => (
                  <p key={p}>{p}</p>
                ))}
                <ol className="hm-path">
                  {PATH.map((x) => (
                    <li key={x.when}>
                      <time>{x.when}</time>
                      <div>
                        <b>{x.who}</b>
                        <span>{x.what}</span>
                      </div>
                    </li>
                  ))}
                </ol>
                <div className="hm-two">
                  <a className="hm-btn" href={siteConfig.resume} target="_blank" rel="noreferrer">
                    Résumé (PDF)
                    <ArrowUpRight size={18} />
                  </a>
                  <Link className="hm-btn" href="/work/timeline">
                    Full timeline
                    <ArrowRight size={18} />
                  </Link>
                  <Link className="hm-btn" href="/work/papers">
                    Publications
                    <ArrowRight size={18} />
                  </Link>
                  <Link className="hm-btn" href="/work/open-source">
                    Open source
                    <ArrowRight size={18} />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="gk-sec hm-sec hm-contact" data-tone="panel" id="contact" aria-labelledby="contact-h">
          <div className="gk-wrap">
            <Rise>
              <div className="gk-sec-k">Contact</div>
              <h2 id="contact-h">Get in touch</h2>
              <div className="hr-go" data-n="4">
                {CONTACT.map((l) => {
                  const out = l.href.startsWith('http');
                  return (
                    <a key={l.k} href={l.href} target={out ? '_blank' : undefined} rel={out ? 'noreferrer' : undefined}>
                      <small>{l.k}</small>
                      <strong>
                        {l.t}
                        <ArrowUpRight size={24} aria-hidden="true" />
                      </strong>
                      <span>{l.d}</span>
                    </a>
                  );
                })}
              </div>
            </Rise>
          </div>
        </section>
      </main>
      <Foot />
    </div>
  );
}
