import type { Metadata } from 'next';
import { ClipFrame } from '@/components/gokart/film';
import { OnePage, type OnePageData } from '@/components/onepage/page';
import { Picker } from '@/components/onepage/picker';
import { CLIPS, CODE, FACTS, GAME, HERO_STATS, METHODS, PART_OF, PLAN, STEPS, STORY, TOOLS, V, VIDEO } from '@/components/nav/data';

export const metadata: Metadata = {
  title: 'Visual navigation: finding the way with pictures only',
  description: 'A course project by a team of four at NYU: a program that finds its way through a maze with nothing but camera pictures.',
};

const PAGE: OnePageData = {
  name: 'Visual navigation',
  reel: `${V}/h-main`,
  kicker: ['Robot Perception', 'NYU, team of four', 'Film: what the robot sees'],
  h1: 'Finding the way with nothing but pictures.',
  em: 'No map, no GPS, only a camera.',
  sub: 'A robot stands somewhere in a maze and gets a photo of its goal. Our program compares what it sees with pictures from an earlier walk, finds out where it is, and steers from picture to picture.',
  stats: HERO_STATS,
  quick: [
    { t: 'The three steps', href: '#steps' },
    { t: 'When it got lost', href: '#lost' },
    { t: 'Watch the video', href: VIDEO },
  ],
  goal: {
    h: 'Here is a photo. Go there.',
    p: 'That was the task of our course project, in a simulated maze with colorful walls. People do this all the time: we remember a corner and know where to turn. A robot has to learn what “the same corner” means when the picture is never exactly the same.',
    media: (
      <div className="hr-media">
        <ClipFrame clip={CLIPS.run} />
      </div>
    ),
  },
  decided: 'What we decided',
  chapters: [
    { id: 'steps', num: '01', month: 'Idea', rail: 'Three steps', when: 'The idea', title: 'Remember, recognize, steer.', lede: 'Three steps, and the last two are repeated all the way to the goal. Click through them.', before: <Picker items={STEPS} a="What it has" b="What it does" next="Next step" label="Which step" /> },
    { id: 'trust', num: '02', month: 'Map', rail: 'Shortcuts', when: 'Shortcuts', title: 'Two pictures look the same. Are they?', lede: 'A wrong shortcut is worse than none.', clips: [CLIPS.trust], story: STORY.trust, facts: FACTS.trust },
    { id: 'lost', num: '03', month: 'Demo', rail: 'Lost', when: 'Getting lost', title: 'The robot that jumped across the maze.', lede: 'At least that is what the matcher believed.', clips: [CLIPS.lost, CLIPS.mix], story: STORY.lost },
    { id: 'still', num: '04', month: 'Map', rail: 'Standing still', when: 'A detail', title: 'Standing still is not a way.', lede: 'A small correction in the map with a big effect on the idea of “short”.', clips: [CLIPS.still], story: STORY.still },
  ],
  tech: { h: 'From a picture to a turn.', lede: 'Green is what we wrote or extended, gray was ready-made. Click on a block to see what it does.', plan: PLAN, methods: METHODS, parts: PART_OF, tools: TOOLS },
  end: {
    k: 'Code and video',
    h: 'See it run.',
    go: 'Code',
    links: [
      { k: 'YouTube', t: 'The demo', d: 'The recording of the demo in two minutes, sped up about 16 times.', href: VIDEO },
      { k: 'GitHub', t: 'The code', d: 'The player, with a README that explains every step.', href: CODE },
      { k: 'Course project', t: 'The maze', d: 'The simulator that every team got.', href: GAME },
    ],
  },
};

export default function NavPage() {
  return <OnePage d={PAGE} />;
}
