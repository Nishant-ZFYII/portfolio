import type { Clip, Fact } from '@/components/gokart/data';
import type { Story } from '@/components/nchsb/data';
import type { Tool } from '@/components/hudson/data';
import { TOOL } from '@/components/case/data';
import { makePlan } from '@/components/onepage/plan';

export const V = '/videos/quant';
export const SURVEY = 'https://github.com/Nishant-ZFYII/AI_ML_Quants_VIP/blob/main/Survey_of_Commodity_Price_Forecasting%20(2).pdf';
export const LAB = 'https://quantumgeometricintelligence.com/';

export const HERO_STATS = [
  { value: '73 pages', label: 'Survey that the next team builds on', date: 'First author, team of five' },
  { value: '32', label: 'Trainings, compared under the same rules', date: 'Four models, eight sets of data' },
  { value: '17 years', label: 'Of wheat prices to learn from', date: '2008 to 2025' },
  { value: '2 semesters', label: 'In a research lab for finance', date: 'NYU, 2025 to 2026' },
];

const clip = (stem: string, caption: string, ratio = '16 / 9'): Clip => ({ stem: `${V}/${stem}`, ratio, caption });
export const CLIPS = {
  survey: clip('survey', 'Some pages of the survey.'),
  price: clip('price', 'The price of wheat futures from 2008 to 2025, from the data I used.'),
  copy: clip('copy', 'The real price in the spring of 2022, and the same line one day later.'),
  bars: clip('bars', 'From the tables of our survey and from my notebooks. Big misses count more.'),
  leak: clip('leak', 'A drawing of the mistake. The 74% is for five days ahead.'),
  folds: clip('folds', 'How every model was tested: five times, always on days that came after the ones it learned from.'),
  grid: clip('grid', 'Every point is one training. Results from my final comparison.'),
};

type Ch = 'copy' | 'leak' | 'grid' | 'survey';
export const STORY: Record<Ch, Story> = {
  copy: {
    problem: 'My first networks for the price of wheat were far off. Then a simple linear model looked almost perfect. Its forecast lay right on top of the real price, and the usual score for that was 0.98 out of 1.',
    decision: 'Before I believed it, I compared all of them with the simplest forecast there is: tomorrow costs the same as today. That one knows nothing about wheat.',
    result: 'It was better than every model on the list. The one that looked perfect had mostly learned to repeat yesterday. So the lab moved on to a harder question: does the price go up or down?',
  },
  leak: {
    problem: 'With the new question, one version was right on 71% of the days for tomorrow, and on 74% for five days ahead. In finance, that would be a sensation.',
    decision: 'So I looked for the mistake. I had smoothed the price before I split it into days to learn from and days to be tested on. A smoothed value also uses the days after it. The model had seen a little of the future.',
    result: 'I took the smoothing out and threw the result away. What was left was between 50 and 52%. Since then I ask of every number that looks too good: could the model have known this on that day?',
  },
  grid: {
    problem: 'Four different models all ended near 50%. Was it the models, or the data?',
    decision: 'I kept the four models fixed and only changed the data around them, in eight combinations: first the price and the economy, then with technical indicators, with other markets, and so on. The same period and the same start value for all 32 trainings, and the same number of tries for every network.',
    result: 'The best one was right on 52.1% of the days. If you always say “down”, you are right on 52.3%. More data did not help, and later the news did not help either. It is not the answer you hope for, but the next team knows where we stopped.',
  },
  survey: {
    problem: 'Everybody who starts in this field reads the same scattered papers, with different data and different scores, and cannot compare them.',
    decision: 'Five of us wrote one map of the whole field, from the data to the score that tells whether a model is any good. I am the first author. I wrote large parts of the mathematics, the comparison tables and the guide for choosing a score, and put the document together.',
    result: 'A draft of 73 pages. The next group in the lab got it as their first reading, and the teams after us build on it.',
  },
};

export const FACTS: Record<'copy' | 'grid' | 'survey', Fact[]> = {
  copy: [
    { label: 'Tomorrow = today', after: '20.4', note: 'Typical error, in cents per bushel' },
    { label: 'My best simple model', after: '21.0', note: 'ARX' },
    { label: 'My best network', after: '26.3', note: 'A recurrent network with attention' },
  ],
  grid: [
    { label: 'Always say “down”', after: '52.3%', note: 'Right on this share of the days' },
    { label: 'Best of 32 trainings', after: '52.1%', note: 'A recurrent network with attention' },
    { label: 'Computer time', after: '5.2 hours', note: 'For the whole comparison' },
  ],
  survey: [
    { label: 'Pages', after: '73', note: 'A draft from January 2026' },
    { label: 'Formulas', after: '97', note: 'With the conditions under which they hold' },
    { label: 'Figures and tables', after: '29', note: 'To compare the methods' },
  ],
};

export const PLAN = makePlan(
  'split',
  [
    { id: 'price', t: ['Prices'], s: 'wheat, daily', kind: 'in', w: [0, 0], m: [0, 0], k: 'What goes in', d: 'Daily prices of wheat futures since 2008, and other markets such as corn, soy, oil, gold and the dollar.', big: { v: '4,680', l: 'Trading days to learn from and to be tested on' } },
    { id: 'eco', t: ['Economy'], s: 'FRED-MD, 31 series', kind: 'in', w: [0, 1], m: [1, 0], k: 'What goes in', d: '31 monthly numbers about the US economy, such as interest rates, jobs and production. They are only used one month later, because nobody knows them on the day itself.' },
    { id: 'news', t: ['News'], s: 'FinBERT', kind: 'in', w: [0, 2], m: [2, 0], k: 'What goes in', d: 'Headlines about wheat since 2017. FinBERT, a language model for finance, says for each one whether it sounds good or bad. In my test this did not improve the result.', big: { v: '70,318', l: 'Headlines' } },
    { id: 'feat', t: ['One table'], s: '30 days back', kind: 'ours', w: [1, 0], m: [1, 1], k: 'Made by me', d: 'Everything is brought to the same days. Each example is a window of the last 30 days.' },
    { id: 'split', t: ['Split by', 'time'], s: 'five tests', kind: 'ours', w: [2, 0], m: [1, 2], k: 'Made by me', d: 'The model learns from the past and is tested on what came after, five times, each time with more past. The scaling only uses the past, too.' },
    { id: 'tune', t: ['Tuning'], s: 'Optuna', kind: 'step', w: [3, 1], m: [0, 3], k: 'Ready-made', d: 'Tries different settings by itself and keeps the good ones. Every network got the same number of tries.', big: { v: '30', l: 'Tries for each network' } },
    { id: 'model', t: ['Four', 'models'], s: 'simple to deep', kind: 'ours', w: [3, 0], m: [1, 3], k: 'Built by me', d: 'A simple linear model (ARX) and three recurrent networks: one that reads in both directions, one with attention, and one with a skip connection.' },
    { id: 'dir', t: ['Up or', 'down?'], s: 'the next day', kind: 'out', w: [4, 0], m: [1, 4], k: 'What comes out', d: 'One answer a day: will the price be higher tomorrow or not?' },
    { id: 'guess', t: ['Simplest', 'guess'], s: 'always “down”', kind: 'in', w: [5, 1], m: [0, 5], k: 'What it has to beat', d: 'Wheat went up on a little less than half of the days. If you always say “down”, you are right more often than a coin.', big: { v: '52.3%', l: 'Right, without knowing anything' } },
    { id: 'judge', t: ['Fair', 'comparison'], s: 'same rules for all', kind: 'ours', w: [5, 0], m: [1, 5], k: 'Made by me', d: 'All 32 trainings on the same days, next to the simplest guess. Only here you see whether a model has learned something.' },
  ],
  [
    ['price', 'feat', 'hv', 'vh'],
    ['eco', 'feat', 'hv'],
    ['news', 'feat', 'hv', 'vh'],
    ['feat', 'split'],
    ['split', 'model'],
    ['tune', 'model'],
    ['model', 'dir'],
    ['dir', 'judge'],
    ['guess', 'judge'],
  ],
);

export const METHODS = [
  { t: 'Models', d: 'ARX, bidirectional GRU, GRU with attention and GRU with skip connections. In the first semester CNN and RCNN variants with attention.' },
  { t: 'Expanding time-series split', d: 'Five folds without shuffling, scalers fitted on the training part only.' },
  { t: 'Ablation study', d: 'Eight feature sets by four models, one seed and the same Optuna budget for every network.' },
  { t: 'Stationarity', d: 'FRED-MD transformation codes for each series, log returns for prices, and a one-month lag for macro data.' },
  { t: 'Naive baselines', d: 'Persistence for prices. For the direction, the majority class as the reference.' },
  { t: 'FinBERT sentiment', d: 'GDELT headlines, scored and averaged for each day, 2017 to 2026.' },
  { t: 'Reproducible runs', d: 'One fixed seed with weight averaging in place of an average over many seeds. A second run gave the same predictions.' },
];

export const PART_OF = [
  { t: 'What I did', d: 'All models and comparisons on this page except the GRU and Bi-GRU of the first semester. In the survey the parts on data, CNN and attention, classical time-series models, assumptions and scores, and the layout.' },
  { t: 'What we did together', d: 'The survey, by five people. We discussed our results with the whole lab.' },
  { t: 'The lab', d: 'The Quantum Geometric Intelligence Lab at NYU works on machine learning for finance. I was there for two semesters in the VIP program.' },
];

export const TOOLS: Tool[] = [
  TOOL.python,
  TOOL.torch,
  { t: 'Optuna', icon: 'M12 1a11 11 0 1 1 0 22 11 11 0 0 1 0-22zM12 3.500a8.500 8.500 0 1 0 0 17 8.500 8.500 0 0 0 0-17zM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10z' },
  { t: 'FinBERT', icon: TOOL.hf.icon, box: TOOL.hf.box },
  { t: 'FRED-MD', icon: 'M2 2h2.600v17.400H22V22H2zM7 15l4-6 3.500 3.500L20 4l2 1.300-7 10.700-3.600-3.600L9 16.300z' },
  { t: 'pandas', icon: 'M8 1h2.500v5H8zM8 9h2.500v3H8zM8 15h2.500v8H8zM3.500 6H6v17H3.500zM13.500 18H16v5h-2.500zM13.500 12H16v3h-2.500zM13.500 1H16v8h-2.500zM18 1h2.500v17H18z' },
  { t: 'scikit-learn', icon: TOOL.sam.icon },
  { t: 'LaTeX', icon: 'M2 4h2v12h5v2H2zM10 4h10v3h-1.500V5.800H16V18h-2V5.800h-2.500V7H10z' },
];
