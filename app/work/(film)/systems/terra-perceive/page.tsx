import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { ClipFrame, HeroReel, Rise, TopBar } from '@/components/gokart/film';
import type { Clip, Fact } from '@/components/gokart/data';
import { BigLinks, Facts, Head, ToolRow } from '@/components/hudson/parts';
import { Diagram } from '@/components/case/tech';
import { DocCards } from '@/components/case/train';
import type { Story } from '@/components/nchsb/data';
import { CARDS, CLIPS, CODE, DOCKER, DOCS, FACTS, HERO_STATS, METHODS, PART_OF, PLAN, RAIL, STORY, TOOLS, V } from '@/components/terra/data';
import { MixUps, Situations } from '@/components/terra/parts';
import '@/components/gokart/film.css';
import '@/components/hudson/hudson.css';
import '@/components/case/case.css';
import '@/components/terra/terra.css';

export const metadata: Metadata = {
  title: 'terra-perceive: how a robot reads a muddy trail',
  description: 'A personal project: finding the ground, the path, the objects and the moment to brake in a public off-road recording, with the classical parts written in C++.',
};

function Told({ s }: { s: Story }) {
  return (
    <ul className="cs-story">
      <li>
        <small>The problem</small>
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

function Clips({ items }: { items: Clip[] }) {
  return (
    <div className="hr-media">
      {items.map((c) => (
        <ClipFrame clip={c} key={c.stem} />
      ))}
    </div>
  );
}

function Brag({ items }: { items: Fact[] }) {
  return (
    <div className="cs-brag">
      <Facts items={items} />
    </div>
  );
}

export default function TerraPage() {
  return (
    <div className="gk">
      <noscript>
        <style>{'.gk-rise{opacity:1!important;transform:none!important}'}</style>
      </noscript>
      <TopBar title="terra-perceive" chapters={RAIL} go={[{ href: '#under-the-hood', t: 'Technical', more: ' work' }, { href: '#docs', t: 'Code' }]} />

      <main>
        <section className="gk-hero" aria-labelledby="gk-title">
          <HeroReel stem={`${V}/h-main`} />
          <div className="gk-wrap gk-hero-inner">
            <div className="gk-kicker">
              <i />
              <span>Personal project</span>
              <span>C++</span>
              <span>Film: public recording and my results</span>
            </div>
            <h1 id="gk-title">
              There are no lanes on a muddy trail. <em>I built the software that shows a robot what is around it.</em>
            </h1>
            <p className="gk-hero-sub">
              terra-perceive takes a recorded off-road drive and finds the ground, the path, the objects around it and the right moment to brake. It covers the whole way from the first laser point to the brake, in C++.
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
            <a href="#brake">
              Try the brake
              <ArrowDown size={14} />
            </a>
            <a href="#under-the-hood">
              See how it fits together
              <ArrowDown size={14} />
            </a>
            <a href={CODE} target="_blank" rel="noreferrer">
              See the code
              <ArrowUpRight size={14} />
            </a>
          </div>
        </nav>

        <section className="gk-sec" id="goal" aria-labelledby="goal-h">
          <div className="gk-wrap">
            <Rise>
              <div className="gk-sec-k">The goal</div>
              <h2 id="goal-h">From a laser scan to a decision.</h2>
              <p className="gk-ch-lede">
                A recorded drive full of mud, tall grass and trees goes in, and a decision has to come out: go on, slow down or stop. I built the steps in between one after another, with classical methods, and measured each one before the next. Whenever one of them failed, I found out where, and wrote it down.
              </p>
            </Rise>
            <Rise>
              <Clips items={[CLIPS.see, CLIPS.chase]} />
            </Rise>
          </div>
        </section>

        <section className="gk-chapter" id="ground" aria-labelledby="ground-h">
          <div className="gk-wrap">
            <Head id="ground" num="01" when="The ground" title="One flat plane does not fit a hill." lede={['Before anything else, the robot has to know which laser points are ground and which ones it could run into.']} />
            <Rise>
              <Clips items={[CLIPS.ground, CLIPS.slope]} />
              <Told s={STORY.ground} />
              <Brag items={FACTS.ground} />
            </Rise>
          </div>
        </section>

        <section className="gk-chapter" id="camera" aria-labelledby="camera-h">
          <div className="gk-wrap">
            <Head id="camera" num="02" when="The camera" title="To a laser, a puddle is flat ground." lede={['The flattest place on a trail is sometimes the one where a robot gets stuck.']} />
            <Rise>
              <Clips items={[CLIPS.name]} />
              <Told s={STORY.camera} />
              <Brag items={FACTS.camera} />
            </Rise>
            <Rise>
              <h3 className="hr-h3">The same mistake, twice</h3>
              <p>
                On this robot, the “forward” of the laser points to the back. My first grid lay behind the robot because of that, and held none of the points in the picture. I turned it around for the camera. Weeks later, the brake made the same assumption and ignored every person in front of the robot. Now it only asks how far away somebody is and how fast the gap closes, so it no longer matters which way a sensor is mounted.
              </p>
              <Clips items={[CLIPS.flip]} />
            </Rise>
          </div>
        </section>

        <section className="gk-chapter" id="path" aria-labelledby="path-h">
          <div className="gk-wrap">
            <Head id="path" num="03" when="The path" title="I added GPS, and the path got worse." lede={['A map is only as good as the path it is built on. This is also the part with the most math.']} />
            <Rise>
              <Clips items={[CLIPS.way]} />
              <Told s={STORY.path} />
              <Brag items={FACTS.path} />
            </Rise>
          </div>
        </section>

        <section className="gk-chapter" id="map" aria-labelledby="map-h">
          <div className="gk-wrap">
            <Head id="map" num="04" when="The map" title="The map warned me about its own trail." lede={['Every scan leaves a little of what it saw. After 2,847 scans, there is a map of the whole drive.']} />
            <Rise>
              <Clips items={[CLIPS.map]} />
              <Told s={STORY.map} />
              <Brag items={FACTS.map} />
            </Rise>
            <Rise>
              <h3 className="hr-h3">How far can it trust the laser?</h3>
              <p>
                My first formula was a rule of thumb: the farther away, the less trust, and none at all from 98 feet on. The second one starts from the noise of the laser itself. I worked it out on paper before I ran it, and the paper corrected me. I had expected less trust far away, but it had to go up. Between 16 and 98 feet, the average rose from 0.19 to 0.42, on a scale from 0 to 1.
              </p>
              <Clips items={[CLIPS.trust]} />
            </Rise>
          </div>
        </section>

        <section className="gk-chapter" id="objects" aria-labelledby="objects-h">
          <div className="gk-wrap">
            <Head id="objects" num="05" when="The objects" title="My best score was a mistake." lede={['Everything that stands above the ground gets a number and should keep it, even when it is hidden for a moment.']} />
            <Rise>
              <Clips items={[CLIPS.track, CLIPS.mixup]} />
              <Told s={STORY.objects} />
              <Brag items={FACTS.objects} />
            </Rise>
            <Rise>
              <MixUps />
            </Rise>
          </div>
        </section>

        <section className="gk-chapter" id="brake" aria-labelledby="brake-h">
          <div className="gk-wrap">
            <Head id="brake" num="06" when="The brake" title="It should not brake like a light switch." lede={['Pick a situation. Both robots start at the same speed and see the same people. Only the rule for the brake is different.']} />
            <Rise>
              <Situations />
            </Rise>
            <Rise>
              <Told s={STORY.brake} />
              <Brag items={FACTS.brake} />
            </Rise>
          </div>
        </section>

        <section className="gk-chapter" id="together" aria-labelledby="together-h">
          <div className="gk-wrap">
            <Head id="together" num="07" when="All together" title="One person, from the picture to the brake." lede={['I also connected the parts and followed a single person through them. This was before the new brake rule.']} />
            <Rise>
              <Clips items={[CLIPS.person]} />
              <Told s={STORY.together} />
              <Brag items={FACTS.together} />
            </Rise>
          </div>
        </section>

        <section className="gk-sec" data-tone="panel" id="under-the-hood" aria-labelledby="work-h">
          <div className="gk-wrap">
            <Rise>
              <div className="gk-sec-k">The technical work</div>
              <h2 id="work-h">How it fits together.</h2>
              <p className="gk-ch-lede">Green is my own code, gray is ready-made. Click on a block to see what it does.</p>
              <div className="tp-dia">
                <Diagram plan={PLAN} />
              </div>
              <h3 className="hr-h3">The methods, by name</h3>
              <div className="gk-rules">
                {METHODS.map((c) => (
                  <div className="gk-rule" key={c.t}>
                    <h3>{c.t}</h3>
                    <p>{c.d}</p>
                  </div>
                ))}
              </div>
              <div className="gk-rules">
                {PART_OF.map((c) => (
                  <div className="gk-rule" key={c.t}>
                    <h3>{c.t}</h3>
                    <p>{c.d}</p>
                  </div>
                ))}
              </div>
              <ToolRow tools={TOOLS} />
            </Rise>
          </div>
        </section>

        <section className="gk-sec" id="docs" aria-labelledby="docs-h">
          <div className="gk-wrap">
            <Rise>
              <div className="gk-sec-k">Code and notes</div>
              <h2 id="docs-h">Read it, or run it.</h2>
              <p className="gk-ch-lede">I wrote down every step while I was building it, including what did not work.</p>
              <BigLinks
                items={[
                  { k: 'GitHub', t: 'The code', d: 'C++ and Python, with the tests and the saved results.', href: CODE },
                  { k: 'Documentation', t: 'My notes', d: 'One article for each part, with the math and the figures.', href: DOCS },
                  { k: 'Docker Hub', t: 'Try it', d: 'One command runs the ground and camera steps on a sample scan, and my first brake rule with a simulated person.', href: DOCKER },
                ]}
              />
              <DocCards items={CARDS} />
            </Rise>
          </div>
        </section>
      </main>

      <footer className="gk-foot">
        <div className="gk-wrap gk-foot-in">
          <span>Nishant Pushparaju · terra-perceive</span>
          <span>
            <Link href="/">Back to the portfolio</Link>
          </span>
        </div>
      </footer>
    </div>
  );
}
