import type { Clip, Fact } from '@/components/gokart/data';
import type { Story } from '@/components/nchsb/data';
import type { Tool } from '@/components/hudson/data';
import type { Pick } from '@/components/onepage/picker';
import { TOOL } from '@/components/case/data';
import { makePlan } from '@/components/onepage/plan';

export const V = '/videos/nav';
export const CODE = 'https://github.com/Nishant-ZFYII/vis_nav_AI4CE';
export const VIDEO = 'https://www.youtube.com/watch?v=3dnE2oHW1Zc';
export const GAME = 'https://github.com/ai4ce/vis_nav_game_public';

export const HERO_STATS = [
  { value: '2,792', label: 'Pictures are the whole map', date: 'From one walk through the maze' },
  { value: '58', label: 'Shortcuts that passed the check', date: 'Each one by 80 points or more' },
  { value: '4', label: 'Photos of the goal, that is all it gets', date: 'Front, right, back, left' },
  { value: '0', label: 'Maps, coordinates or GPS', date: 'Only a small camera picture' },
];

const clip = (stem: string, caption: string, ratio = '16 / 9'): Clip => ({ stem: `${V}/${stem}`, ratio, caption });
export const CLIPS = {
  run: clip('run', 'The program steers by itself. Small window in the middle: what the robot sees. Left: where it wants to go next. Sped up about 9 times.'),
  graph: clip('graph', 'How a walk becomes a map.'),
  trust: clip('trust', 'Two pairs of real pictures from the maze. The lines are drawn by hand.'),
  still: clip('still', 'A drawing with real pictures: a pause on the way.'),
  lost: clip('lost', 'Real pictures from the demo. The matcher chose the one in the middle.'),
  mix: clip('mix', 'The same part of the demo. The robot is lost, and a little later the program believes in picture 2132.'),
};

export const STEPS: Pick[] = [
  { stem: `${V}/graph`, tab: '1. Make a map', t: 'Step 1: from pictures to a map', was: 'Somebody walked through the maze once with a camera. We got 2,792 pictures from that walk.', now: 'Every picture is a point, and the next picture is one step away. Where two pictures show the same place, we add a shortcut.' },
  { stem: `${V}/match`, tab: '2. Find yourself', t: 'Step 2: where am I? The lines are drawn by hand to show the idea', was: 'The robot has one picture and has to find the same place among 2,792.', now: 'One model finds the five most similar pictures in a moment. A second, slower one compares single points and decides.' },
  { stem: `${V}/steer`, tab: '3. Steer', t: 'Step 3: left, right or forward', was: 'It knows the next picture on the way, but not how to get there.', now: 'It looks for the points of that picture in its own view. If they are on the left, it turns left. If they are in the middle, it goes forward.' },
];

type Ch = 'trust' | 'lost' | 'still';
export const STORY: Record<Ch, Story> = {
  trust: {
    problem: 'A shortcut saves a long way, but only if it is real. The walls of the maze repeat, and pictures of two different corridors can look almost the same. One wrong shortcut can send the robot the wrong way.',
    decision: 'We check in two ways with different strengths. CosPlace judges the whole picture and is fast. SuperPoint and SuperGlue compare single points and check whether both pictures can show the same scene from two positions. A shortcut between two far parts of the walk only counts if both agree.',
    result: 'Of 2,792 pictures with up to five candidates each, 58 shortcuts were left. On average, about 100 points agree in each of them. And because every picture is still connected to the next one, there is always a way to the goal, even without shortcuts.',
  },
  lost: {
    problem: 'The robot was at picture 612. The matcher suddenly said 2132, a corridor in another part of the maze. From there, every next step would be wrong.',
    decision: 'We used something a single picture does not know: where the robot was a moment ago. If the best candidates do not agree with each other, or the jump is too big, the match is refused. The robot goes on along the recorded walk, or stops, turns a little and looks again.',
    result: 'The check refused 2132 twice. A few seconds later the program believed it anyway. So it caught some wrong jumps, but not all, and in the demo we still had to take over by hand many times. The next step would be to compare all four photos of the goal, and to count successes over many runs.',
  },
  still: {
    problem: 'During the walk, the camera often stood still. 343 pictures were almost the same as the one before. On the map, each of them looked like a step, so a pause looked like a long way.',
    decision: 'We gave such a step almost no length, 0.01 instead of 1.',
    result: 'A pause now adds almost nothing to the length of a way. What counts are the steps in which the camera really moved.',
  },
};

export const FACTS: Record<'trust', Fact[]> = {
  trust: [
    { label: 'To describe all pictures', after: '20 seconds', note: 'On a laptop with an NVIDIA GPU' },
    { label: 'To find and check the shortcuts', after: '1 minute', note: 'About, before the robot starts' },
    { label: 'Size of a picture', after: '320 × 240', note: 'All that the robot sees' },
  ],
};

export const PLAN = makePlan(
  'where',
  [
    { id: 'rec', t: ['The walk'], s: '2,792 pictures', kind: 'in', w: [0, 0], m: [0, 0], k: 'What comes in', d: 'One recorded walk through the maze, picture after picture. There is no position with it.' },
    { id: 'cos', t: ['CosPlace'], s: '512 numbers', kind: 'step', w: [1, 0], m: [1, 0], k: 'Ready-made model, chosen by us', d: 'Turns every picture into 512 numbers. Similar places get similar numbers, so two pictures can be compared in no time. It replaced the older method of the starter code.' },
    { id: 'check', t: ['Shortcut', 'check'], s: 'both must agree', kind: 'ours', w: [2, 0], m: [2, 0], k: 'Written by us', d: 'Looks at the five most similar pictures of each picture, and keeps a connection only if enough single points agree as well.', big: { v: '58', l: 'Shortcuts were left' } },
    { id: 'graph', t: ['The map'], s: 'points and lines', kind: 'ours', w: [3, 0], m: [2, 1], k: 'Extended by us', d: 'Every picture is a point. Lines connect neighbors in the walk, and the checked shortcuts. A pause in the walk costs almost nothing.' },
    { id: 'route', t: ['Shortest', 'way'], s: 'A*, at every step', kind: 'step', w: [4, 0], m: [2, 3], k: 'Ready-made', d: 'Finds the shortest way over the points, again at every step. So it can recover from a wrong turn: the next way starts from where it thinks it is now.' },
    { id: 'steer', t: ['Steering'], s: 'left, right, forward', kind: 'ours', w: [5, 0], m: [2, 4], k: 'Built in by us', d: 'Finds the points of the next picture in its own view. If their center is more than 30 pixels to one side, the robot turns there, otherwise it goes forward.' },
    { id: 'sim', t: ['Simulator'], s: 'of the course', kind: 'out', w: [5, 1], m: [1, 4], k: 'From the course', d: 'The maze. It takes one key at a time and gives back the next picture. The movement has some noise in it, like a real robot.' },
    { id: 'live', t: ['Live', 'picture'], s: '320 × 240', kind: 'in', w: [1, 1], m: [0, 2], k: 'What comes in', d: 'What the robot sees right now.' },
    { id: 'where', t: ['Where', 'am I?'], s: 'fast, then exact', kind: 'ours', w: [2, 1], m: [1, 2], k: 'Written by us', d: 'CosPlace picks the five best pictures of the walk. SuperPoint and SuperGlue compare them point by point. The goal is found in the same way.', big: { v: '30', l: 'Points or more count as a good match' } },
    { id: 'jump', t: ['Jump', 'check'], s: 'can that be?', kind: 'ours', w: [3, 1], m: [1, 3], k: 'Written by us, in the demo version', d: 'Refuses a place that is too far from the last one, and makes the robot look around when the candidates do not agree.' },
    { id: 'goal', t: ['Photo of', 'the goal'], s: 'front view', kind: 'in', w: [2, 2], m: [1, 1], k: 'What comes in', d: 'The robot gets four photos of the goal. We use the one from the front to find it on the map.' },
  ],
  [
    ['rec', 'cos'],
    ['cos', 'check'],
    ['check', 'graph'],
    ['graph', 'route'],
    ['route', 'steer'],
    ['steer', 'sim'],
    ['live', 'where'],
    ['goal', 'where'],
    ['where', 'jump'],
    ['jump', 'route', 'hv'],
  ],
);

export const METHODS = [
  { t: 'Visual place recognition', d: 'CosPlace with a ResNet-18, 512-dimensional descriptors, searched with a BallTree.' },
  { t: 'Geometric verification', d: 'SuperPoint keypoints, SuperGlue matches, then an essential matrix with RANSAC. The number of inliers decides.' },
  { t: 'Topological map', d: 'A graph with sequence edges, idle edges and verified shortcut edges. No metric positions are needed.' },
  { t: 'Planning', d: 'A* from networkx, planned again at every step.' },
  { t: 'Visual servoing', d: 'Steering by the mean image position of the matched points, with a dead zone of 30 pixels.' },
  { t: 'Recovery', d: 'Jump rejection, a fallback along the sequence, and a rule for when the robot is stuck. The full set is in the demo version.' },
];

export const PART_OF = [
  { t: 'What we did', d: 'We were four. We replaced the picture search of the course with CosPlace, added the point-by-point check, the shortcuts, the automatic steering and the windows that show what the program is thinking.' },
  { t: 'What was there', d: 'The course gave us the simulator, the recorded walk and a first version: an older picture search, a simple map and steering by hand.' },
  { t: 'Which code this is', d: 'The code on GitHub is a simpler version of the player in the video. The three models are ready-made, we did not train them.' },
];

export const TOOLS: Tool[] = [
  TOOL.python,
  TOOL.torch,
  { t: 'CosPlace', icon: 'M12 1a8 8 0 0 1 8 8c0 5.500-8 14-8 14S4 14.500 4 9a8 8 0 0 1 8-8zM12 5.500a3.500 3.500 0 1 0 0 7 3.500 3.500 0 0 0 0-7z' },
  { t: 'SuperPoint', icon: 'M4 2a2 2 0 1 1 0 4 2 2 0 0 1 0-4zM14 4a2 2 0 1 1 0 4 2 2 0 0 1 0-4zM20 11a2 2 0 1 1 0 4 2 2 0 0 1 0-4zM8 11a2 2 0 1 1 0 4 2 2 0 0 1 0-4zM4 18a2 2 0 1 1 0 4 2 2 0 0 1 0-4zM15 18a2 2 0 1 1 0 4 2 2 0 0 1 0-4z' },
  { t: 'SuperGlue', icon: 'M2 3h7v18H2zM15 3h7v18h-7zM9 7h6v1.600H9zM9 11.200h6v1.600H9zM9 15.400h6V17H9z' },
  { t: 'OpenCV', icon: 'M12 1.500a5 5 0 0 1 2.500 9.300l-1.200-2.200a2.500 2.500 0 1 0-2.600 0l-1.200 2.200A5 5 0 0 1 12 1.500zM6 12.500a5 5 0 0 1 5 5H8.500A2.500 2.500 0 1 0 7.200 19.700l1.300 2.100A5 5 0 1 1 6 12.500zM18 12.500a5 5 0 1 1-2.500 9.300l1.300-2.100a2.500 2.500 0 1 0-1.300-2.200H13a5 5 0 0 1 5-5z' },
  { t: 'scikit-learn', icon: TOOL.sam.icon },
  { t: 'NetworkX', icon: 'M5 2a3 3 0 1 1 0 6 3 3 0 0 1 0-6zM19 5a3 3 0 1 1 0 6 3 3 0 0 1 0-6zM9 16a3 3 0 1 1 0 6 3 3 0 0 1 0-6zM7.700 4.200l8.500 2.600-.6 1.900-8.500-2.600zM5.200 8l1.900-.4 1.800 8-2 .4z' },
  { t: 'PyBullet', icon: 'M12 0l10.500 6v12L12 24 1.500 18V6zM12 2.600L5 6.600l7 4 7-4zM3.800 8.700v8l7 4v-8zM20.200 8.700l-7 4v8l7-4z' },
];
