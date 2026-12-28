import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { Fan, Sheets } from '@/components/gokart/fan';
import { ClipFrame, HeroReel, Rise, TopBar } from '@/components/gokart/film';
import { BigLinks, Facts, Head, ToolRow } from '@/components/hudson/parts';
import { Picker } from '@/components/hudson/picker';
import { CHECKS, DOCS, DOG_CLIP, HERO_STATS, I, LEVEL_CLIP, LIST_CLIP, MAP_FACTS, MORE, OPEN_CLIP, PAPER, PEOPLE_CLIP, RAIL, STEPS, TUNE, TWICE_FACTS, V, WORK } from '@/components/park/data';
import { Band, Credits, Explainer, Flow, Guide, Inventory, Jump, RailingChart, RailPhoto, Registered, RobotDog, SamePlace, TiltChart } from '@/components/park/parts';
import { PARK_TOOLS } from '@/components/park/tools';
import '@/components/gokart/film.css';
import '@/components/hudson/hudson.css';
import '@/components/park/park.css';

export const metadata: Metadata = {
  title: 'Hudson River Park survey',
  description:
    'How I used two go-kart drives to list the benches, lamps and bins of a riverside park, run ten checks on its path, and write documentation that lets civil engineers run it themselves.',
};

export default function ParkSurveyPage() {
  return (
    <div className="gk">
      <noscript>
        <style>{'.gk-rise{opacity:1!important;transform:none!important}.gk .hr-pick-say ol{display:block!important}.gk .hr-pick-say li{visibility:visible!important;opacity:1!important;margin-bottom:2rem}.gk .hr-pick-pic{min-height:0!important;align-self:start!important}.gk .hr-pick-go,.gk .pk-video>button{display:none!important}'}</style>
      </noscript>
      <TopBar title="Park survey" chapters={RAIL} go={[{ href: '#checks', t: 'Checks' }, { href: '#docs', t: 'Docs', more: ' & paper' }, { href: '#under-the-hood', t: 'How', more: ' it works' }]} />

      <main>
        <section className="gk-hero" aria-labelledby="gk-title">
          <HeroReel stem={`${V}/hero`} />
          <div className="gk-wrap gk-hero-inner">
            <div className="gk-kicker">
              <i />
              <span>ASAS Labs · NYU</span>
              <span>August – December 2026</span>
            </div>
            <h1 id="gk-title">
              A checkup for a riverside park, <em>done from a go-kart.</em>
            </h1>
            <p className="gk-hero-sub">
              A go-kart with a camera and a laser scanner drove along Hudson River Park twice. From those recordings I made a 3D map, a list of 178
              benches, lamps and other objects, and ten checks that show an inspector where to look first. The documentation that goes with it
              is written for civil engineers, so they can run it without knowing robotics.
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

        <section className="gk-sec pk-jump-sec" aria-label="Shortcuts">
          <div className="gk-wrap">
            <Jump />
          </div>
        </section>

        <section className="gk-chapter" id="map" aria-labelledby="map-h">
          <div className="gk-wrap">
            <Head
              id="map"
              num="01"
              when="14 August 2026"
              title="No public list of the benches or the bins."
              lede={[
                'Hudson River Park is more than 20 years old. New York publishes lists of its benches and litter bins, but both are empty for this stretch of the river. The only public 3D scans of the park were made from planes.',
                'I already had a recording of it, from two go-kart drives, steered by remote control, on one August day. I wanted to know how much of a park inspection you can get out of that.',
              ]}
            />
            <Rise>
              <div className="hr-media">
                <ClipFrame clip={OPEN_CLIP} />
              </div>
            </Rise>
            <Rise>
              <h3 className="hr-h3">First, the map had to be level</h3>
              <p>
                The map is built by lining up each laser scan with the one before. Every small error tips it a little further, and on a path this
                long the end of the park sank 270 feet into the ground. I pulled it back with two things the go-kart also records: which way is
                down, and the height from GPS.
              </p>
              <div className="hr-media">
                <ClipFrame clip={LEVEL_CLIP} />
              </div>
              <div className="hr-media">
                <TiltChart />
              </div>
            </Rise>
            <Rise>
              <h3 className="hr-h3">Then the people had to go</h3>
              <p>
                The park was busy that morning, and everyone who walked past ended up in the map. What stays in one place is kept, and what
                moves is taken out, so people are not measured as part of the park.
              </p>
              <div className="hr-media">
                <ClipFrame clip={PEOPLE_CLIP} />
              </div>
              <Facts items={MAP_FACTS} />
            </Rise>
          </div>
        </section>

        <Band stem={`${V}/band`}>
          From Houston Street to Chambers Street, in one drive.
        </Band>

        <section className="gk-chapter" id="list" aria-labelledby="list-h">
          <div className="gk-wrap">
            <Head
              id="list"
              num="02"
              when="December 2026"
              title="A list of what stands along the path, made from the recording."
              lede={[
                'I give **YOLO‑E**, a model that finds objects in photos, a list of words such as “park bench” or “trash can”, and it looks for them in the camera pictures. The laser scanner on the go-kart, called LiDAR, then says where each one stands.',
                'One wrong guess should not end up on the list, so an object has to be seen **three times** before it counts.',
              ]}
            />
            <Rise>
              <div className="hr-media">
                <ClipFrame clip={LIST_CLIP} />
              </div>
            </Rise>
            <Rise>
              <h3 className="hr-h3">What it found on the first drive</h3>
              <p>Choose a type to see where they stand along the path.</p>
              <Inventory />
              <p className="pk-note">Found automatically. A 650-foot test piece was checked by eye, the full list not yet. Distances across the path are stretched.</p>
            </Rise>
          </div>
        </section>

        <Band stem={`${V}/boxes`}>Benches in yellow, lamps in white, litter bins in blue.</Band>

        <section className="gk-chapter" id="dog" aria-labelledby="dog-h">
          <div className="gk-wrap">
            <Head
              id="dog"
              num="03"
              when="December 2026"
              title="A robot dog that counted as 40 objects."
              lede={[
                'On the second drive a robot dog walked ahead of the go-kart. “Robot dog” was on the list of words, but **YOLO‑E** kept calling it a fire hydrant or a bike rack, and it was very sure about it.',
                'Because the dog kept walking, every few steps it became a new object. The list grew by 40 things that do not exist.',
              ]}
            />
            <Rise>
              <div className="hr-media">
                <ClipFrame clip={DOG_CLIP} />
              </div>
            </Rise>
            <Rise>
              <RobotDog />
            </Rise>
          </div>
        </section>

        <section className="gk-chapter" id="checks" aria-labelledby="checks-h">
          <div className="gk-wrap">
            <Head
              id="checks"
              num="04"
              when="December 2026"
              title="Ten questions an inspector would ask."
              lede={[
                'With the map and the list in place, each question becomes a measurement. Every check colours only the part of the park it is about and leaves the rest grey.',
                'Pick the ones you like. Each clip shows a short piece of the park. The numbers are from the full first drive.',
              ]}
            />
            <Picker items={CHECKS} dir={V} label="The ten checks" />
          </div>
        </section>

        <section className="gk-chapter" id="trust" aria-labelledby="trust-h">
          <div className="gk-wrap">
            <Head
              id="trust"
              num="05"
              when="December 2026"
              title="Knowing when not to give an answer."
              lede={[
                'The railing is the best example. The number to compare with is 42 inches, and this railing measures about 41.5. But a single measurement can be off by an inch either way.',
                'A plain pass or fail would have failed **79%** of this railing. So I added a third answer, **too close to call**, for everything the laser cannot settle. That leaves 11.3% that is clearly below 42 inches, and that is where an inspector should look first.',
              ]}
            />
            <Rise>
              <div className="pk-pair">
                <RailPhoto />
                <RailingChart />
              </div>
            </Rise>
            <Rise>
              <h3 className="hr-h3">The same park, driven twice</h3>
              <p>
                The second drive went the other way later the same day, so I could compare the two lists. At first only 12% of the
                objects matched. Railings and rows of lamps look the same all along the path, so the two maps had locked together in the
                wrong place. I lined up the overall layout first and the details after that, and the match rose to 51%, usually within
                2.6 feet. One drive alone is still not enough for a complete list.
              </p>
              <SamePlace
                items={[
                  {
                    src: `${I}/same-1.jpg`,
                    alt: 'The path with the blue tennis courts on the left, the river railing on the right and One World Trade Center ahead',
                    cap: 'First drive, 8:00 in the morning, heading south.',
                    marks: [{ t: 'Tennis courts', x: 20, y: 65 }, { t: 'Railing', x: 87, y: 57 }],
                  },
                  {
                    src: `${I}/same-2.jpg`,
                    alt: 'The same stretch from the other side, with the railing on the left and the blue tennis courts on the right',
                    cap: 'Second drive, 12:09 in the afternoon, heading north. The same spot from the other side.',
                    marks: [{ t: 'Railing', x: 13, y: 47 }, { t: 'Tennis courts', x: 80, y: 51 }],
                  },
                ]}
              />
              <Facts items={TWICE_FACTS} />
              <p className="pk-note">
                What is still missing is a land survey to compare with. Until then, the results tell an inspector where to look first. They do not
                replace the inspection.
              </p>
            </Rise>
          </div>
        </section>

        <section className="gk-chapter" id="guide" aria-labelledby="guide-h">
          <div className="gk-wrap">
            <Head
              id="guide"
              num="06"
              when="December 2026"
              title="Written so a civil engineer can run it."
              lede={[
                'A civil engineer knows what a safe path looks like, but not how a LiDAR is tuned. So I wrote a 22-page guide that says what has to be done and how to do it, one step at a time, with no robotics needed.',
              ]}
            />
            <Rise>
              <Guide />
            </Rise>
            <Rise>
              <Registered />
            </Rise>
            <Rise>
              <h3 className="hr-h3">What to do, and how</h3>
              <ol className="pk-todo">
                {STEPS.map((x) => (
                  <li key={x.t}>
                    <h4>{x.t}</h4>
                    <p>{x.d}</p>
                  </li>
                ))}
              </ol>
            </Rise>
            <Rise>
              <h3 className="hr-h3">How tuning works</h3>
              <p>
                Tuning here means changing one number and watching what it does to the result. The guide has the reader try it on limits they
                already know from their own work.
              </p>
              <ul className="pk-tune">
                {TUNE.map((x) => (
                  <li key={x.t}>
                    <h4>{x.t}</h4>
                    <div>
                      <b>{x.now}</b>
                      <ArrowRight size={22} aria-label="to" />
                      <b>{x.to}</b>
                    </div>
                    <p>{x.d}</p>
                  </li>
                ))}
              </ul>
            </Rise>
            <Rise>
              <div id="explainer">
                <h3 className="hr-h3">The whole project in under five minutes</h3>
                <p>The explainer film, with captions and no sound.</p>
                <Explainer />
              </div>
            </Rise>
            <Rise>
              <div id="docs">
                <h3 className="hr-h3">The paper and the documentation</h3>
                <p>
                  The method, all the numbers and what has not been measured yet are written up in a 12-page draft for IEEE Transactions on Field
                  Robotics. The draft carries no names, because the journal reviews papers without them.
                </p>
                <Fan pics={[7, 5, 1, 6].map((n) => `${I}/paper-${n}.jpg`)} href={PAPER} label="Read the paper" />
                <Sheets items={DOCS} />
              </div>
            </Rise>
          </div>
        </section>

        <section className="gk-sec" data-tone="panel" id="under-the-hood" aria-labelledby="hood-h">
          <div className="gk-wrap">
            <Rise>
              <div className="gk-sec-k">The technical work</div>
              <h2 id="hood-h">Under the hood.</h2>
            </Rise>
            <Rise>
              <Flow />
            </Rise>
            <Rise>
              <ul className="hr-work" data-n={WORK.length}>
                {WORK.map((w) => (
                  <li key={w.t}>
                    <h3>{w.t}</h3>
                    <p>{w.d}</p>
                  </li>
                ))}
              </ul>
              <ToolRow tools={PARK_TOOLS} />
            </Rise>
            <Rise>
              <h3 className="hr-h3">Thanks to DimOS and Autoware</h3>
              <Credits />
            </Rise>
          </div>
        </section>

        <section className="gk-sec" id="more" aria-labelledby="more-h">
          <div className="gk-wrap">
            <Rise>
              <div className="gk-sec-k">Around this project</div>
              <h2 id="more-h">Where to go next.</h2>
            </Rise>
            <Rise>
              <BigLinks items={MORE} />
            </Rise>
          </div>
        </section>
      </main>

      <footer className="gk-foot">
        <div className="gk-wrap gk-foot-in">
          <span>Nishant Pushparaju · Hudson River Park survey · ASAS Labs, NYU · August – December 2026</span>
          <span>
            <Link href="/">Back to the portfolio</Link>
          </span>
        </div>
      </footer>
    </div>
  );
}
