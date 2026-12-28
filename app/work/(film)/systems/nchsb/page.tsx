import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowDown, ArrowRight, ArrowUpRight } from 'lucide-react';
import { ClipFrame, HeroReel, Rise, TopBar } from '@/components/gokart/film';
import { CLIPS as PAPER_CLIPS, PAPER, TOOL } from '@/components/case/data';
import { BigLinks, Facts, Head, ToolRow } from '@/components/hudson/parts';
import { DocCards } from '@/components/case/train';
import { DOC } from '@/components/case/train-data';
import { CLIPS, CODE, HERO_STATS, PAPER_PAGE, PART_OF, FACTS, RAIL, STORY, V, WORK, type Story } from '@/components/nchsb/data';
import '@/components/gokart/film.css';
import '@/components/hudson/hudson.css';
import '@/components/case/case.css';

export const metadata: Metadata = {
  title: 'NCHSB: a robot car for narrow corridors',
  description: 'How I taught a 1/10-scale car to find its way through narrow corridors: its steering model, a planner that knows how cars turn, a racing line and an emergency stop that does not depend on the computer.',
};

const TOOLS = [TOOL.ros, TOOL.nav2, TOOL.gazebo, TOOL.slam, TOOL.cvx, TOOL.cpp, TOOL.python, TOOL.jetson, TOOL.teensy];

function Told({ s }: { s: Story }) {
  return (
    <ul className="cs-story">
      <li>
        <small>What went wrong</small>
        <p>{s.problem}</p>
      </li>
      <li>
        <small>What I decided</small>
        <p>{s.decision}</p>
      </li>
      <li>
        <small>What came of it</small>
        <p>{s.result}</p>
      </li>
    </ul>
  );
}

export default function NchsbPage() {
  return (
    <div className="gk">
      <noscript>
        <style>{'.gk-rise{opacity:1!important;transform:none!important}'}</style>
      </noscript>
      <TopBar title="NCHSB" chapters={RAIL} go={[{ href: '#under-the-hood', t: 'Technical', more: ' work' }, { href: '#docs', t: 'Code' }]} />

      <main>
        <section className="gk-hero" aria-labelledby="gk-title">
          <HeroReel stem={`${V}/h-main`} />
          <div className="gk-wrap gk-hero-inner">
            <div className="gk-kicker">
              <i />
              <span>ASAS Labs · NYU</span>
              <span>With Nokia Bell Labs</span>
              <span>Film: simulation</span>
            </div>
            <h1 id="gk-title">
              We turned an RC truck into a car <em>that finds its own way through narrow corridors.</em>
            </h1>
            <p className="gk-hero-sub">
              NCHSB is a Traxxas Maxx with a LiDAR, a depth camera and its own computer. I led the team of three and built the simulation and the navigation. The same
              car later carried our IEEE paper, and a student team is now turning it into an indoor delivery robot.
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

        <nav className="gk-quick hr-quick" aria-label="Shortcuts">
          <div className="gk-wrap gk-quick-in">
            <span>Where to start?</span>
            <a href="#steering">
              Five problems, solved
              <ArrowDown size={14} />
            </a>
            <Link href={PAPER_PAGE}>
              The paper it led to
              <ArrowRight size={14} />
            </Link>
            <a href={CODE} target="_blank" rel="noreferrer">
              See the code
              <ArrowUpRight size={14} />
            </a>
          </div>
        </nav>

        <section className="gk-sec" id="drive" aria-labelledby="drive-h">
          <div className="gk-wrap">
            <Rise>
              <div className="gk-sec-k">The goal</div>
              <h2 id="drive-h">Drive through a corridor that leaves little room for mistakes.</h2>
              <p className="gk-ch-lede">The car is 16 inches wide and the corridors are about 6 feet, with people walking in them. Everything had to work in the simulator first, where a mistake costs a restart and not a car.</p>
            </Rise>
            <Rise>
              <div className="hr-media">
                <ClipFrame clip={CLIPS.tight} />
                <ClipFrame clip={CLIPS.nav} />
              </div>
            </Rise>
          </div>
        </section>

        <section className="gk-chapter" id="steering" aria-labelledby="steering-h">
          <div className="gk-wrap">
            <Head id="steering" num="01" when="The steering" title="I dropped the perfect model to keep the team moving." lede={['The rods that steer a real car are joined in a loop, and the simulator’s model format cannot describe a loop. My exact copy could not work there, however long I kept fixing it.']} />
            <Rise>
              <div className="hr-media">
                <ClipFrame clip={CLIPS.linkage} />
              </div>
              <Told s={STORY.steering} />
              <div className="cs-brag">
                <Facts items={FACTS.steering} />
              </div>
            </Rise>
          </div>
        </section>

        <section className="gk-chapter" id="planning" aria-labelledby="planning-h">
          <div className="gk-wrap">
            <Head id="planning" num="02" when="The planning" title="A car cannot turn on the spot." lede={['It sounds obvious. The standard navigation software for robots does not know it, and it took me some time to see that this was behind several faults at once.']} />
            <Rise>
              <div className="hr-media">
                <ClipFrame clip={CLIPS.corner} />
              </div>
              <Told s={STORY.planning} />
              <div className="cs-brag">
                <Facts items={FACTS.planning} />
              </div>
            </Rise>
            <Rise>
              <h3 className="hr-h3">The hardest spot on the course</h3>
              <p>I put a block in the middle of the corridor to see how it copes. The car gets stuck, backs up, tries again, and gets through.</p>
              <div className="hr-media">
                <ClipFrame clip={CLIPS.stuck} />
              </div>
            </Rise>
          </div>
        </section>

        <section className="gk-chapter" id="line" aria-labelledby="line-h">
          <div className="gk-wrap">
            <Head id="line" num="03" when="The racing line" title="Then I looked for the fast way around." lede={['Racing drivers go wide into a corner, touch the inside and let the car run out again. I wanted the same for a corridor with walls on both sides.']} />
            <Rise>
              <div className="hr-media">
                <ClipFrame clip={CLIPS.raceline} />
              </div>
              <Told s={STORY.line} />
              <div className="cs-brag">
                <Facts items={FACTS.line} />
              </div>
            </Rise>
          </div>
        </section>

        <section className="gk-chapter" id="maps" aria-labelledby="maps-h">
          <div className="gk-wrap">
            <Head id="maps" num="04" when="The maps" title="The car got lost between walls that look alike." lede={['Before it can plan a route, the car has to draw a map and know where it is on it. In a bare corridor, that is harder than it sounds.']} />
            <Rise>
              <div className="hr-media">
                <ClipFrame clip={CLIPS.maps} />
              </div>
              <Told s={STORY.maps} />
              <div className="cs-brag">
                <Facts items={FACTS.maps} />
              </div>
            </Rise>
          </div>
        </section>

        <section className="gk-chapter" id="stop" aria-labelledby="stop-h">
          <div className="gk-wrap">
            <Head id="stop" num="05" when="The stop button" title="The stop button froze together with the computer." lede={['This happened on the real car, during a full test in the corridor.']} />
            <Rise>
              <div className="hr-media">
                <ClipFrame clip={CLIPS.stopbtn} />
              </div>
              <Told s={STORY.stop} />
              <div className="cs-brag">
                <Facts items={FACTS.stop} />
              </div>
            </Rise>
          </div>
        </section>

        <section className="gk-chapter" id="next" aria-labelledby="next-h">
          <div className="gk-wrap">
            <Head id="next" num="06" when="The real corridor" title="On the real car, the next problem was glass." lede={['The real corridor had a glass side, and neither of the car’s sensors could see it. No planner can avoid a wall that is not on its map.', 'So we repaired the depth picture itself. In three test drives along the glass, the car kept going with the LiDAR and with the plain depth camera. **With our method it stopped by itself.** That work became our paper at IEEE CASE 2026.']} />
            <Rise>
              <div className="hr-media">
                <ClipFrame clip={PAPER_CLIPS.live} />
              </div>
              <BigLinks
                items={[
                  { k: 'Next project', t: 'How the car learned to see glass', d: 'The paper, the clips and three drives along the window.', href: PAPER_PAGE },
                  { k: 'IEEE Xplore', t: 'Read the paper', d: 'Published at IEEE CASE 2026.', href: PAPER },
                ]}
              />
            </Rise>
          </div>
        </section>

        <section className="gk-sec" data-tone="panel" id="under-the-hood" aria-labelledby="work-h">
          <div className="gk-wrap">
            <Rise>
              <div className="gk-sec-k">The technical work</div>
              <h2 id="work-h">Under the hood.</h2>
              <ul className="hr-work" data-n={WORK.length}>
                {WORK.map((w) => (
                  <li key={w.t}>
                    <h3>{w.t}</h3>
                    <p>{w.d}</p>
                  </li>
                ))}
              </ul>
              <ToolRow tools={TOOLS} />
            </Rise>
          </div>
        </section>

        <section className="gk-sec" id="docs" aria-labelledby="docs-h">
          <div className="gk-wrap">
            <Rise>
              <div className="gk-sec-k">Team and code</div>
              <h2 id="docs-h">Who built it, and where to find it.</h2>
              <div className="gk-rules">
                {PART_OF.map((c) => (
                  <div className="gk-rule" key={c.t}>
                    <h3>{c.t}</h3>
                    <p>{c.d}</p>
                  </div>
                ))}
              </div>
              <BigLinks items={[{ k: 'GitHub', t: 'The code', d: 'Car model, navigation setup, racing line tools and the package for the real car.', href: CODE }]} />
              <DocCards items={[DOC.hardware]} />
            </Rise>
          </div>
        </section>
      </main>

      <footer className="gk-foot">
        <div className="gk-wrap gk-foot-in">
          <span>Nishant Pushparaju · NCHSB · ASAS Labs, NYU</span>
          <span>
            <Link href="/">Back to the portfolio</Link>
          </span>
        </div>
      </footer>
    </div>
  );
}
