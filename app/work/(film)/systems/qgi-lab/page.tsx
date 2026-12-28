import type { Metadata } from 'next';
import { ClipFrame } from '@/components/gokart/film';
import { OnePage, type OnePageData } from '@/components/onepage/page';
import { CLIPS, FACTS, HERO_STATS, LAB, METHODS, PART_OF, PLAN, STORY, SURVEY, TOOLS, V } from '@/components/quant/data';

export const metadata: Metadata = {
  title: 'QGI Lab: can a computer guess tomorrow’s wheat price?',
  description: 'Two semesters in the Quantum Geometric Intelligence Lab at NYU: a 73-page survey on forecasting commodity prices, and an honest test of four models on 17 years of wheat prices.',
};

const PAGE: OnePageData = {
  name: 'QGI Lab',
  reel: `${V}/h-main`,
  kicker: ['Machine learning for finance', 'NYU, two semesters', 'Line: the price of wheat, 2008 to 2025'],
  h1: 'Can a computer guess tomorrow’s wheat price?',
  em: 'I spent two semesters putting that to the test.',
  sub: 'In a research lab at NYU I trained models on 17 years of prices, economic data and news. The hard part was not to get a good result. It was to find out which good results were real.',
  stats: HERO_STATS,
  quick: [
    { t: 'The perfect forecast', href: '#copy' },
    { t: 'The result', href: '#grid' },
    { t: 'Read the survey', href: SURVEY },
  ],
  goal: {
    h: 'Tomorrow’s price matters to everybody who eats.',
    p: 'Farmers decide what to plant and when to sell, bakeries plan what they can pay. Many papers say that machine learning can help them. Our lab wanted to know what holds up, first by reading what others had done, then by testing it.',
    media: (
      <div className="hr-media">
        <ClipFrame clip={CLIPS.price} />
      </div>
    ),
  },
  chapters: [
    { id: 'survey', num: '01', month: 'Semester 1', rail: 'Survey', when: 'The survey', title: 'A map for the people after us.', lede: 'Before we tested anything, we read what others had done.', clips: [CLIPS.survey], story: STORY.survey, facts: FACTS.survey },
    { id: 'copy', num: '02', month: 'Semester 2', rail: 'Too perfect', when: 'Guessing the price', title: 'A perfect forecast that knew nothing.', lede: 'The best-looking curve of the whole year came from the simplest model.', clips: [CLIPS.copy, CLIPS.bars], story: STORY.copy, facts: FACTS.copy },
    { id: 'leak', num: '03', month: 'Semester 2', rail: '74 percent', when: 'A new question', title: '74% was too good to be true.', lede: 'Up or down? For a moment it looked easy.', clips: [CLIPS.leak, CLIPS.folds], story: STORY.leak },
    { id: 'grid', num: '04', month: 'Semester 2', rail: '32 trainings', when: 'The big comparison', title: 'Is it the model, or the data?', lede: '32 trainings to find out.', clips: [CLIPS.grid], story: STORY.grid, facts: FACTS.grid },
  ],
  tech: { h: 'From 17 years of data to one word.', lede: 'Green is what I made, gray is ready-made. Click on a block to see what it does.', plan: PLAN, methods: METHODS, parts: PART_OF, tools: TOOLS },
  end: {
    k: 'Survey and lab',
    h: 'Read more.',
    go: 'Survey',
    links: [
      { k: 'PDF, 73 pages', t: 'The survey', d: 'A draft on forecasting commodity prices, from the data to the score.', href: SURVEY },
      { k: 'NYU', t: 'The lab', d: 'Quantum Geometric Intelligence Lab.', href: LAB },
    ],
  },
};

export default function QgiPage() {
  return <OnePage d={PAGE} />;
}
