import type { Metadata } from 'next';
import { Minis, Plain } from '@/components/home/page';
import { GLASS, GO2, HPC, KART, NAV, NCHSB, PARK, QUANT, RIVER, SWARM, TERRA } from '@/components/home/data';

export const metadata: Metadata = {
  title: 'Timeline · Nishant Pushparaju',
  description: 'Work, research and education of Nishant Pushparaju, robotics engineer, from 2017 to today.',
};

const STEPS: { when: string; t: string; at: string; points?: string[]; work?: { href: string; t: string }[] }[] = [
  { when: 'Now', t: 'LiDAR Characterization & Perception Engineer', at: 'Aeva · Mountain View, California' },
  {
    when: 'Jul to Dec 2026',
    t: 'Robotics lead, autonomous systems and 3D mapping',
    at: 'ASAS Labs, NYU · New York',
    points: [
      'Brought a full-size go-kart from its first motor command to autonomous driving from A to B, in five months.',
      'Mapped 0.7 miles of the Hudson River esplanade in 3D, and published the maps, the models and a web viewer.',
      'Turned the same recordings into an automated park inspection for a workshop with civil engineers.',
    ],
    work: [
      { href: KART, t: 'Autonomous go-kart' },
      { href: RIVER, t: 'Hudson River map' },
      { href: PARK, t: 'Park inspection' },
    ],
  },
  {
    when: '2025 to 2026',
    t: 'Graduate researcher, robot perception',
    at: 'NYU, with Nokia Bell Labs · New York',
    points: [
      'Led a team of three that built a 1/10-scale autonomous car for narrow corridors.',
      'Developed depth perception that survives glass, published at IEEE CASE 2026 as first author.',
    ],
    work: [
      { href: GLASS, t: 'Depth perception' },
      { href: NCHSB, t: 'Ackermann vehicle' },
    ],
  },
  {
    when: '2025 to 2026',
    t: 'Graduate researcher, machine learning for finance',
    at: 'NYU Quantum Geometric Intelligence Lab · New York',
    points: ['Compared forecasting models on 17 years of wheat prices, and wrote the lab’s 73-page survey as first author of five.'],
    work: [{ href: QUANT, t: 'Commodity prices' }],
  },
  {
    when: 'Sep 2024 to May 2026',
    t: 'MS, Mechatronics, Robotics and Automation Engineering',
    at: 'NYU Tandon School of Engineering · New York',
    points: ['Courses in robot perception, reinforcement learning and optimal control and advanced mechatronics, and projects in all three.'],
    work: [
      { href: GO2, t: 'Quadruped locomotion' },
      { href: SWARM, t: 'Swarm robotics' },
      { href: NAV, t: 'Vision-only navigation' },
      { href: HPC, t: 'Cloud GPU cluster' },
      { href: TERRA, t: 'Off-road perception' },
    ],
  },
  {
    when: 'Sep 2021 to Apr 2023',
    t: 'Programmer Analyst',
    at: 'Cognizant · Chennai, India',
    points: ['Built and ran data pipelines across three world regions for a global pharma company, on tables with billions of rows.', 'Took turns on 24/7 production support, and delivered reporting dashboards.'],
  },
  {
    when: '2020 to 2021',
    t: 'Final-year project, industrial robotics',
    at: 'With RWTH Aachen, Institute of Textile Technology',
    points: ['Programmed a KUKA KR-6 arm with a vacuum gripper to pick and place limp denim, first in simulation and then in KRL.'],
  },
  {
    when: 'Summer 2019',
    t: 'Robotics engineering intern',
    at: 'IIT Kanpur · India',
    points: ['Built a self-driving car prototype with object detection, Kalman filter tracking and PID steering. Third-best project of the cohort.'],
  },
  { when: '2017 to 2021', t: 'B.Tech, Mechatronics, Robotics and Automation Engineering', at: 'SRM Institute of Science and Technology · Chennai, India' },
];

export default function TimelinePage() {
  return (
    <Plain k="Timeline" h="Experience and education">
      <ol className="hm-tl">
        {STEPS.map((s) => (
          <li key={s.t}>
            <time>{s.when}</time>
            <div>
              <h3>{s.t}</h3>
              <div className="hm-tl-at">{s.at}</div>
              {s.points && (
                <ul className="hm-skill-points">
                  {s.points.map((p) => (
                    <li key={p}>{p}</li>
                  ))}
                </ul>
              )}
              {s.work && <Minis items={s.work} />}
            </div>
          </li>
        ))}
      </ol>
    </Plain>
  );
}
