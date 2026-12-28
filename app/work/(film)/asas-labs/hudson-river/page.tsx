import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { Fan, PAGES, Sheets } from '@/components/gokart/fan';
import { ClipFrame, ExternalLink, HeroReel, Rise, TopBar } from '@/components/gokart/film';
import {
  APP, APP_CLIP, APP_FACTS, APP_LINKS, COLOUR_CLIP, COLOUR_FACTS, DATES, DOCS, DRIVE_CLIP, GRAPH_FACTS, GRAPHS, HERO_STATS, I, LIDAR_CLIP, LIDAR_FACTS, LIMITS, LINKS, NEXT, ONE_SPLAT, PAPER_URL, READ,
  PEOPLE_CLIP, PROBLEMS, QUICK, R1R5, SIX, RAIL, RECORDING_FACTS, THREE, V, VERSIONS, WEAK_CLIP,
} from '@/components/hudson/data';
import { BASE } from '@/components/hudson/deep-data';
import { BigLinks, Compare, DeepCards, Deeper, Facts, Head, LiveMaps, ToolRow } from '@/components/hudson/parts';
import '@/components/gokart/film.css';
import '@/components/hudson/hudson.css';

export const metadata: Metadata = {
  title: 'Hudson River Park mapping',
  description:
    'How I turned one go-kart recording of the Hudson River Park esplanade into a LiDAR map, a coloured point cloud and a Gaussian splat you can walk through in a browser.',
};

export default function HudsonPage() {
  return (
    <div className="gk">
      <noscript>
        <style>{'.gk-rise{opacity:1!important;transform:none!important}'}</style>
      </noscript>
      <TopBar title="Hudson River Park" chapters={RAIL} go={[{ href: '#use', t: 'Try it' }, { href: '#how', t: 'How', more: ' it was made' }, { href: '#paper', t: 'Paper' }, { href: '#docs', t: 'Code', more: ' and data' }]} />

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
              I turned one drive along the Hudson River into a 3D map <em>you can walk through.</em>
            </h1>
            <p className="gk-hero-sub">
              The go-kart carried a LiDAR, a camera and GPS through Hudson River Park. I used that same recording three times: for a LiDAR
              map, then a coloured map, then a photo-like 3D model that opens in a web browser.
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
            <span>Want to try it first?</span>
            <a href={QUICK.SPLAT} target="_blank" rel="noreferrer">
              Walk through the splat
              <ArrowUpRight size={14} />
            </a>
            <a href={QUICK.MAP} target="_blank" rel="noreferrer">
              Open the coloured map
              <ArrowUpRight size={14} />
            </a>
            <a href="#paper">
              Read the paper
              <ArrowDown size={14} />
            </a>
          </div>
        </nav>

        <section className="gk-sec" id="maps" aria-labelledby="maps-h">
          <div className="gk-wrap">
            <Rise>
              <div className="gk-sec-k">One recording, three maps</div>
              <h2 id="maps-h">The same path, from laser points to a photo-like model.</h2>
            </Rise>
            <Rise>
              <div className="hr-media">
                <ClipFrame clip={THREE} />
              </div>
            </Rise>
            <Rise>
              <h3 className="hr-h3">Compare them yourself</h3>
              <p>Drag the line. Both pictures are always from the same viewpoint. The splat is always R5, the final version, unless the label says R1.</p>
              <div className="hr-media">
                <Compare />
              </div>
            </Rise>
          </div>
        </section>

        <section className="gk-chapter" id="recording" aria-labelledby="recording-h">
          <div className="gk-wrap">
            <Head
              id="recording"
              num="01"
              when="14 August 2026"
              title="One day of recording, used for everything."
              lede={[
                'I recorded the riverside path with the same sensors the go-kart uses to drive itself. The kart went along the path and back. The coloured map and the splat come from one of those two passes.',
                'I kept going back to this recording for four months. Every step after it is about getting more out of the same data.',
              ]}
            />
            <Rise>
              <div className="hr-media">
                <ClipFrame clip={DRIVE_CLIP} />
              </div>
              <Facts items={RECORDING_FACTS} />
              <ol className="hr-dates">
                {DATES.map((d) => (
                  <li key={d.d}>
                    <b>{d.d}</b>
                    <span>{d.t}</span>
                  </li>
                ))}
              </ol>
            </Rise>
          </div>
        </section>

        <section className="gk-chapter" id="lidar" aria-labelledby="lidar-h">
          <div className="gk-wrap">
            <Head
              id="lidar"
              num="02"
              when="August 2026"
              title="Keeping a long map level."
              lede={[
                'A LiDAR map is built by lining up each scan with the ones before it, so small errors add up. Usually you correct them by returning to a place you have already mapped. This path is one long line, so within a pass that never happens.',
                'In my first attempt the map was sinking: after 800 feet it was **22 feet too low**. The GPS had been recording all along, but four settings in the mapping software kept it out of the map. I found them and changed them, and the map stayed level for the whole route.',
              ]}
            />
            <Rise>
              <div className="hr-media">
                <ClipFrame clip={LIDAR_CLIP} />
              </div>
              <Facts items={LIDAR_FACTS} />
              <Deeper chapter="lidar" />
            </Rise>
          </div>
        </section>

        <section className="gk-chapter" id="colour" aria-labelledby="colour-h">
          <div className="gk-wrap">
            <Head
              id="colour"
              num="03"
              when="December 2026"
              title="Giving every point its colour, and taking the people out."
              lede={[
                'To colour a LiDAR point you need to know exactly where the camera sat next to the LiDAR, and nobody had measured that. I worked it out from the recording itself, by matching the edges both sensors see, such as railings, posts and steps.',
                'A busy park also leaves ghosts: everyone who walks past is smeared along the map. A detector finds the people, bikes, dogs and boats in each photo, and their points are dropped before they reach the map.',
              ]}
            />
            <Rise>
              <div className="hr-media">
                <ClipFrame clip={PEOPLE_CLIP} />
                <ClipFrame clip={COLOUR_CLIP} />
              </div>
              <Facts items={COLOUR_FACTS} />
              <Deeper chapter="colour" />
            </Rise>
          </div>
        </section>

        <section className="gk-chapter" id="splat" aria-labelledby="splat-h">
          <div className="gk-wrap">
            <Head
              id="splat"
              num="04"
              when="10 – 14 December 2026"
              title="Five versions, until the details were readable."
              lede={[
                'A Gaussian splat replaces points with millions of small, soft, see-through shapes. A computer adjusts them until they look like the real photos. I started them from the LiDAR points, so they begin in the right place.',
                'The whole path does not fit on one graphics card, so I split it into 19 sections of about 200 feet, trained each one separately and joined them.',
              ]}
            />
            <Rise>
              <div className="hr-media">
                <ClipFrame clip={ONE_SPLAT} />
              </div>
            </Rise>
            <Rise>
              <div className="hr-ver">
                {VERSIONS.map((v) => (
                  <div key={v.id}>
                    <b>{v.id}</b>
                    <strong>{v.what}</strong>
                    <p>{v.change}</p>
                    <p>{v.saw}</p>
                  </div>
                ))}
              </div>
            </Rise>
            <Rise>
              <div className="hr-media">
                <ClipFrame clip={R1R5} />
                <div className="hr-two">
                  {(['r1', 'r5'] as const).map((r) => (
                    <figure className="hr-shot" key={r}>
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={`${I}/marker-${r}.jpg`} alt={r === 'r1' ? 'The stone marker in R1, unreadable' : 'The stone marker in R5, reading 26'} width={720} height={720} loading="lazy" />
                      <figcaption className="gk-cap">{r === 'r1' ? 'The stone in R1.' : 'The same stone in R5.'}</figcaption>
                    </figure>
                  ))}
                </div>
              </div>
            </Rise>
            <Rise>
              <h3 className="hr-h3">What the experiments showed</h3>
              <p>R2, R3 and R4 were quick tests on one section. Each one changed a single idea, so I could see what it did.</p>
              <div className="hr-media hr-below">
                <ClipFrame clip={SIX} />
              </div>
            </Rise>
            <Rise>
              <h3 className="hr-h3">The graphs behind it</h3>
              <p>Long thin needles match a training photo well and look wrong from anywhere else. That is why R3 looked better on paper and still needed fixing.</p>
              <div className="hr-media">
                <ClipFrame clip={GRAPHS} />
              </div>
              <Facts items={GRAPH_FACTS} />
              <Deeper chapter="splat" />
            </Rise>
          </div>
        </section>

        <section className="gk-sec" data-tone="panel" id="problems" aria-labelledby="problems-h">
          <div className="gk-wrap">
            <Rise>
              <div className="gk-sec-k">05 · What went wrong</div>
              <h2 id="problems-h">The problems that took the most time.</h2>
            </Rise>
            <Rise>
              <div className="gk-rules hr-prob">
                {PROBLEMS.map((p) => (
                  <div className="gk-rule" key={p.t}>
                    <h3>{p.t}</h3>
                    <p>{p.saw}</p>
                    <p>{p.did}</p>
                    <p data-k="got">{p.got}</p>
                  </div>
                ))}
              </div>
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
              <div className="hr-media">
                <ClipFrame clip={WEAK_CLIP} />
                <div className="hr-two">
                  {(['photo', 'r5'] as const).map((r) => (
                    <figure className="hr-shot" key={r}>
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={`${I}/arch-${r}.jpg`} alt={r === 'photo' ? 'A steel arch beside the path, from the camera' : 'The same steel arch in R5, broken up'} width={1440} height={810} loading="lazy" />
                      <figcaption className="gk-cap">
                        {r === 'photo' ? 'A steel arch beside the path, from the camera.' : 'The same arch in R5. It is thin and full of gaps, and it breaks up.'}
                      </figcaption>
                    </figure>
                  ))}
                </div>
              </div>
            </Rise>
          </div>
        </section>

        <section className="gk-chapter" id="use" aria-labelledby="use-h">
          <div className="gk-wrap">
            <Head
              id="use"
              num="06"
              when="December 2026"
              title="Open it in a browser, or make your own."
              lede={['Both maps are online, and anyone can open them without installing anything. You can start them right here or open them full screen.']}
            />
            <Rise>
              <div className="hr-media">
                <LiveMaps />
              </div>
            </Rise>
            <Rise>
              <h3 className="hr-h3">Hudson Pipeline, the desktop app</h3>
              <p>
                I wanted the next person in the lab to be able to do this without learning every script. You drop in a recording, choose a map, a
                splat or both, and the app runs every step, shows how long is left and compares the result with R5.
              </p>
              <div className="hr-media hr-below hr-fit">
                <ClipFrame clip={APP_CLIP} />
              </div>
              <div className="hr-app">
                <figure className="hr-shot">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={`${I}/app.png`} alt="Hudson Pipeline after a finished test job, with the time of every step and live charts" width={1360} height={900} loading="lazy" />
                  <figcaption className="gk-cap">A finished test job: every step with its time, and charts of the training.</figcaption>
                </figure>
                <div>
                  <Facts items={APP_FACTS} />
                </div>
              </div>
              <BigLinks
                items={[{ k: 'Short clips', t: 'See how it was made', d: 'Seven of them, on the viewer and the app.', href: `${BASE}/viewer-and-app` }, ...APP_LINKS]}
              />
            </Rise>
          </div>
        </section>

        <section className="gk-sec" aria-labelledby="next-h">
          <div className="gk-wrap">
            <Rise>
              <div className="gk-sec-k">Next</div>
              <h2 id="next-h">What I would do next.</h2>
            </Rise>
            <Rise>
              <div className="gk-rules">
                {NEXT.map((n) => (
                  <div className="gk-rule" key={n.t}>
                    <h3>{n.t}</h3>
                    <p>{n.d}</p>
                  </div>
                ))}
              </div>
            </Rise>
          </div>
        </section>

        <section className="gk-sec" data-tone="panel" id="how" aria-labelledby="how-h">
          <div className="gk-wrap">
            <Rise>
              <div className="gk-sec-k">How it was made</div>
              <h2 id="how-h">Four pages, one for each part.</h2>
              <p className="gk-ch-lede">Short clips first, then the technical work, under the hood.</p>
            </Rise>
            <Rise>
              <DeepCards />
            </Rise>
          </div>
        </section>

        <section className="gk-sec" id="paper" aria-labelledby="paper-h">
          <div className="gk-wrap">
            <Rise>
              <div className="gk-sec-k">Paper and documentation</div>
              <h2 id="paper-h">Read more about it.</h2>
            </Rise>
            <Rise>
              <h3 className="hr-h3">How good can a map from one drive get?</h3>
              <p>We measured what limits the splat: the camera, the training or the way it is graded. A draft from December 2026.</p>
              <Fan pics={[6, 2, 1, 4].map((n) => `${PAGES}/paper-${n}.jpg`)} href={PAPER_URL} label="Read the paper" />
            </Rise>
            <Rise>
              <h3 className="hr-h3">Use the maps, or build your own</h3>
              <p>Step-by-step guides for the maps and for the app, and the lessons that cost me the most time.</p>
              <Fan pics={['g-browser-1', 'g-training-0', 'g-home-0', 'g-trajectory-1'].map((n) => `${PAGES}/${n}.jpg`)} href={DOCS} label="Read the guides" />
              <Sheets items={READ} />
            </Rise>
          </div>
        </section>

        <section className="gk-sec" id="docs" aria-labelledby="docs-h">
          <div className="gk-wrap">
            <Rise>
              <div className="gk-sec-k">Open source</div>
              <h2 id="docs-h">Code and data.</h2>
            </Rise>
            <Rise>
              <div className="gk-links">
                {LINKS.map((l) => (
                  <ExternalLink key={l.href} {...l} />
                ))}
              </div>
              <ToolRow />
            </Rise>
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
