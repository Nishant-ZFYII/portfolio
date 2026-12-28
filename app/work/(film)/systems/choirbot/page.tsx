import type { Metadata } from 'next';
import { ClipFrame } from '@/components/gokart/film';
import { OnePage, type OnePageData } from '@/components/onepage/page';
import { CLIPS, CODE, FACTS, HERO_STATS, METHODS, PART_OF, PLAN, STORY, TOOLS, UPSTREAM, V } from '@/components/choir/data';

export const metadata: Metadata = {
  title: 'Swarm robotics: distributed task allocation on real robots',
  description: 'Two home-built robots with different chips, one camera above them, and an open-source toolbox that we first ran in simulation and then on a real floor. Team of three at NYU.',
};

const PAGE: OnePageData = {
  name: 'Swarm robotics',
  reel: `${V}/h-main`,
  kicker: ['Swarm robotics', 'NYU, team of three', 'Film: our CAD models and the demo'],
  h1: 'Two home-built robots, one camera above them.',
  em: 'We taught them to work as a team.',
  sub: 'The two robots have different motors and different chips. We built them from the wheels up and took an open-source toolbox for robot teams out of the simulation and onto a real floor.',
  stats: HERO_STATS,
  quick: [
    { t: 'Look inside the robots', href: '#goal' },
    { t: 'Watch them drive', href: '#camera' },
    { t: 'See the code', href: CODE },
  ],
  goal: {
    h: 'Move goods like in a port, only smaller.',
    p: 'In a container port, many vehicles have to agree on who picks up what. We built a small model of that in three phases. First a robot that knows its way by its wheels, then a second one that also feels its turns, and in the end both of them together under one camera.',
    media: (
      <div className="hr-media">
        <ClipFrame clip={CLIPS.explode} />
      </div>
    ),
  },
  chapters: [
    { id: 'count', num: '01', month: 'Phase 2', rail: 'Wheels', when: 'The wheels', title: 'The wheel that ran backwards on its own.', lede: 'It looked like a problem with the motor. It was in the memory.', clips: [CLIPS.count], story: STORY.count },
    { id: 'gyro', num: '02', month: 'Phase 2', rail: 'Turns', when: 'The turns', title: 'The screen said zero. It was the wrong zero.', lede: 'Two places showed the same sensor, and neither of them was right.', clips: [CLIPS.gyro], story: STORY.gyro },
    { id: 'camera', num: '03', month: 'Phase 3', rail: 'Camera', when: 'One camera', decided: 'What we decided', title: 'One camera sees them all.', lede: 'Now both robots drive on the same floor.', clips: [CLIPS.floor, CLIPS.above], story: STORY.camera, facts: FACTS.camera },
    { id: 'circle', num: '04', month: 'Phase 3', rail: 'Circles', when: 'From simulation to the floor', title: 'They drove in circles around the goal.', lede: 'The code we started from had worked in simulation.', clips: [CLIPS.circle], story: STORY.circle },
    { id: 'stop', num: '05', month: 'Phase 3', rail: 'Stop', when: 'Stopping', decided: 'What we did', title: 'Zero and minus zero.', lede: 'Why a robot did not listen to “stop”.', clips: [CLIPS.minus], story: STORY.stop },
    { id: 'tasks', num: '06', month: 'Phase 3', rail: 'Tasks', when: 'Sharing the work', title: 'Who drives where?', lede: 'No robot is the boss. They have to agree.', clips: [CLIPS.tasks], story: STORY.tasks },
  ],
  tech: { h: 'From the camera to the wheels.', lede: 'Green is what we wrote or changed, gray was ready-made. Click on a block to see what it does.', plan: PLAN, methods: METHODS, parts: PART_OF, tools: TOOLS },
  end: {
    k: 'Code',
    h: 'See how we built it.',
    go: 'Code',
    links: [
      { k: 'GitHub', t: 'Our code', d: 'All three phases: CAD, firmware, the marker finder and the ROS 2 nodes.', href: CODE },
      { k: 'Open source', t: 'ChoiRbot', d: 'The toolbox we started from.', href: UPSTREAM },
    ],
  },
};

export default function ChoirPage() {
  return <OnePage d={PAGE} />;
}
