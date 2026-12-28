import type { Metadata } from 'next';
import { ClipFrame } from '@/components/gokart/film';
import { Brag, Clips, OnePage, Shot, type OnePageData } from '@/components/onepage/page';
import { Picker } from '@/components/onepage/picker';
import { CLIPS, CODE, COURSE, FACTS, HERO_STATS, METHODS, PART_OF, PLAN, RULES, STORY, TOOLS, TUTORIAL, V } from '@/components/go2/data';

export const metadata: Metadata = {
  title: 'Unitree Go2: a robot dog that learned to walk by trying',
  description: 'A course project by a team of three at NYU: a walking policy for the Unitree Go2, trained with reinforcement learning in Isaac Lab, checked in MuJoCo and run on the real robot.',
};

const PAGE: OnePageData = {
  name: 'Unitree Go2',
  reel: `${V}/h-main`,
  kicker: ['Reinforcement learning', 'NYU, team of three', 'Film: the lab and our simulations'],
  h1: 'A robot dog that learned to walk by trying.',
  em: 'My team set the points it learned from.',
  sub: 'Thousands of copies of a Unitree Go2 practiced in simulation. We built in the rules for a good step, tuned them, closed a loophole, and put the result on the real robot.',
  stats: HERO_STATS,
  quick: [
    { t: 'Try the six rules', href: '#rules' },
    { t: 'Watch the real robot', href: '#real' },
    { t: 'See the code', href: CODE },
  ],
  goal: {
    h: 'Walk where it is told to, on four legs and twelve motors.',
    p: 'Nobody writes down the movement of every joint. The robot tries something, gets points for it, and does more of what earned points. In our course on reinforcement learning at NYU, we started from a version that gives points for the right speed and turning, and nothing else. It got around, but with jerky legs and a body that tipped and bounced.',
    media: (
      <div className="hr-media op-pair">
        <Shot src="/images/go2/go2.jpg" alt="The Unitree Go2, a gray robot dog, standing on the lab floor" caption="The Unitree Go2 in the lab." w={1280} h={960} />
        <ClipFrame clip={CLIPS.before} />
      </div>
    ),
  },
  chapters: [
    {
      id: 'rules', num: '01', month: 'Points', rail: 'Rules', when: 'The rules',
      title: 'Six steps from getting around to walking.',
      lede: 'Each one gives the robot points, takes some away, or changes how a try works. Click through them.',
      before: <Picker items={RULES} a="Before" b="After" next="Next rule" label="Which rule" />,
      after: (
        <>
          <h3 className="hr-h3">What came of it</h3>
          <Clips items={[CLIPS.after, CLIPS.score]} />
          <Brag items={FACTS.rules} />
        </>
      ),
    },
    { id: 'paws', num: '02', month: 'Loophole', rail: 'Paws', when: 'A loophole', title: 'It got good points for shuffling.', lede: 'Our robot found a gap in the rules.', clips: [CLIPS.paws], story: STORY.paws },
    { id: 'fall', num: '03', month: 'Safety', rail: 'Falling', when: 'Falling', title: 'Lower ground is not a fall.', lede: 'The check that ends a try got it wrong.', clips: [CLIPS.dip], story: STORY.fall },
    { id: 'bumps', num: '04', month: 'Terrain', rail: 'Bumps', when: 'Rough ground', title: 'I made every mistake expensive, and it stood still.', lede: 'Rough ground was optional in the course. I wanted to try it.', clips: [CLIPS.terrain], story: STORY.bumps, facts: FACTS.bumps },
    { id: 'second', num: '05', month: 'Checks', rail: 'Second test', when: 'Beyond the simulator', title: 'Two tests: friction, and a second simulator.', lede: 'Would it also walk when things are not perfect?', clips: [CLIPS.friction, CLIPS.mujoco], story: STORY.second },
    { id: 'real', num: '06', month: 'Lab', rail: 'Real robot', when: 'The real robot', title: 'Its first steps on a real floor.', lede: 'Everything until here was simulation.', clips: [CLIPS.real], story: STORY.real },
  ],
  tech: { h: 'How it learns.', lede: 'Green is what we built in, gray was ready-made. Click on a block to see what it does.', plan: PLAN, methods: METHODS, parts: PART_OF, tools: TOOLS },
  end: {
    k: 'Code and course',
    h: 'See how we built it.',
    go: 'Code',
    links: [
      { k: 'GitHub', t: 'The code', d: 'Our rules, the settings, the training graphs and the videos.', href: CODE },
      { k: 'Course project', t: 'The task', d: 'What every team was asked to build.', href: COURSE },
      { k: 'Tutorial', t: 'The six steps', d: 'The guide from the course that the rules follow.', href: TUTORIAL },
    ],
    more: 'The other half of the course was optimal control. There I planned the flight of a drone with sequential quadratic programming (SQP) and a line search, and reviewed a paper that makes the same method fast enough for a real robot arm.',
  },
};

export default function Go2Page() {
  return <OnePage d={PAGE} />;
}
