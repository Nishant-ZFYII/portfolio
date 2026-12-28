import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { Fan, PAGES } from '@/components/gokart/fan';
import { ClipFrame, ExternalLink, HeroReel, Rise, TopBar } from '@/components/gokart/film';
import { CLIPS, CREDITS, HERO_STATS, LIMITS, LINKS, MODEL_FACTS, OPTIONS, PAPER, PURPOSE, RAIL, RESULT_FACTS, TALK, TOOL, V } from '@/components/case/data';
import { DEEP } from '@/components/case/deep-data';
import { Demos } from '@/components/case/demos';
import { Talk } from '@/components/case/talk';
import { Calls, Diagram, Results } from '@/components/case/tech';
import { DocCards, Losses, Versions } from '@/components/case/train';
import { DOC } from '@/components/case/train-data';
import { DeepCards, Deeper, Facts, Head, ToolRow } from '@/components/hudson/parts';
import '@/components/gokart/film.css';
import '@/components/hudson/hudson.css';
import '@/components/case/case.css';

export const metadata: Metadata = {
  title: 'Seeing glass: depth fusion for a robot car (IEEE CASE 2026)',
  description: 'How I used the working pixels of a failing depth camera to repair the rest of its picture, on the small computer of a robot car. Published at IEEE CASE 2026.',
};

const TOOLS = [TOOL.ros, TOOL.torch, TOOL.da3, TOOL.vit, TOOL.trt, TOOL.jetson, TOOL.nav2, TOOL.slam, TOOL.gazebo, TOOL.yolo, TOOL.sam, TOOL.hf, TOOL.python];

export default function CasePaperPage() {
  return (
    <div className="gk">
      <noscript>
        <style>{'.gk-rise{opacity:1!important;transform:none!important}'}</style>
      </noscript>
      <TopBar title="Seeing glass" chapters={RAIL} go={[{ href: '#talk', t: 'Talk' }, { href: '#how', t: 'How', more: ' it was done' }, { href: '#paper', t: 'Paper' }, { href: '#docs', t: 'Docs', more: ' & code' }]} />

      <main>
        <section className="gk-hero" aria-labelledby="gk-title">
          <HeroReel stem={`${V}/h-main`} />
          <div className="gk-wrap gk-hero-inner">
            <div className="gk-kicker">
              <i />
              <span>ASAS Labs · NYU</span>
              <span>Published at IEEE CASE 2026</span>
              <span>Supported by Nokia Bell Labs</span>
            </div>
            <h1 id="gk-title">
              Our robot car could not see glass walls. <em>I found a way to put them back.</em>
            </h1>
            <p className="gk-hero-sub">
              Its laser goes straight through glass, and its depth camera goes blind on glass and shiny floors. I used the depth pixels that still worked to fill in the
              rest of the picture, live, on the car’s own small computer. In our corridor test, it was the only one of three setups that made the car stop.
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
            <span>Short on time?</span>
            <a href="#talk">
              Watch the talk
              <ArrowDown size={14} />
            </a>
            <a href="#calls">
              My six decisions
              <ArrowDown size={14} />
            </a>
            <a href={PAPER} target="_blank" rel="noreferrer">
              Read the paper
              <ArrowUpRight size={14} />
            </a>
          </div>
        </nav>

 
        <section className="gk-sec" id="purpose" aria-labelledby="purpose-h">
          <div className="gk-wrap">
            <Rise>
              <div className="gk-sec-k">The purpose</div>
              <h2 id="purpose-h">What this project is for.</h2>
              <ul className="cs-story">
                {PURPOSE.map((x) => (
                  <li key={x.t}>
                    <small>{x.t}</small>
                    <p>{x.d}</p>
                  </li>
                ))}
              </ul>
            </Rise>
          </div>
        </section>

        <section className="gk-chapter" id="glass" aria-labelledby="glass-h">
          <div className="gk-wrap">
            <Head
              id="glass"
              num="01"
              when="The problem"
              title="The car could not see the glass side of the corridor."
              lede={[
                'The car is a Traxxas Maxx, a 1/10-scale RC truck that we fitted with sensors and a computer. It was meant to find its own way through a university corridor with a long glass side. It already drove well in the simulator. In the real corridor it could not even draw a proper map.',
                'The depth camera went black wherever there was glass. The laser went straight through, so the map showed trees outside and the inside of offices. The glass itself was never on the map, and the planner took it for **free floor**.',
              ]}
            />
            <Rise>
              <div className="hr-media">
                <ClipFrame clip={CLIPS.blind} />
                <ClipFrame clip={CLIPS.outside} />
              </div>
              <Deeper chapter="glass" pages={DEEP} />
            </Rise>
          </div>
        </section>

        <section className="gk-chapter" id="options" aria-labelledby="options-h">
          <div className="gk-wrap">
            <Head
              id="options"
              num="02"
              when="The options"
              title="I looked at three quicker fixes first."
              lede={['Without a map I could not test anything else, so I wanted the fastest way out. None of these three would have lasted.']}
            />
            <Rise>
              <ul className="hr-work">
                {OPTIONS.map((o) => (
                  <li key={o.t}>
                    <h3>{o.t}</h3>
                    <p>{o.d}</p>
                  </li>
                ))}
              </ul>
            </Rise>
            <Rise>
              <h3 className="hr-h3">What I did instead</h3>
              <p>
                I set four rules. Nobody draws a map by hand. It runs on the car’s own small computer and leaves room for driving. The distances
                are good enough to steer by. And the car does not get damaged while we find out.
              </p>
            </Rise>
          </div>
        </section>

        <section className="gk-chapter" id="idea" aria-labelledby="idea-h">
          <div className="gk-wrap">
            <Head
              id="idea"
              num="03"
              when="The idea"
              title="Use the pixels that work to fix the ones that do not."
              lede={[
                'A model can guess depth from a normal photo. It gets the shape of a room right, but it has no idea how large the room is.',
                'The depth camera is the opposite. Large parts of its picture are missing, but **every pixel that is left is a real measurement**. So I use those pixels to give the guess its true size, and the guess to fill the holes.',
              ]}
            />
            <Rise>
              <div className="hr-media">
                <ClipFrame clip={CLIPS.steps} />
                <ClipFrame clip={CLIPS.overlay} />
              </div>
            </Rise>
            <Rise>
              <h3 className="hr-h3">The whole system</h3>
              <p>The two green blocks are what the paper adds. Click any block to see what it does.</p>
              <Diagram />
              <DocCards items={[DOC.architecture]} />
              <Deeper chapter="idea" pages={DEEP} />
            </Rise>
          </div>
        </section>

        <section className="gk-chapter" id="model" aria-labelledby="model-h">
          <div className="gk-wrap">
            <Head
              id="model"
              num="04"
              when="Making it fit"
              title="Then it had to fit on the car."
              lede={[
                'The models that do this well are large. On the car’s computer they took almost all the memory, and in my first tests the board switched itself off.',
                'So we trained one small model to copy the large ones. I built the first training pipeline, picked the network and tested the versions in our own corridor. The later ones were trained as a team.',
              ]}
            />
            <Rise>
              <div className="hr-media">
                <ClipFrame clip={CLIPS.memory} />
              </div>
              <div className="cs-brag">
                <Facts items={MODEL_FACTS} />
              </div>
            </Rise>
            <Rise>
              <h3 className="hr-h3">What it was graded on</h3>
              <p>Large models wrote down the answers on NYU’s cluster, and the small one learned to repeat them. These four things decided whether an answer was good.</p>
              <Losses />
            </Rise>
            <Rise>
              <h3 className="hr-h3">Nine versions</h3>
              <p>Each one answered a question that the one before had left open. Click a version to see what we changed and what came of it.</p>
              <Versions />
              <p className="gk-cap">The bars show the model on its own. The distances on the car are better, because one number per picture corrects the scale.</p>
              <DocCards items={[DOC.training]} />
              <Deeper chapter="model" pages={DEEP} />
            </Rise>
          </div>
        </section>

        <section className="gk-chapter" id="result" aria-labelledby="result-h">
          <div className="gk-wrap">
            <Head
              id="result"
              num="05"
              when="What changed"
              title="The holes are filled, and the glass is on the map."
              lede={['The car can only steer around what is on its map. With our method, much more of the corridor ends up there, including the glass side that the laser looks straight through.']}
            />
            <Rise>
              <div className="hr-media">
                <ClipFrame clip={CLIPS.live} />
              </div>
              <div className="cs-brag">
                <Facts items={RESULT_FACTS} />
              </div>
            </Rise>
            <Rise>
              <h3 className="hr-h3">The floor must not become an obstacle</h3>
              <p>
                Every pixel becomes a point in the room, but the car’s map is flat. If floor and ceiling landed on it too, the whole corridor would
                be one big obstacle. So I keep only the points between 2 inches and 6.5 feet above the floor. Depth may add an obstacle, and only the
                LiDAR may clear one again.
              </p>
              <div className="hr-media">
                <ClipFrame clip={CLIPS.band} />
              </div>
            </Rise>
            <Rise>
              <h3 className="hr-h3" id="versions">
                Watch every version on the same drive
              </h3>
              <p>
                Four versions of our small model on one 46-second recording from our corridor. When you change the version, the video stays at the same
                moment. Click a small picture to see it large.
              </p>
              <Demos />
            </Rise>
          </div>
        </section>

        <section className="gk-chapter" id="car" aria-labelledby="car-h">
          <div className="gk-wrap">
            <Head
              id="car"
              num="06"
              when="On the real car"
              title="On the real car, only our method made it stop."
              lede={[
                'The simulator cannot show what real glass does to the sensors, so we took the car back to the corridor. The rule was simple: move on only while more than 3.9 feet ahead is free. We drove it three times and changed only who was allowed to answer that question.',
                'With the LiDAR or the plain depth camera, the car kept creeping along past the glass. **With our method it stopped by itself.**',
              ]}
            />
            <Rise>
              <div className="hr-media">
                <ClipFrame clip={CLIPS.gates} />
              </div>
              <Deeper chapter="car" pages={DEEP} />
            </Rise>
            <Rise>
              <h3 className="hr-h3">Where it still falls short</h3>
              <div className="gk-rules">
                {LIMITS.map((l) => (
                  <div className="gk-rule" key={l.t}>
                    <h3>{l.t}</h3>
                    <p>{l.d}</p>
                  </div>
                ))}
              </div>
            </Rise>
          </div>
        </section>

        <section className="gk-chapter" id="calls" aria-labelledby="calls-h">
          <div className="gk-wrap">
            <Head id="calls" num="07" when="My calls" title="Six decisions that shaped the result." lede={['Most of the work was finding out what was really wrong, and deciding what to leave out.']} />
            <Rise>
              <Calls />
            </Rise>
          </div>
        </section>

        <section className="gk-sec" data-tone="panel" id="talk" aria-labelledby="talk-h">
          <div className="gk-wrap">
            <Rise>
              <div className="gk-sec-k">The talk</div>
              <h2 id="talk-h">The whole story in 16 minutes.</h2>
              <p className="gk-ch-lede">My presentation for IEEE CASE 2026, with the drives and the results.</p>
              <Talk id={TALK} poster="/images/case/talk.jpg" title="Self-Calibrating Depth Fusion Under Time-of-Flight Failure, IEEE CASE 2026 talk" />
            </Rise>
          </div>
        </section>

        <section className="gk-sec" id="numbers" aria-labelledby="numbers-h">
          <div className="gk-wrap">
            <Rise>
              <div className="gk-sec-k">For engineers and researchers</div>
              <h2 id="numbers-h">The results in detail.</h2>
              <p className="gk-ch-lede">Four comparisons from the paper, and how each one was measured.</p>
              <Results />
            </Rise>
          </div>
        </section>

        <section className="gk-sec" id="how" aria-labelledby="how-h">
          <div className="gk-wrap">
            <Rise>
              <div className="gk-sec-k">Part by part</div>
              <h2 id="how-h">How we got there.</h2>
              <p className="gk-ch-lede">A few short clips for each part, with the technical work below them.</p>
            </Rise>
            <Rise>
              <div className="cs-four">
                <DeepCards pages={DEEP} />
              </div>
            </Rise>
          </div>
        </section>

        <section className="gk-sec" data-tone="panel" id="paper" aria-labelledby="paper-h">
          <div className="gk-wrap">
            <Rise>
              <div className="gk-sec-k">The paper</div>
              <h2 id="paper-h">Published by the IEEE.</h2>
            </Rise>
            <Rise>
              <h3 className="hr-h3">Self-Calibrating Depth Fusion Under Time-of-Flight Failure for Indoor Mobile Robots</h3>
              <p>
                Six pages, IEEE CASE 2026. None of the methods we compared it with used the pixels that a failing camera still gets right to repair the
                rest of its picture while the robot drives.
              </p>
              <Fan pics={[5, 2, 1, 3].map((n) => `${PAGES}/case-${n}.jpg`)} href={PAPER} label="Read the paper" />
            </Rise>
            <Rise>
              <h3 className="hr-h3">Who did what</h3>
              <div className="gk-rules">
                {CREDITS.map((c) => (
                  <div className="gk-rule" key={c.t}>
                    <h3>{c.t}</h3>
                    <p>{c.d}</p>
                  </div>
                ))}
              </div>
            </Rise>
          </div>
        </section>

        <section className="gk-sec" id="docs" aria-labelledby="docs-h">
          <div className="gk-wrap">
            <Rise>
              <div className="gk-sec-k">Open source</div>
              <h2 id="docs-h">Documentation, code and models.</h2>
            </Rise>
            <Rise>
              <DocCards items={[DOC.full, DOC.short, DOC.hardware]} />
              <div className="gk-links">
                {LINKS.map((l) => (
                  <ExternalLink key={l.href} {...l} />
                ))}
              </div>
              <ToolRow tools={TOOLS} />
            </Rise>
          </div>
        </section>
      </main>

      <footer className="gk-foot">
        <div className="gk-wrap gk-foot-in">
          <span>Nishant Pushparaju · Seeing glass · ASAS Labs, NYU · IEEE CASE 2026</span>
          <span>
            <Link href="/">Back to the portfolio</Link>
          </span>
        </div>
      </footer>
    </div>
  );
}
