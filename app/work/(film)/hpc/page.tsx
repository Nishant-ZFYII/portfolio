import type { Metadata } from 'next';
import { ClipFrame } from '@/components/gokart/film';
import { Clips, OnePage, type OnePageData } from '@/components/onepage/page';
import { APPTAINER, CLIPS, FACTS, HERO_STATS, METHODS, PART_OF, PCLUSTER, PLAN, SDXL, STORY, TALK, TOOLS, V } from '@/components/hpc/data';

export const metadata: Metadata = {
  title: 'NYU HPC: a cluster in the cloud that is only there when needed',
  description: 'A student project with NYU IT: a prototype that extends NYU’s cluster into the cloud, with computers that start for a job and are switched off after it.',
};

const PAGE: OnePageData = {
  name: 'NYU HPC',
  reel: `${V}/h-main`,
  kicker: ['Cloud computing', 'NYU VIP program with NYU IT', 'Drawing: 20 computers that come and go'],
  h1: 'When NYU’s computers are full, the cloud can help.',
  em: 'I worked on the cluster that makes it possible.',
  sub: 'Researchers at NYU share one large cluster, and before a deadline everybody wants it at the same time. We built a prototype of a second one in the cloud. Its computers start for a job and are gone after it.',
  stats: HERO_STATS,
  quick: [
    { t: 'What my director asked', href: '#loop' },
    { t: 'Pictures from the GPU', href: '#web' },
    { t: 'Watch the walkthrough', href: TALK },
  ],
  goal: {
    h: 'A cluster that is only there when somebody needs it.',
    p: 'It should feel like the one people know: the same queue and the same kind of scripts. The difference is behind it. The computers for the jobs only start, and only cost money, when a job arrives.',
    media: (
      <div className="hr-media">
        <ClipFrame clip={CLIPS.elastic} />
      </div>
    ),
  },
  chapters: [
    { id: 'elastic', num: '01', month: 'Design', rail: 'On demand', when: 'On demand', decided: 'How it works', title: 'Pay for the work, not for the waiting.', lede: 'How a cluster can be ready and switched off at the same time.', clips: [CLIPS.ready], story: STORY.elastic, facts: FACTS.elastic },
    { id: 'loop', num: '02', month: 'Design', rail: 'One question', when: 'One question', title: 'What if a job never ends?', lede: 'My first design was fully automatic. Then my director asked a question.', clips: [CLIPS.loop], story: STORY.loop },
    { id: 'door', num: '03', month: 'Network', rail: 'No answer', when: 'The network', title: 'No error, no answer.', lede: 'Two clusters that should work together, and could not even say hello.', clips: [CLIPS.door], story: STORY.door },
    { id: 'box', num: '04', month: 'Software', rail: 'Software', when: 'The software', title: 'Bring your own software to an empty computer.', lede: 'And run it without special rights.', clips: [CLIPS.box], story: STORY.box },
    { id: 'web', num: '05', month: 'Demo', rail: 'Web page', when: 'The demo', title: 'From five steps in a terminal to one sentence.', lede: 'A test for everything together: an image model on a GPU in the cloud.', before: <Clips items={[CLIPS.pics, CLIPS.request]} />, clips: [CLIPS.app, CLIPS.gpu], story: STORY.web },
  ],
  tech: { h: 'From the login to the GPU.', lede: 'Green is what we set up or made, gray is ready-made. Click on a block to see what it does.', plan: PLAN, methods: METHODS, parts: PART_OF, tools: TOOLS },
  end: {
    k: 'Video and building blocks',
    h: 'See me build it.',
    go: 'Video',
    links: [
      { k: 'YouTube', t: 'My walkthrough', d: 'My screen recording, from setting up the cluster to a picture from the GPU.', href: TALK },
      { k: 'AWS', t: 'ParallelCluster', d: 'Builds a Slurm cluster in the cloud from one text file.', href: PCLUSTER },
      { k: 'Containers', t: 'Apptainer', d: 'Containers for computers that many people share.', href: APPTAINER },
      { k: 'Image model', t: 'SDXL Turbo', d: 'Draws a picture in a single step.', href: SDXL },
    ],
  },
};

export default function HpcPage() {
  return <OnePage d={PAGE} />;
}
