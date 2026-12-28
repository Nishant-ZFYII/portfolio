import type { Clip, Fact } from '@/components/gokart/data';
import { PAGES, type Sheet } from '@/components/gokart/fan';

export const V = '/videos/hudson';
export const I = '/images/hudson';

/** The PDF on GitHub. Change it to the arXiv page once there is one. */
export const PAPER_URL = 'https://github.com/ASAS-Labs/Gaussian-Splatting/blob/main/paper/paper.pdf';
export const SUPPLEMENT_URL = 'https://github.com/ASAS-Labs/Gaussian-Splatting/blob/main/paper/supplement.pdf';

const SPLAT = 'https://huggingface.co/spaces/ASASLab/hudson-esplanade';
const MAP = 'https://asas-labs.github.io/Hudson-River-Mapping/';
export const APP = 'https://github.com/ASAS-Labs/Gaussian-Splatting/tree/main/app';
export const DOCS = 'https://asas-labs.github.io/Gaussian-Splatting/';

export const HERO_STATS = [
  { value: '0.7 miles', label: 'Of river path, covered in one pass by the go-kart', date: 'Recorded 14 Aug 2026' },
  { value: '72.7 M', label: 'LiDAR points, each one coloured from the camera', date: 'Coloured map · 8 Dec 2026' },
  { value: '56.4 M', label: 'Tiny colored 3D points that make up the photorealistic model', date: 'Version R5 · 14 Dec 2026' },
  { value: '12 ft', label: 'From GPS at the end of the path. Without my fix, the map ended 5,095 feet away', date: 'LiDAR map · 19 Aug 2026' },
];

export const RAIL = [
  { id: 'recording', num: '01', month: 'Aug', rail: 'Recording' },
  { id: 'lidar', num: '02', month: 'Aug', rail: 'LiDAR map' },
  { id: 'colour', num: '03', month: 'Dec', rail: 'Colour' },
  { id: 'splat', num: '04', month: 'Dec', rail: 'Splat' },
  { id: 'problems', num: '05', month: 'Dec', rail: 'Problems' },
  { id: 'use', num: '06', month: 'Dec', rail: 'Browser & app' },
];

export const THREE: Clip = {
  stem: `${V}/three`,
  ratio: '16 / 9',
  caption: 'The same walk through three maps. The camera follows the path the go-kart drove.',
  notes: [
    { a: 0.6, b: 5.8, k: 'LiDAR map', t: 'Shape, without colour.', d: 'Purple is the ground, yellow is the highest treetops.' },
    { a: 8.8, b: 13.8, k: 'Coloured point cloud', t: 'Every point has its real colour.', d: 'It comes from the camera photo that saw it.' },
    { a: 17, b: 22.6, k: 'Gaussian splat', t: 'The gaps between the points are filled.', d: 'Millions of small soft shapes, trained to match the photos.' },
  ],
};

const ALONG = [
  { id: 'stone', t: 'Pier 26' },
  { id: 'pier', t: 'Park building' },
  { id: 'steps', t: 'Steps' },
  { id: 'boardwalk', t: 'Boardwalk' },
];
/** Real photos exist only for some stretches, so that comparison has its own places. */
const WITH_PHOTO = [
  { id: 'sign', t: 'Pier 25 sign' },
  { id: 'dog', t: 'Robot dog' },
  { id: 'ring', t: 'Life ring' },
];
/** The coloured map before and after people and other moving things were taken out. */
const CLEANED = [
  { id: 'sign', t: 'Pier 25 fence' },
  { id: 'steps', t: 'Steps' },
];

export const PAIRS = [
  { id: 'photo-r5', a: 'photo', b: 'r5', t: 'Real photo to splat', la: 'Real photo', lb: 'Gaussian splat', places: WITH_PHOTO },
  { id: 'lidar-colour', a: 'lidar', b: 'colour', t: 'LiDAR to colour', la: 'LiDAR map', lb: 'Coloured point cloud', places: ALONG },
  { id: 'raw-clean', a: 'raw', b: 'clean', t: 'Before and after cleaning', la: 'With the crowd', lb: 'After cleaning', places: CLEANED },
  { id: 'colour-r5', a: 'colour', b: 'r5', t: 'Colour to splat', la: 'Coloured point cloud', lb: 'Gaussian splat', places: ALONG },
  { id: 'r1-r5', a: 'r1', b: 'r5', t: 'First splat to final', la: 'R1, first full splat', lb: 'R5, final splat', places: ALONG },
];

export const DATES = [
  { d: '14 Aug', t: 'Recording day' },
  { d: '19 Aug', t: 'First LiDAR map' },
  { d: '25 Aug', t: 'First web viewer' },
  { d: '8 Dec', t: 'Camera calibrated, colour map, first full splat' },
  { d: '10 – 14 Dec', t: 'Five versions, R1 to R5' },
  { d: '14 Dec', t: 'Released on Hugging Face' },
  { d: '15 Dec', t: 'Desktop app' },
];

/** Boxes around the same tree are drawn into the video (tools/hudson-film/clips.sh). The phone looks south, the map camera looks north. */
export const DRIVE_CLIP: Clip = {
  stem: `${V}/drive`,
  ratio: '16 / 9',
  caption: 'Left: the go-kart in Hudson River Park, filmed on a phone. Right: the same wall in the three maps, seen from the other direction. Faces are blurred.',
  notePos: 'tr',
  notes: [
    { a: 0.3, b: 3.6, k: 'Phone video', t: 'The go-kart on the river path.' },
    { a: 4, b: 5.4, k: 'LiDAR map', t: 'The same tree, as laser points.' },
    { a: 6.4, b: 7.8, k: 'Coloured map', t: 'Now the wall has its colours.' },
    { a: 8.8, b: 10.4, k: 'Gaussian splat', t: 'And the banner reads JULY 4.' },
    { a: 10.8, b: 13.8, k: 'Gaussian splat', t: 'Driving on: the same wall reads AMERICA’S 250.' },
  ],
};
export const RECORDING_FACTS: Fact[] = [
  { label: 'LiDAR', after: '128 beams', note: 'Ouster OS-0, a full turn ten times a second' },
  { label: 'Camera', after: '1280 × 720', note: 'Orbbec Astra 2, facing forward, 30 pictures a second' },
  { label: 'Position', after: 'GPS + motion', note: 'Xsens MTi-680G, without RTK correction' },
  { label: 'The pass used here', after: '38 min', note: 'About walking pace, with several stops' },
];

export const LIDAR_CLIP: Clip = {
  stem: `${V}/lidar`,
  ratio: '16 / 9',
  caption: 'LiDAR only. Railings, steps and lamp posts are there without any camera.',
};
export const LIDAR_FACTS: Fact[] = [
  { label: 'Height error, first attempt', after: '22 feet', note: 'After only 800 feet, and growing' },
  { label: 'Distance from GPS at the end', before: '5,095', after: '12 feet', note: 'After 0.6 miles. The GPS itself is only good to several feet' },
  { label: 'First map, both passes', after: '34.1 M points', note: '19 August' },
];

export const COLOUR_CLIP: Clip = {
  stem: `${V}/colour`,
  ratio: '16 / 9',
  caption: 'The same stretch of the coloured map. Left of the line: with everyone who walked past. Right of the line: after cleaning.',
  notePos: 'bl',
};
export const PEOPLE_CLIP: Clip = {
  stem: `${V}/people`,
  ratio: '16 / 9',
  caption: 'The busiest part of the path, before and after the people were taken out.',
  notes: [
    { a: 0.4, b: 3.4, k: 'Real camera', t: 'A normal busy morning.', d: 'I blurred the people here for privacy.' },
    { a: 5.1, b: 8.4, k: 'First coloured map', t: 'Everyone who walked past left a trail.', d: 'The purple smear on the right is one person.' },
    { a: 10.7, b: 14.8, k: 'After cleaning', t: 'The path, the steps and the railing are left.' },
  ],
};
export const COLOUR_FACTS: Fact[] = [
  { label: 'Points in the final map', after: '72.7 M', note: 'At most one point every 0.6 inches' },
  { label: 'Removed as moving things', after: '8.6%', note: 'Of all the points the camera could see' },
  { label: 'To stay in the map', after: '3 places', note: 'A point must be seen from at least three positions of the kart' },
];

export interface Version {
  id: string;
  what: string;
  change: string;
  saw: string;
}
export const VERSIONS: Version[] = [
  { id: 'R1', what: 'First full map', change: 'The whole route, 5,000 training steps for each section.', saw: 'You recognise the place, but railings and signs are smeared.' },
  { id: 'R2', what: 'More splats', change: '38% more splats on one test section.', saw: 'Almost no difference. The LiDAR points were already dense enough to start from.' },
  { id: 'R3', what: '3× the training', change: '15,000 steps on the same section.', saw: 'Sharper, but one splat in five had stretched into a long thin needle.' },
  { id: 'R4', what: 'A size limit and a reset', change: 'A cap on how large a splat can get, and a step that fades them all partway so the useless ones drop out.', saw: 'Parts of the leaves, a fence and a sign went missing, and some needles stayed.' },
  { id: 'R5', what: 'Final map', change: 'The whole route, 30,000 steps. The size limit stayed, the reset went, and the switched-off features from chapter 05 were turned on. One of them limits the shape.', saw: 'Sharp enough to read the number on a stone. Needles stay under 7% in every section.' },
];

export const ONE_SPLAT: Clip = {
  stem: `${V}/deep/splat`,
  ratio: '16 / 9',
  caption: 'What a splat is, and how a picture grows out of them. Drawn for this page from one real view of the final map.',
};
export const R1R5: Clip = {
  stem: `${V}/r1r5`,
  ratio: '16 / 9',
  caption: 'R1 and R5 at the same spot, at half speed. The picture stops while it changes from one to the other.',
  notePos: 'tr',
  notes: [
    { a: 2.8, b: 4.8, k: 'R1', t: 'Something is written on the stone.', mark: [5.2, 38.5, 9, 10.5] },
    { a: 6.6, b: 9, k: 'R5', t: 'It says 26.', d: 'Same recording, same viewpoint.', mark: [5.2, 38.5, 9, 10.5] },
  ],
};
export const SIX: Clip = {
  stem: `${V}/six`,
  ratio: '1920 / 724',
  caption: 'One close-up from the real camera and all five versions, at half speed. People in the camera picture are blurred.',
  notes: [
    { a: 0.5, b: 7.4, k: 'Same section, same viewpoint', t: 'Watch the fence and the orange PIER 25 sign.' },
    { a: 7.8, b: 9.7, k: 'R4', t: 'This version tore a hole in the fence.', d: 'Half of the sign is gone too.', mark: [46.6, 51, 7.8, 30] },
    { a: 9.7, b: 11.8, k: 'R5', t: 'In the final version, the fence is back.', mark: [79.8, 51, 7.8, 30] },
  ],
};
export const GRAPHS: Clip = {
  stem: `${V}/graphs`,
  ratio: '16 / 9',
  caption:
    'Drawn from the training logs. The usual colour score hardly separates the versions, so I also tracked the needles, which explain the difference you can see.',
};

export const GRAPH_FACTS: Fact[] = [
  { label: 'Colour error, R1 to R5', before: '5.7%', after: '4.9%', note: 'A small change for a big difference to the eye' },
  { label: 'Needles in R3', after: '22%', note: 'After 15,000 steps' },
  { label: 'Needles in R5', after: '4%', note: 'Same section, after 30,000 steps' },
];

export interface Problem {
  t: string;
  saw: string;
  did: string;
  got: string;
}
export const PROBLEMS: Problem[] = [
  {
    t: 'Parts of the training were switched off',
    saw: 'The code had three useful features, but none of them was running and nothing said so.',
    did: 'I checked what was actually running before tuning anything, then turned on each one and measured it.',
    got: 'Fine detail on photos it had never seen: 23 to 28% better, in tests on single sections',
  },
  {
    t: 'A robot dog in the map',
    saw: 'A robot dog walked with the kart. The people detector often missed it.',
    did: 'I used a second detector that you can ask for “a robot dog” in words, hid the dog in the training photos and took its points out before training the splat.',
    got: 'Hidden in 592 of the 2,281 photos. A few traces are still in the maps',
  },
  {
    t: 'Out of memory late in the evening',
    saw: 'Doubling the training steps also doubled the model, and it no longer fitted on the graphics card.',
    did: 'I made growth stop at a fixed step, however long the training runs.',
    got: 'Finished all 19 sections in 67 hours',
  },
  {
    t: 'Dark stripes on the ground in the browser',
    saw: 'The browser viewer stores positions with low precision. At the far end of the route, it could only place splats about 3 feet apart.',
    did: 'I gave each section its own starting point, so the numbers stay small.',
    got: 'Steps of about an inch, and no stripes',
  },
  {
    t: 'A slow viewer on a fast graphics card',
    saw: 'Two different viewers were equally slow. The browser on my computer was drawing on the processor while the graphics card did nothing.',
    did: 'I moved the browser’s drawing onto the graphics card.',
    got: 'From about 3 million to 270 million splats a second',
  },
  {
    t: 'A software bug that gave no error',
    saw: 'The version of PyTorch I had used was calculating slightly wrong training updates, without any warning.',
    did: 'I traced it to one step on the graphics card, fixed it with one line and measured the gain on three sections.',
    got: '0.25 to 0.57 dB better on photos it had never seen. The published map was trained before this fix',
  },
];

export const LIMITS = [
  { t: 'Looking sideways', d: 'The camera only faced forward. Within about 20° of the path the model holds up. At 90° you see needles instead of surfaces.' },
  { t: 'Sky, river and far away', d: 'The map keeps what the LiDAR saw within about 80 feet, so there is no skyline and the sky is a plain colour.' },
  { t: 'Photos it has never seen', d: 'On 285 photos kept out of training, R5 scores 18.5 dB. Coarse shapes carry over well. The finest detail mostly does not.' },
];

export const WEAK_CLIP: Clip = {
  stem: `${V}/weak`,
  ratio: '16 / 9',
  noteRed: true,
  caption: 'R5 with the view turned 45° away from the path, at half speed.',
  notes: [
    { a: 0.5, b: 7.8, k: 'Turned 45°', t: 'The kart’s camera never pointed this way.' },
    { a: 8.1, b: 11.4, k: 'Missing', t: 'There is sky where there should be trees.', d: 'What is left floats in the air.', mark: [62, 16, 36, 42] },
  ],
};

export const NEXT = [
  { t: 'Cameras facing sideways', d: 'So walls and benches are seen from the front as well as from the path.' },
  { t: 'RTK GPS', d: 'It would bring position from several feet down to about an inch, and make it possible to join several recordings.' },
  { t: 'Retrain with the later fixes', d: 'The PyTorch bug and the camera timing were both measured after R5 was trained.' },
];

export const USE = [
  {
    k: 'In your browser',
    t: 'Walk through the splat',
    d: 'The full model, streamed section by section as you move. It needs a computer with a graphics card.',
    href: SPLAT,
    embed: 'https://asaslab-hudson-esplanade.static.hf.space/?s=352&autostart=1' /* starts just south of Pier 26; autostart because slow computers make the viewer reload itself in a lighter mode */,
    stem: `${V}/splat`,
  },
  {
    k: 'In your browser',
    t: 'Explore the coloured map',
    d: 'All 72.7 million points. It loads only the part you are looking at, so it also opens on a laptop.',
    href: MAP,
    embed: `${MAP}?s=352`,
    stem: `${V}/colour`,
  },
];

/** cards under the documentation */
export const READ: Sheet[] = [
  { t: 'Supplement', d: '13 more pages with the details behind the paper.', img: `${PAGES}/supplement-5.jpg`, href: SUPPLEMENT_URL },
  { t: 'How to run the app', d: 'From opening it to a finished map, step by step.', img: `${PAGES}/g-app-0.jpg`, href: `${DOCS}users/app.html` },
  { t: 'Get the app', d: 'The code on GitHub, free to download and use.', img: `${I}/app.png`, href: APP },
];

export const APP_LINKS = [
  { k: 'Documentation', t: 'How to run the app', d: 'From opening it to a finished map, step by step.', href: `${DOCS}users/app.html` },
  { k: 'GitHub', t: 'The app on GitHub', d: 'The code, free to download and use.', href: APP },
];
export const APP_CLIP: Clip = {
  stem: `${V}/app`,
  ratio: '16 / 9',
  caption: 'A real run: a map from 30 seconds of recording, with the kart’s path already worked out. The waiting part is played at 4×.',
  notes: [
    { a: 0.2, b: 2.8, k: '1', t: 'Drop in a recording.', d: 'The app reads which sensors are in it.' },
    { a: 2.9, b: 8.2, k: '2', t: 'Choose a map, a splat or both.', d: 'It estimates the time before you start.' },
    { a: 8.4, b: 23.3, k: '3', t: 'It runs every step by itself.', d: 'You see the progress, the time left and how hard the graphics card is working.' },
    { a: 23.5, b: 27.7, k: '4', t: 'The map is ready to open.', d: 'This one took 1 minute 7 seconds.' },
    { a: 27.9, b: 29.7, k: '5', t: 'Every run is kept in a list.', d: 'The next person can see how long each step takes.' },
  ],
};
export const APP_FACTS: Fact[] = [
  { label: 'A map from a short clip', after: '1 min', note: '30 seconds of recording' },
  { label: 'A test of every step', after: '½ hour', note: 'Map and a small splat' },
  { label: 'The full 0.7-mile recording', after: 'About 3 days', note: 'Estimated, on an RTX 5090' },
];

/**
 * `icon` is the project's own logo as one SVG path (Simple Icons, or the project's own files). gsplat has the bulldozer of Nerfstudio, which it belongs to;
 * Mask R-CNN and OWLv2 have the mark of the company that made them; LIO-SAM and Potree have no picture of their own, so theirs are drawn here.
 */
export interface Tool {
  t: string;
  icon?: string;
  /** the drawing area of the icon, when it is not 24 by 24 */
  box?: string;
}
export const TOOLS: Tool[] = [
  { t: 'ROS 2', icon: 'M2.807 0C1.353 0 .173 1.22.173 2.722c0 1.504 1.18 2.723 2.634 2.723 1.455 0 2.635-1.22 2.635-2.723S4.262 0 2.807 0zM12 0c-1.455 0-2.634 1.22-2.634 2.722 0 1.504 1.18 2.723 2.634 2.723 1.455 0 2.634-1.22 2.634-2.723S13.454 0 12 0zm9.193 0c-1.455 0-2.635 1.22-2.635 2.722 0 1.504 1.18 2.723 2.635 2.723 1.455 0 2.634-1.22 2.634-2.723S22.647 0 21.193 0zM2.807 9.277C1.353 9.277.173 10.497.173 12s1.18 2.722 2.634 2.722c1.455 0 2.635-1.219 2.635-2.722 0-1.504-1.18-2.723-2.635-2.723zm9.193 0c-1.455 0-2.634 1.22-2.634 2.723s1.18 2.722 2.634 2.722c1.455 0 2.634-1.219 2.634-2.722 0-1.504-1.18-2.723-2.634-2.723zm9.193 0c-1.455 0-2.635 1.22-2.635 2.723s1.18 2.722 2.635 2.722c1.455 0 2.634-1.219 2.634-2.722 0-1.504-1.18-2.723-2.634-2.723zM2.807 18.555c-1.454 0-2.634 1.22-2.634 2.722C.173 22.781 1.353 24 2.807 24c1.455 0 2.635-1.22 2.635-2.723s-1.18-2.722-2.635-2.722zm9.193 0c-1.455 0-2.634 1.22-2.634 2.722C9.366 22.781 10.546 24 12 24c1.455 0 2.634-1.22 2.634-2.723s-1.18-2.722-2.634-2.722zm9.193 0c-1.455 0-2.635 1.22-2.635 2.722 0 1.504 1.18 2.723 2.635 2.723 1.455 0 2.634-1.22 2.634-2.723s-1.18-2.722-2.634-2.722z' },
  { t: 'LIO-SAM', icon: 'M0.9 18a2.1 2.1 0 1 0 4.2 0a2.1 2.1 0 1 0 -4.2 0M6.9 14.5a2.1 2.1 0 1 0 4.2 0a2.1 2.1 0 1 0 -4.2 0M12.9 15.5a2.1 2.1 0 1 0 4.2 0a2.1 2.1 0 1 0 -4.2 0M18.9 11a2.1 2.1 0 1 0 4.2 0a2.1 2.1 0 1 0 -4.2 0M3.28 18.48L9.28 14.98L8.72 14.02L2.72 17.52zM8.91 15.04L14.91 16.04L15.09 14.96L9.09 13.96zM15.33 15.94L21.33 11.44L20.67 10.56L14.67 15.06zM7.6 5.5a1.4 1.4 0 1 0 2.8 0a1.4 1.4 0 1 0 -2.8 0M8.65 5.50L8.65 14.50L9.35 14.50L9.35 5.50zM8.70 5.68L14.70 15.68L15.30 15.32L9.30 5.32z' },
  { t: 'PyTorch', icon: 'M12.005 0L4.952 7.053a9.865 9.865 0 000 14.022 9.866 9.866 0 0014.022 0c3.984-3.9 3.986-10.205.085-14.023l-1.744 1.743c2.904 2.905 2.904 7.634 0 10.538s-7.634 2.904-10.538 0-2.904-7.634 0-10.538l4.647-4.646.582-.665zm3.568 3.899a1.327 1.327 0 00-1.327 1.327 1.327 1.327 0 001.327 1.328A1.327 1.327 0 0016.9 5.226 1.327 1.327 0 0015.573 3.9z' },
  { t: 'gsplat', box: '0 0 130 78', icon: 'M10.5 0L49.25 0.25L50.25 4.5L49.75 5L43.75 5L43.75 6L52.25 25.75L54.25 26.75L86.25 31.25L88 32L88.75 34L88.5 45.25L87.25 45.5L82.25 44.25L8 44.25L4.25 45L3.75 44.5L4 31L6 28.5L12.75 23.75L14.5 21.5L14.5 5L9.25 4.75L9 1.25L9.25 0.5zM27 7.5L25.75 8.75L26 38.25L26.75 38.75L43.5 38.5L46.75 29L47 25.75L40.75 8L40 7.5zM69.25 12.5L72.75 12.5L72.75 14.5L75 15.25L75 27.5L67.25 26.5L67.25 15.25L69.25 14.75zM118 30.25L118.25 33.5L116 37.75L116 40.5L119.25 50.5L123.25 67.25L125 69.5L129.25 72.5L129.5 78L108.75 71L108.25 70.5L108.25 62.75L106.75 62.5L91 62L90.5 66L88.75 69L87 70.5L83.25 71.75L8.25 71.75L5.75 71.25L3 69.75L1.5 68L0.5 65.5L0 62.5L0.5 54L1.75 51.5L3.5 49.75L6.75 48.25L82.5 48L86.75 49.25L89.5 52.25L90.25 52.25L107.75 44L108.25 43L108.5 38.5L109.25 37zM107.75 47.75L91.25 55.25L91 58.75L108.25 59.25L108.25 47.75zM12.25 51.75L9.25 52.75L6.25 55.5L5 58.75L5 61L6 64L8.25 66.5L11.75 68L15.5 68L18.5 66.75L20.75 64.5L22 61.5L22 58.25L21 55.75L19 53.5L16 52zM76.25 51.75L73 53L71 54.75L69.5 57.75L69.25 61L70.25 64L72.75 66.75L75.75 68L79.25 68L82.25 66.75L84.25 64.75L85.5 62.25L85.75 58.75L84.5 55.5L82.75 53.5L80 52zM12.25 56L15 56L16.25 56.75L17.5 58.5L17.5 61.25L15.25 63.75L12 63.75L9.75 61.75L9.5 58.75L10 57.75zM76.25 56L78.75 56L80.25 56.75L81.25 58L81.5 61.25L79.25 63.75L75.75 63.75L73.75 61.75L73.5 58.75L74.25 57.25zM28.5 59L27.5 59.5L26.5 61L26.5 64.75L27.25 66.25L28.5 67L62.5 67L64.25 66L64.75 64.25L64.5 60.5L63 59z' },
  { t: 'Mask R-CNN', icon: 'M6.915 4.03c-1.968 0-3.683 1.28-4.871 3.113C.704 9.208 0 11.883 0 14.449c0 .706.07 1.369.21 1.973a6.624 6.624 0 0 0 .265.86 5.297 5.297 0 0 0 .371.761c.696 1.159 1.818 1.927 3.593 1.927 1.497 0 2.633-.671 3.965-2.444.76-1.012 1.144-1.626 2.663-4.32l.756-1.339.186-.325c.061.1.121.196.183.3l2.152 3.595c.724 1.21 1.665 2.556 2.47 3.314 1.046.987 1.992 1.22 3.06 1.22 1.075 0 1.876-.355 2.455-.843a3.743 3.743 0 0 0 .81-.973c.542-.939.861-2.127.861-3.745 0-2.72-.681-5.357-2.084-7.45-1.282-1.912-2.957-2.93-4.716-2.93-1.047 0-2.088.467-3.053 1.308-.652.57-1.257 1.29-1.82 2.05-.69-.875-1.335-1.547-1.958-2.056-1.182-.966-2.315-1.303-3.454-1.303zm10.16 2.053c1.147 0 2.188.758 2.992 1.999 1.132 1.748 1.647 4.195 1.647 6.4 0 1.548-.368 2.9-1.839 2.9-.58 0-1.027-.23-1.664-1.004-.496-.601-1.343-1.878-2.832-4.358l-.617-1.028a44.908 44.908 0 0 0-1.255-1.98c.07-.109.141-.224.211-.327 1.12-1.667 2.118-2.602 3.358-2.602zm-10.201.553c1.265 0 2.058.791 2.675 1.446.307.327.737.871 1.234 1.579l-1.02 1.566c-.757 1.163-1.882 3.017-2.837 4.338-1.191 1.649-1.81 1.817-2.486 1.817-.524 0-1.038-.237-1.383-.794-.263-.426-.464-1.13-.464-2.046 0-2.221.63-4.535 1.66-6.088.454-.687.964-1.226 1.533-1.533a2.264 2.264 0 0 1 1.088-.285z' },
  { t: 'OWLv2', icon: 'M12.48 10.92v3.28h7.84c-.24 1.84-.853 3.187-1.787 4.133-1.147 1.147-2.933 2.4-6.053 2.4-4.827 0-8.6-3.893-8.6-8.72s3.773-8.72 8.6-8.72c2.6 0 4.507 1.027 5.907 2.347l2.307-2.307C18.747 1.44 16.133 0 12.48 0 5.867 0 .307 5.387.307 12s5.56 12 12.173 12c3.573 0 6.267-1.173 8.373-3.36 2.16-2.16 2.84-5.213 2.84-7.667 0-.76-.053-1.467-.173-2.053H12.48z' },
  { t: 'TensorBoard', icon: 'M1.292 5.856L11.54 0v24l-4.095-2.378V7.603l-6.168 3.564.015-5.31zm21.43 5.311l-.014-5.31L12.46 0v24l4.095-2.378V14.87l3.092 1.788-.018-4.618-3.074-1.756V7.603l6.168 3.564z' },
  { t: 'Potree', icon: 'M10.3 2.6a1.7 1.7 0 1 0 3.4 0a1.7 1.7 0 1 0 -3.4 0M6.7 6.4a1.7 1.7 0 1 0 3.4 0a1.7 1.7 0 1 0 -3.4 0M13.9 6.4a1.7 1.7 0 1 0 3.4 0a1.7 1.7 0 1 0 -3.4 0M3.3 10.6a1.7 1.7 0 1 0 3.4 0a1.7 1.7 0 1 0 -3.4 0M10.3 10.2a1.7 1.7 0 1 0 3.4 0a1.7 1.7 0 1 0 -3.4 0M17.3 10.6a1.7 1.7 0 1 0 3.4 0a1.7 1.7 0 1 0 -3.4 0M6.7 14.2a1.7 1.7 0 1 0 3.4 0a1.7 1.7 0 1 0 -3.4 0M13.9 14.2a1.7 1.7 0 1 0 3.4 0a1.7 1.7 0 1 0 -3.4 0M10.5 18a1.5 1.5 0 1 0 3 0a1.5 1.5 0 1 0 -3 0M10.5 22a1.5 1.5 0 1 0 3 0a1.5 1.5 0 1 0 -3 0' },
  { t: 'Spark', box: '0 0 55 77', icon: 'M0.364746 41.3045H54.1078L52.0792 48.4476C34.7792 48.5904 31.004 69.8796 47.6276 71.7945C47.6276 71.7945 47.6276 71.7945 46.6639 76.3802L8.31542 76.4032L8.31542 67.6169C8.31542 67.6169 22.9457 67.2167 20.3691 59.6814C17.7925 52.146 5.23803 57.1973 0.364746 41.3045Z M28.0834 0.204662C45.5362 10.0241 33.3218 22.3397 38.5056 24.9169C43.6894 27.4941 43.9288 17.8826 43.9288 17.8826C47.6245 24.2738 48.8106 30.0871 45.4387 37.6978H14.4434C10.7441 32.0044 13.7014 22.8095 20.77 17.7636C29.2993 11.5575 32.6131 7.60866 28.0834 0.204662Z' },
  { t: 'Three.js', icon: 'M.38 0a.268.268 0 0 0-.256.332l2.894 11.716a.268.268 0 0 0 .01.04l2.89 11.708a.268.268 0 0 0 .447.128L23.802 7.15a.268.268 0 0 0-.112-.45l-5.784-1.667a.268.268 0 0 0-.123-.035L6.38 1.715a.268.268 0 0 0-.144-.04L.456.01A.268.268 0 0 0 .38 0zm.374.654L5.71 2.08 1.99 5.664zM6.61 2.34l4.864 1.4-3.65 3.515zm-.522.12l1.217 4.926-4.877-1.4zm6.28 1.538l4.878 1.404-3.662 3.53zm-.52.13l1.208 4.9-4.853-1.392zm6.3 1.534l4.947 1.424-3.715 3.574zm-.524.12l1.215 4.926-4.876-1.398zm-15.432.696l4.964 1.424-3.726 3.586zM8.047 8.15l4.877 1.4-3.66 3.527zm-.518.137l1.236 5.017-4.963-1.432zm6.274 1.535l4.965 1.425-3.73 3.586zm-.52.127l1.235 5.012-4.958-1.43zm-9.63 2.438l4.873 1.406-3.656 3.523zm5.854 1.687l4.863 1.403-3.648 3.51zm-.54.04l1.214 4.927-4.875-1.4zm-3.896 4.02l5.037 1.442-3.782 3.638z' },
  { t: 'PySide6', icon: 'M21.693 3.162H3.33L0 6.49v14.348h20.671L24 17.51V3.162zM12.785 18.4l-1.562.728-1.35-2.217c-.196.057-.499.09-.924.09-1.579 0-2.683-.425-3.305-1.276-.622-.85-.932-2.2-.932-4.033 0-1.84.319-3.206.949-4.098.63-.892 1.726-1.341 3.288-1.341 1.562 0 2.658.441 3.28 1.333.63.883.94 2.25.94 4.098 0 1.219-.13 2.2-.384 2.945-.261.752-.679 1.325-1.268 1.718zm4.736-1.587c-.858 0-1.447-.196-1.766-.59-.32-.392-.483-1.136-.483-2.232v-3.534H14.11V9.051h1.162V6.843h1.644V9.05h2.094v1.415h-2.094v3.346c0 .622.05 1.03.14 1.227.09.204.326.303.695.303l1.243-.05.073 1.326c-.67.13-1.186.196-1.546.196zm-8.58-9.08c-.95 0-1.604.311-1.963.94-.352.63-.532 1.629-.532 3.011 0 1.374.172 2.364.515 2.953.344.589 1.006.892 1.98.892.973 0 1.628-.295 1.971-.876.335-.58.507-1.57.507-2.953 0-1.39-.172-2.396-.523-3.026-.352-.63-1.006-.94-1.955-.94Z' },
  { t: 'Python', icon: 'M11.858 0c-.978.005-1.913.088-2.736.234C6.7.662 6.26 1.558 6.26 3.21v2.182h5.725v.727H4.111c-1.664 0-3.121 1-3.577 2.903-.526 2.181-.549 3.542 0 5.82.407 1.694 1.379 2.902 3.043 2.902h1.969v-2.616c0-1.89 1.635-3.557 3.576-3.557h5.72c1.591 0 2.862-1.31 2.862-2.91v-5.45c0-1.553-1.309-2.718-2.863-2.977A18 18 0 0 0 11.858 0M8.762 1.755c.591 0 1.074.491 1.074 1.095 0 .601-.483 1.087-1.074 1.087A1.08 1.08 0 0 1 7.688 2.85c0-.604.48-1.095 1.074-1.095m9.656 4.364v2.543c0 1.971-1.671 3.63-3.577 3.63H9.122c-1.566 0-2.862 1.34-2.862 2.91v5.452c0 1.551 1.349 2.464 2.862 2.91 1.813.532 3.55.628 5.72 0 1.44-.418 2.862-1.258 2.862-2.91V18.47h-5.719v-.727h8.582c1.664 0 2.284-1.16 2.862-2.903.598-1.793.573-3.518 0-5.819-.41-1.656-1.196-2.903-2.862-2.903zm-3.216 13.807a1.08 1.08 0 0 1 1.074 1.088c0 .604-.48 1.094-1.074 1.094-.592 0-1.075-.49-1.075-1.094 0-.601.483-1.088 1.075-1.088' },
  { t: 'WebGL', icon: 'M3.489 10.164c-.565.548-.885 1.172-.885 1.835 0 2.167 3.415 3.921 7.631 3.921 2.339 0 4.437-.484 5.837-1.335-1.533 1.426-4.265 2.43-7.385 2.43C3.89 17.015 0 14.769 0 11.999s3.89-5.014 8.689-5.014c3.131.002 5.872 1.009 7.398 2.444-1.399-.856-3.504-1.351-5.852-1.351-2.506 0-4.73.621-6.121 1.579l.785 3.395.971-3.481h.737l.971 3.481.805-3.481h.805L7.953 14.11h-.717l-.991-3.566L5.24 14.11h-.714zm19.839 3.48h-.162v.424h-.142v-.424h-.164v-.122h.468zm.064-.122h.209l.095.364.096-.364H24v.546h-.133v-.415h-.002l-.113.415h-.109l-.115-.415h-.003v.415h-.133zm-5.699.515c-.2.084-.399.126-.601.126-.319 0-.608-.055-.863-.166q-.3825-.1665-.645-.459c-.175-.195-.311-.424-.404-.688-.093-.263-.14-.547-.14-.851 0-.313.047-.601.14-.869.093-.269.226-.502.402-.699.175-.2.39-.355.645-.468s.541-.171.863-.171c.215 0 .421.034.621.098.199.064.381.16.543.284s.295.279.399.463.169.395.193.632h-.874c-.055-.233-.159-.408-.315-.525-.155-.118-.343-.176-.567-.176-.207 0-.382.04-.526.12s-.262.187-.35.322a1.41 1.41 0 0 0-.196.459c-.039.171-.062.348-.062.532 0 .175.02.346.062.512.04.167.107.315.196.448.088.133.206.24.35.32s.319.119.526.119c.303 0 .539-.077.705-.23s.262-.375.29-.668h-.922v-.689h1.75v2.255h-.584l-.093-.472c-.162.21-.344.357-.543.441m2.708-4.14v3.395h2.033v.774h-2.949V9.897zm-9.204 1.585c.109.151.191.337.251.557.053.21.08.452.08.716v.047H9.372c.011.41.164.876.807.876.45 0 .703-.344.719-.537l.002-.042h.592l-.007.051c-.008.075-.051.222-.135.377-.049.086-.104.166-.166.239a1.3 1.3 0 0 1-.248.218c-.071.046-.158.1-.287.139-.148.047-.326.069-.543.069-.415 0-.763-.151-1.007-.434a1.43 1.43 0 0 1-.266-.482c-.06-.182-.091-.386-.091-.601 0-.485.12-.896.348-1.186.125-.158.278-.28.457-.362.191-.086.41-.131.654-.131.218 0 .413.043.581.127.165.082.304.202.415.359m-1.064.047c-.402 0-.741.357-.765.785h1.543c-.046-.528-.302-.785-.778-.785m4.373.388c.058.182.086.381.084.588 0 .19-.022.385-.064.563-.049.206-.122.39-.22.545-.11.178-.252.318-.419.415-.186.109-.408.164-.654.164-.228 0-.426-.057-.585-.173a.89.89 0 0 1-.198-.193v.282h-.561V9.983h.59v1.393c.093-.111.202-.2.324-.262.146-.078.313-.118.497-.12.199 0 .383.04.547.118.158.075.295.184.408.324.109.135.193.297.251.481m-.53.67c0-.2-.013-.459-.111-.672-.12-.26-.335-.384-.654-.384-.3 0-.506.135-.628.417-.084.195-.126.452-.126.785 0 .696.412.942.765.942.244 0 .435-.102.565-.303.125-.191.189-.462.189-.785' },
  { t: 'NVIDIA CUDA', icon: 'M8.948 8.798v-1.43a6.7 6.7 0 0 1 .424-.018c3.922-.124 6.493 3.374 6.493 3.374s-2.774 3.851-5.75 3.851c-.398 0-.787-.062-1.158-.185v-4.346c1.528.185 1.837.857 2.747 2.385l2.04-1.714s-1.492-1.952-4-1.952a6.016 6.016 0 0 0-.796.035m0-4.735v2.138l.424-.027c5.45-.185 9.01 4.47 9.01 4.47s-4.08 4.964-8.33 4.964c-.37 0-.733-.035-1.095-.097v1.325c.3.035.61.062.91.062 3.957 0 6.82-2.023 9.593-4.408.459.371 2.34 1.263 2.73 1.652-2.633 2.208-8.772 3.984-12.253 3.984-.335 0-.653-.018-.971-.053v1.864H24V4.063zm0 10.326v1.131c-3.657-.654-4.673-4.46-4.673-4.46s1.758-1.944 4.673-2.262v1.237H8.94c-1.528-.186-2.73 1.245-2.73 1.245s.68 2.412 2.739 3.11M2.456 10.9s2.164-3.197 6.5-3.533V6.201C4.153 6.59 0 10.653 0 10.653s2.35 6.802 8.948 7.42v-1.237c-4.84-.6-6.492-5.936-6.492-5.936z' },
  { t: 'Hugging Face', icon: 'M12.025 1.13c-5.77 0-10.449 4.647-10.449 10.378 0 1.112.178 2.181.503 3.185.064-.222.203-.444.416-.577a.96.96 0 0 1 .524-.15c.293 0 .584.124.84.284.278.173.48.408.71.694.226.282.458.611.684.951v-.014c.017-.324.106-.622.264-.874s.403-.487.762-.543c.3-.047.596.06.787.203s.31.313.4.467c.15.257.212.468.233.542.01.026.653 1.552 1.657 2.54.616.605 1.01 1.223 1.082 1.912.055.537-.096 1.059-.38 1.572.637.121 1.294.187 1.967.187.657 0 1.298-.063 1.921-.178-.287-.517-.44-1.041-.384-1.581.07-.69.465-1.307 1.081-1.913 1.004-.987 1.647-2.513 1.657-2.539.021-.074.083-.285.233-.542.09-.154.208-.323.4-.467a1.08 1.08 0 0 1 .787-.203c.359.056.604.29.762.543s.247.55.265.874v.015c.225-.34.457-.67.683-.952.23-.286.432-.52.71-.694.257-.16.547-.284.84-.285a.97.97 0 0 1 .524.151c.228.143.373.388.43.625l.006.04a10.3 10.3 0 0 0 .534-3.273c0-5.731-4.678-10.378-10.449-10.378M8.327 6.583a1.5 1.5 0 0 1 .713.174 1.487 1.487 0 0 1 .617 2.013c-.183.343-.762-.214-1.102-.094-.38.134-.532.914-.917.71a1.487 1.487 0 0 1 .69-2.803m7.486 0a1.487 1.487 0 0 1 .689 2.803c-.385.204-.536-.576-.916-.71-.34-.12-.92.437-1.103.094a1.487 1.487 0 0 1 .617-2.013 1.5 1.5 0 0 1 .713-.174m-10.68 1.55a.96.96 0 1 1 0 1.921.96.96 0 0 1 0-1.92m13.838 0a.96.96 0 1 1 0 1.92.96.96 0 0 1 0-1.92M8.489 11.458c.588.01 1.965 1.157 3.572 1.164 1.607-.007 2.984-1.155 3.572-1.164.196-.003.305.12.305.454 0 .886-.424 2.328-1.563 3.202-.22-.756-1.396-1.366-1.63-1.32q-.011.001-.02.006l-.044.026-.01.008-.03.024q-.018.017-.035.036l-.032.04a1 1 0 0 0-.058.09l-.014.025q-.049.088-.11.19a1 1 0 0 1-.083.116 1.2 1.2 0 0 1-.173.18q-.035.029-.075.058a1.3 1.3 0 0 1-.251-.243 1 1 0 0 1-.076-.107c-.124-.193-.177-.363-.337-.444-.034-.016-.104-.008-.2.022q-.094.03-.216.087-.06.028-.125.063l-.13.074q-.067.04-.136.086a3 3 0 0 0-.135.096 3 3 0 0 0-.26.219 2 2 0 0 0-.12.121 2 2 0 0 0-.106.128l-.002.002a2 2 0 0 0-.09.132l-.001.001a1.2 1.2 0 0 0-.105.212q-.013.036-.024.073c-1.139-.875-1.563-2.317-1.563-3.203 0-.334.109-.457.305-.454m.836 10.354c.824-1.19.766-2.082-.365-3.194-1.13-1.112-1.789-2.738-1.789-2.738s-.246-.945-.806-.858-.97 1.499.202 2.362c1.173.864-.233 1.45-.685.64-.45-.812-1.683-2.896-2.322-3.295s-1.089-.175-.938.647 2.822 2.813 2.562 3.244-1.176-.506-1.176-.506-2.866-2.567-3.49-1.898.473 1.23 2.037 2.16c1.564.932 1.686 1.178 1.464 1.53s-3.675-2.511-4-1.297c-.323 1.214 3.524 1.567 3.287 2.405-.238.839-2.71-1.587-3.216-.642-.506.946 3.49 2.056 3.522 2.064 1.29.33 4.568 1.028 5.713-.624m5.349 0c-.824-1.19-.766-2.082.365-3.194 1.13-1.112 1.789-2.738 1.789-2.738s.246-.945.806-.858.97 1.499-.202 2.362c-1.173.864.233 1.45.685.64.451-.812 1.683-2.896 2.322-3.295s1.089-.175.938.647-2.822 2.813-2.562 3.244 1.176-.506 1.176-.506 2.866-2.567 3.49-1.898-.473 1.23-2.037 2.16c-1.564.932-1.686 1.178-1.464 1.53s3.675-2.511 4-1.297c.323 1.214-3.524 1.567-3.287 2.405.238.839 2.71-1.587 3.216-.642.506.946-3.49 2.056-3.522 2.064-1.29.33-4.568 1.028-5.713-.624' },
  { t: 'Autoware', box: '0 0 116.58 134.41', icon: 'M116.4,33.45 L58.11,0 L0,33.76 L0.18,100.96 L58.13,134.41 L116.58,100.66 Z M58.13,5.94 L111.11,95.26 L58.11,61.95 L6.06,95.18 Z M58.13,66.69 L109.75,99.13 L7.42,99.05 Z M59.3,5.29 L112.41,35.77 L112.56,95.1 Z M58.13,4.62 L58.13,4.62 L58.13,4.62 Z M56.96,5.3 L4.16,95.78 L4.01,36.06 Z M58.12,129.79 L7.21,100.38 L108.95,100.46 Z' },
];

export const LINKS = [
  { k: 'YouTube', t: 'R1 and R5, the full route', d: 'The first and the final splat side by side, from start to end.', href: 'https://youtu.be/fzEkvfGbWLY' },
  { k: 'GitHub', t: 'Splat pipeline and app', d: 'Training, evaluation, the browser viewer and the desktop app.', href: 'https://github.com/ASAS-Labs/Gaussian-Splatting' },
  { k: 'GitHub', t: 'Coloured map and viewer', d: 'Calibration, colouring, people removal and the map website.', href: 'https://github.com/ASAS-Labs/Hudson-River-Mapping' },
  { k: 'Hugging Face', t: 'The splat model', d: 'All 19 sections, free to download.', href: 'https://huggingface.co/datasets/ASASLab/hudson-esplanade-splats' },
  { k: 'Hugging Face', t: 'The coloured point cloud', d: 'The same data the map website shows.', href: 'https://huggingface.co/datasets/ASASLab/hudson-esplanade-pointcloud' },
  { k: 'Hugging Face', t: 'Training logs', d: '47 runs that open in TensorBoard.', href: 'https://huggingface.co/datasets/ASASLab/hudson-esplanade-tensorboard' },
  { k: 'Hugging Face', t: 'Figure gallery', d: 'Every graph from the experiments.', href: 'https://huggingface.co/spaces/ASASLab/hudson-esplanade-figures' },
];
export const QUICK = { SPLAT, MAP };
