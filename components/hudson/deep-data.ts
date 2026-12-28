import { PAGES } from '@/components/gokart/fan';
import { APP_LINKS, DOCS, QUICK, V } from './data';
import type { Pick } from './picker';

export const BASE = '/work/asas-labs/hudson-river';
export const D = `${V}/deep`;

export interface Go {
  k: string;
  t: string;
  d: string;
  href: string;
}

export interface DeepPage {
  slug: string;
  href: string;
  rail: string;
  /** chapter of the main page this one belongs to */
  chapter: string;
  title: string;
  line: string;
  /** one line for the cards */
  card: string;
  /** the numbers under the headline */
  stats: { value: string; label: string }[];
  hero: string;
  scenes: Pick[];
  /** the page of the documentation on the same subject: its link, a sentence about it, and pictures of it (the third one lies on top) */
  guide: { href: string; d: string; pics: string[] };
  end: { t: string; d: string; links: Go[] };
  /** the technical work, one plain sentence each */
  work: { t: string; d: string }[];
  /** names from TOOLS in data.ts */
  tools: string[];
}

const page = (p: Omit<DeepPage, 'href' | 'hero'>): DeepPage => ({ ...p, href: `${BASE}/${p.slug}`, hero: `${D}/h-${p.slug}` });

export const DEEP: DeepPage[] = [
  page({
    slug: 'lidar-map',
    guide: { href: `${DOCS}builders/trajectory.html`, d: 'Every setting I changed, and why.', pics: [`${PAGES}/g-trajectory-1.jpg`, `${PAGES}/g-trajectory-2.jpg`, `${PAGES}/g-trajectory-0.jpg`, `${PAGES}/g-home-1.jpg`] },
    rail: 'LiDAR map',
    chapter: 'lidar',
    title: 'Building the LiDAR map',
    line: 'The first map sank into the ground. This is how I got it level, and how I took out the people who walked through it.',
    card: 'A map that sank 22 feet, and the GPS nobody was listening to.',
    stats: [
      { value: '12 ft', label: 'From GPS at the end of the path. It was 5,095 feet without the fix' },
      { value: '4 settings', label: 'Kept the GPS out of the map, until I found and changed them' },
      { value: '11%', label: 'Of the points in one pass removed as people and other moving things' },
      { value: '34.1 M', label: 'Points in the finished map, from both passes' },
    ],
    scenes: [
      {
        clip: 'route',
        k: 'The drive',
        t: 'It starts with one long drive along the river.',
        d: 'A LiDAR on the kart measures the distance to everything around it, ten times a second. On the right is the same path from above, sped up.',
        big: { v: '0.7 miles', l: 'in one pass' },
      },
      {
        clip: 'sink',
        k: 'The problem',
        t: 'My first map was sinking.',
        d: 'Each scan is lined up with the ones before it, so small errors add up. The kart never came back to a place it had already mapped, so nothing corrected them.',
      },
      {
        clip: 'gps',
        k: 'The decision',
        t: 'I made the software listen to the GPS.',
        d: 'The GPS was recording all along, but four settings kept it out of the map. With them changed, the end of the map moved from almost a mile away to 12 feet.',
        n: 'The GPS itself is only good to several feet.',
      },
      {
        clip: 'ghost',
        k: 'The moving things',
        t: 'Then I took out what was only passing by.',
        d: 'If a later scan sees straight past a point, that point was a person or a bike, and it goes.',
        big: { v: '11%', l: 'of the points in one pass were removed' },
      },
      {
        clip: 'flyover',
        k: 'The result',
        t: 'A level map of the whole path.',
        d: 'Both passes joined together. It loads in Autoware, the software that drives the go-kart. Purple is low, yellow is high.',
        big: { v: '34.1 M', l: 'points, 19 August' },
      },
    ],
    end: {
      t: 'This map gave everything after it a place to stand.',
      d: 'The colours and the splat both use the path the kart drove in this map. RTK GPS would be the next step. It would bring the position from several feet down to about an inch.',
      links: [
        { k: 'GitHub', t: 'See the code', d: 'The whole pipeline, open source.', href: 'https://github.com/ASAS-Labs/Gaussian-Splatting' },
      ],
    },
    work: [
      { t: 'Mapping with LiDAR and motion', d: 'LIO-SAM lines up every laser scan with the help of a motion sensor. I set it up for our 128-beam LiDAR.' },
      { t: 'GPS inside the map', d: 'GPS positions go into the map while it is being built, so they pull it back when it drifts.' },
      { t: 'Straightening each scan', d: 'The kart moves while the laser spins. Every scan is corrected for that movement first.' },
      { t: 'Removing ghosts', d: 'Points that later scans can see through are taken out.' },
      { t: 'Joining two passes', d: 'The drive there and the drive back were lined up and joined into one map.' },
      { t: 'Made for the go-kart', d: 'The map is saved with real-world coordinates, in the format Autoware reads.' },
    ],
    tools: ['ROS 2', 'LIO-SAM', 'Autoware', 'Python'],
  }),
  page({
    slug: 'colour-and-people',
    guide: { href: `${DOCS}builders/cleaning.html`, d: 'How the people were removed, with every number.', pics: [`${PAGES}/g-cleaning-2.jpg`, `${PAGES}/g-cleaning-1.jpg`, `${PAGES}/g-cleaning-0.jpg`, `${PAGES}/g-home-1.jpg`] },
    rail: 'Colour and people',
    chapter: 'colour',
    title: 'Colour in, people out',
    line: 'Every laser point got its colour from a photo. Then I had to remove a park full of people, and one robot dog.',
    card: 'Matching the camera to the LiDAR, and removing a crowd and a robot dog.',
    stats: [
      { value: '72.7 M', label: 'Points in the final map, each with its colour from a photo' },
      { value: '17,763', label: 'Photos searched for people, bikes, dogs and boats' },
      { value: '8.6%', label: 'Of the points left out as moving things' },
      { value: '0', label: 'Printed targets needed to match the camera to the LiDAR' },
    ],
    scenes: [
      {
        clip: 'match',
        k: 'The problem',
        t: 'Nobody had measured where the camera sat.',
        d: 'I worked it out from the recording itself, by sliding the LiDAR over the photo until the edges of both lined up.',
        n: 'The sliding is re-created for this page. I checked the final fit by eye.',
        big: { v: '8°', l: 'of tilt to correct, and a 7 inch offset' },
      },
      {
        clip: 'tint',
        k: 'Colour',
        t: 'Now every point can take the colour of its pixel.',
        d: 'First you see only the shape, coloured by height. Then the line brings in the real colours.',
      },
      {
        clip: 'crowd',
        k: 'The crowd',
        t: 'Everyone who walked past was in the map too.',
        d: 'It was a busy summer day. The purple smear on the right is one person.',
        n: 'I blurred the people in the camera picture for privacy.',
      },
      {
        clip: 'fail',
        k: 'First try',
        t: 'My first filter did not work.',
        d: 'The idea was that a wall is seen many times and a person only briefly. But people kept walking through the same spots, so it removed as much of the park as of the people.',
      },
      {
        clip: 'clean',
        cap: 'Left: the first coloured map. Right: after cleaning.',
        k: 'What worked',
        t: 'I looked for the people in the photos instead.',
        d: 'A detector finds people, bikes, dogs, boats and more in every photo, and I leave their points out. What stays must also be seen from three places.',
        big: { v: '8.6%', l: 'of the points left out as moving things' },
      },
      {
        clip: 'dog',
        k: 'The robot dog',
        t: 'One walker the detector kept missing.',
        d: 'A robot dog walked with the kart. For the splat I added a second detector, one that you can ask for “a robot dog” in words.',
        n: 'A few traces of the dog are still in the maps.',
        big: { v: '592', l: 'of 2,281 photos where it was found and hidden' },
      },
      {
        clip: 'late',
        k: 'Found later',
        t: 'The camera’s clock was a little late.',
        d: 'I found this after the release. It is a small shift, but it softens fine details. The published maps do not have this fix yet.',
      },
    ],
    end: {
      t: '72.7 million coloured points, open to anyone.',
      d: 'The finished map runs in a browser, and the data is free to download.',
      links: [
        { k: 'Try it', t: 'Open the coloured map', d: 'It runs in your browser.', href: QUICK.MAP },
        { k: 'GitHub', t: 'See the code', d: 'Colouring, people removal and the map website.', href: 'https://github.com/ASAS-Labs/Hudson-River-Mapping' },
      ],
    },
    work: [
      { t: 'Camera to LiDAR calibration', d: 'I found the camera’s position and tilt from edges both sensors can see. No printed target was needed.' },
      { t: 'Colouring the points', d: 'Each point takes its colour from the nearest and most central photo of it, not from an average.' },
      { t: 'Finding people', d: 'Mask R-CNN outlines people, bikes, dogs and boats in every photo.' },
      { t: 'Searching with words', d: 'OWLv2 finds things you describe in words. That is how I caught the robot dog.' },
      { t: 'The three-place rule', d: 'A point stays only if it was seen from three different places along the path.' },
      { t: 'Measuring the camera delay', d: 'I tested small time shifts until photo and LiDAR agreed best. The camera was almost a tenth of a second late.' },
    ],
    tools: ['Python', 'PyTorch', 'Mask R-CNN', 'OWLv2', 'ROS 2'],
  }),
  page({
    slug: 'training-the-splat',
    guide: { href: `${DOCS}builders/training.html`, d: 'How to train a splat like this one.', pics: [`${PAGES}/g-training-2.jpg`, `${PAGES}/g-training-1.jpg`, `${PAGES}/g-training-0.jpg`, `${PAGES}/g-home-1.jpg`] },
    rail: 'Training the splat',
    chapter: 'splat',
    title: 'Training the splat',
    line: 'It took five versions. This is what each one taught me, and how the last one finished.',
    card: 'Five versions, a memory crash and a grading mistake on the way to R5.',
    stats: [
      { value: '23–28%', label: 'More fine detail on unseen photos, in tests with three features I found switched off' },
      { value: '22% → 4%', label: 'Splats stretched into needles, from version R3 to R5' },
      { value: '91', label: 'Test runs to find out what limits the quality' },
      { value: '385', label: 'Photos kept out of training and used only for grading' },
    ],
    scenes: [
      {
        clip: 'splat',
        name: 'One splat',
        k: 'What a splat is',
        t: 'A splat is one small, soft shape.',
        d: 'It has a place, a size, a direction and a colour, and you can see through it. With enough of them on top of each other, you get a picture.',
        n: 'Drawn for this page, from one real view of the final map.',
      },
      {
        clip: 'grow',
        cap: 'First the coloured points, then the splats.',
        k: 'The start',
        t: 'I started them from the laser points.',
        d: 'Training then moves, stretches and colours millions of them, until they look like the real photos.',
        big: { v: '2,281', l: 'photos, about one every 20 inches' },
      },
      {
        clip: 'first',
        name: 'R1',
        k: 'R1 · First full map',
        t: 'You recognise the path, but the details are smeared.',
        d: 'Look at the railing and the stone on the left. The next three versions each tried one idea to fix that, on a single section.',
      },
      {
        clip: 'more',
        cap: 'Left: R1. Right: R2, with 38% more splats.',
        name: 'R2',
        k: 'R2 · More splats',
        t: '38% more splats made almost no difference.',
        d: 'The LiDAR had already put enough of them in the right places.',
      },
      {
        clip: 'needles',
        cap: 'Left: R1. Right: R3, with 3× the training.',
        name: 'R3',
        k: 'R3 · More training',
        t: 'Sharper, but some splats turned into needles.',
        d: 'Long thin needles match the training photos well and look wrong from anywhere else.',
        big: { v: '22%', l: 'of the splats in R3 were needles' },
      },
      {
        clip: 'hole',
        cap: 'Left: R3. Right: R4, with a size limit.',
        name: 'R4',
        k: 'R4 · A size limit and a reset',
        t: 'This one tore a hole in the fence.',
        d: 'Half of the orange PIER 25 sign went with it. For the last version I kept the size limit, dropped the reset and added a limit on shape.',
      },
      {
        clip: 'exam',
        k: 'A mistake',
        t: 'I was grading it on photos it had already seen.',
        d: 'That makes any version look better than it is. For the last version I kept 385 photos out of the training and graded it on those.',
      },
      {
        clip: 'switches',
        name: 'In the code',
        k: 'Hidden in the code',
        t: 'Three useful features were switched off.',
        d: 'Nothing was running them, and nothing said so. I turned them on and measured what they did.',
        n: 'Measured in tests on single sections. The first feature brought most of the gain.',
      },
      {
        clip: 'crash',
        name: 'R5, first try',
        k: 'R5 · First attempt',
        t: 'Then it ran out of memory in the evening.',
        d: 'The longer it trained, the bigger the model got. I made the growth stop at a fixed step, and started again.',
      },
      {
        clip: 'sections',
        name: 'R5, long run',
        k: 'R5 · The long run',
        t: 'It trained through the whole weekend.',
        d: 'The full path does not fit on one graphics card, so it is 19 sections, trained one after another and joined at the end.',
      },
      {
        clip: 'final',
        cap: 'Three places, first in R1 and then in R5.',
        name: 'R5, the result',
        k: 'R5 · The result',
        t: 'The same places, before and after.',
        d: 'R1 first, then R5, from the same viewpoints and the same recording.',
        big: { v: '56.4 M', l: 'splats in the final model' },
      },
    ],
    end: {
      t: 'It is best near the path, looking forward.',
      d: 'The camera only faced one way, so the view gets worse as you turn to the side. The next version should have cameras on the sides, and two fixes I found after this one was trained.',
      links: [
        { k: 'Try it', t: 'Walk through the splat', d: 'It runs in your browser.', href: QUICK.SPLAT },
        { k: 'Hugging Face', t: 'Open the training logs', d: 'The curves of 47 runs.', href: 'https://huggingface.co/datasets/ASASLab/hudson-esplanade-tensorboard' },
        { k: 'GitHub', t: 'See the code', d: 'The whole pipeline, open source.', href: 'https://github.com/ASAS-Labs/Gaussian-Splatting' },
      ],
    },
    work: [
      { t: 'Starting from the LiDAR', d: 'Each splat starts as a thin disc lying on a surface the laser measured, instead of at a random place.' },
      { t: 'Correcting every photo', d: 'Training also corrects the camera position and the brightness of each photo.' },
      { t: 'LiDAR as a ruler', d: 'The measured distances keep the splats at the right depth. Sky and water are left out.' },
      { t: 'Splitting the map', d: '19 sections of 200 feet, each with some overlap, so the joins line up.' },
      { t: 'Controlling the shapes', d: 'Limits on size and shape stop splats from turning into needles.' },
      { t: 'A fair test', d: '385 photos were never used for training, only for grading.' },
      { t: '91 test runs', d: 'I repeated tests with different random starts and on other sections, to see if a gain was real.' },
      { t: 'A silent GPU bug', d: 'I traced lost quality to a step PyTorch gets wrong on the graphics card, without any warning. The fix is for the next version.' },
    ],
    tools: ['PyTorch', 'gsplat', 'NVIDIA CUDA', 'TensorBoard', 'Python'],
  }),
  page({
    slug: 'viewer-and-app',
    guide: { href: `${DOCS}builders/browser.html`, d: 'How the splat gets into the browser.', pics: [`${PAGES}/g-browser-2.jpg`, `${PAGES}/g-browser-1.jpg`, `${PAGES}/g-browser-0.jpg`, `${PAGES}/g-app-1.jpg`] },
    rail: 'Viewer and app',
    chapter: 'use',
    title: 'The viewer and the app',
    line: 'A map only my computer could open would not help anyone. So it runs in a browser, and the next person can make their own.',
    card: 'Millions of splats in a browser, and an app that survives being killed.',
    stats: [
      { value: '90×', label: 'Faster drawing in the browser on my computer, after moving it to the graphics card' },
      { value: '52 fps', label: 'With 9.3 million splats loaded at once' },
      { value: '3 ft → 1 in', label: 'Rounding of positions at the far end of the path, before and after the fix' },
      { value: 'Within 13%', label: 'How close the app’s time estimates came in finished test runs' },
    ],
    scenes: [
      {
        clip: 'points',
        name: 'The map',
        k: 'In the browser',
        t: 'The coloured map opens with one link.',
        d: 'There is nothing to install. It loads only the part you are looking at, so it also works on a laptop.',
        big: { v: '72.7 M', l: 'points, all online' },
      },
      {
        clip: 'walk',
        name: 'The splat',
        k: 'In the browser',
        t: 'The splat does too.',
        d: 'It loads section by section as you move along the path.',
        n: 'Recorded from the public viewer, sped up.',
      },
      {
        clip: 'stripes',
        cap: 'Left: before the fix. Right: after it.',
        k: 'The problem',
        t: 'At first, the ground had dark stripes.',
        d: 'The viewer stores positions with little precision, and far along the path that was too little. I gave every section its own starting point, so the numbers stay small.',
        n: 'A real section of the map, with the viewer’s rounding simulated.',
      },
      {
        clip: 'race',
        k: 'The slow part',
        t: 'The graphics card was doing nothing.',
        d: 'The browser on my computer was drawing on the processor, and nothing warned me. I moved the drawing onto the graphics card.',
      },
      {
        clip: 'choose',
        name: 'The app',
        k: 'The app',
        t: 'Then I made an app, so others can do this too.',
        d: 'You drop in a recording and choose a map, a splat or both. It tells you how long it will take before you start.',
      },
      {
        clip: 'run',
        name: 'A run',
        k: 'The app',
        t: 'It runs every step by itself.',
        d: 'You can close the window and it keeps going. This short test took 1 minute and 7 seconds.',
        n: 'Tested on short pieces so far, not on the whole path. Sped up here.',
      },
      {
        clip: 'kill',
        k: 'The test',
        t: 'I killed it on purpose, in the middle of training.',
        d: 'It carried on from the last saved step instead of starting over.',
      },
    ],
    end: {
      t: 'Try it yourself.',
      d: 'Both maps open right here on the page, or full screen in a new tab.',
      links: [...APP_LINKS],
    },
    work: [
      { t: 'Precise positions', d: 'Every section has its own starting point. The rounding went from about 3 feet to about an inch.' },
      { t: 'Loading in pieces', d: 'The point map is stored from coarse to fine, so the browser only loads the detail you can see.' },
      { t: 'Drawing on the graphics card', d: 'Moving the browser’s drawing to the graphics card made it about 90 times faster on my computer.' },
      { t: 'One button for every step', d: 'The app runs the map, the colours, the training and the export in the right order.' },
      { t: 'Save and continue', d: 'Finished steps are kept, and training goes on from its last saved point.' },
      { t: 'Checked before publishing', d: 'A new splat is compared with R5 on the same photos. It only replaces R5 if you say so.' },
    ],
    tools: ['Three.js', 'WebGL', 'Potree', 'Spark', 'PySide6', 'Python', 'Hugging Face'],
  }),
];
