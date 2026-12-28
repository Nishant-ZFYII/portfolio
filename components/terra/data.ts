import type { Clip, Fact } from '@/components/gokart/data';
import type { Doc } from '@/components/case/train-data';
import type { Plan } from '@/components/case/tech';
import type { Story } from '@/components/nchsb/data';
import type { Tool } from '@/components/hudson/data';
import { TOOL } from '@/components/case/data';

export const V = '/videos/terra';
export const CODE = 'https://github.com/Nishant-ZFYII/terra-perceive';
export const DOCS = 'https://nishant-zfyii.github.io/terra-perceive/';
export const DOCKER = 'https://hub.docker.com/r/nishantzfyii/terra-perceive';

export const HERO_STATS = [
  { value: '2,847', label: 'Laser scans, nearly five minutes of off-road driving', date: 'Public recording' },
  { value: '95 → 0', label: 'Times the tracker took two things far apart for the same one', date: 'Over the whole drive' },
  { value: '12×', label: 'Softer braking when somebody steps out', date: 'In simulation' },
  { value: '162', label: 'C++ tests, written along the way', date: 'March to May 2026' },
];

export const RAIL = [
  { id: 'ground', num: '01', month: 'Hills', rail: 'Ground' },
  { id: 'camera', num: '02', month: 'Names', rail: 'Camera' },
  { id: 'path', num: '03', month: 'GPS', rail: 'Path' },
  { id: 'map', num: '04', month: 'Memory', rail: 'Map' },
  { id: 'objects', num: '05', month: 'Tracker', rail: 'Objects' },
  { id: 'brake', num: '06', month: 'Safety', rail: 'Brake' },
  { id: 'together', num: '07', month: 'Test', rail: 'Together' },
];

const clip = (stem: string, caption: string): Clip => ({ stem: `${V}/${stem}`, ratio: '16 / 9', caption });
export const CLIPS = {
  see: clip('see', 'The recording I worked with: a robot on a trail in Texas, with a camera and a laser scanner.'),
  chase: clip('chase', 'The same drive in 3D. Each color is one group of points that my program takes for one object.'),
  slope: clip('slope', 'A drawing of the problem, and of the way I solved it.'),
  ground: clip('ground', 'What a single plane makes of the real drive, with the ready-made function from Open3D.'),
  name: clip('name', 'One moment of the drive: the picture, the laser points on top of it, and a name for every pixel.'),
  flip: clip('flip', 'A drawing of the robot from above. The dots stand for the laser points inside the picture.'),
  way: clip('way', 'Distance to the path that was published with the recording. Redrawn from my results.'),
  map: clip('map', 'The map as it grows, next to the camera. Purple is easy ground, yellow is risky.'),
  trust: clip('trust', 'How much I trust every patch of a single scan, with the first formula and with the second. One picture for every five seconds of the drive.'),
  track: clip('track', 'Left: the camera, and the groups found in three scans at a time. Right: the same groups with the numbers from my tracker.'),
  mixup: clip('mixup', 'A drawing of the fault. The dotted circle is where the tracker expects to see its tree again.'),
  person: clip('person', 'YOLOv8 finds the person in the picture. My tracker gives the find a number and a distance.'),
};

type Ch = 'ground' | 'camera' | 'path' | 'map' | 'objects' | 'brake' | 'together';
export const STORY: Record<Ch, Story> = {
  ground: {
    problem: 'The usual first step is to lay one flat plane under the whole scan and call everything above it an obstacle. In a parking lot, that works. On a trail the ground bends, and a hill the robot could simply drive up looks like a wall.',
    decision: 'I wrote the usual method first, to see where it breaks. Then I cut the ground into squares of 16 by 16 feet and gave each one its own plane. Neighbors check each other: a square that tilts too far from the ones around it is left out.',
    result: 'In my tests, flat ground and a slope are both recognized as ground. After that, every small patch gets a score for its slope, its roughness and its steps. A patch with too few laser hits is marked as unknown, not as safe.',
  },
  camera: {
    problem: 'A laser measures shape and nothing else. The camera can tell water from grass, but a picture has no distances in it.',
    decision: 'I wrote the step that puts every laser point on its pixel, and took a ready-made model, SegFormer, to name the pixels. On my first try the points lay in stripes across the whole picture and matched nothing in it, because I had mixed up two ways of writing down a rotation. Drawing them on the picture showed it at once.',
    result: '5,697 laser points now lie on the person, the trees and the puddles they came from, and each one carries a name. The next step is to bring these names into the risk map.',
  },
  path: {
    problem: 'To put scans together, I have to know where the robot was for each one. GPS gets worse under trees. Matching one scan to the next gets harder on open grass, where there is little to hold on to.',
    decision: 'I measured both against the path that was published with the recording. Then I wrote my own solver in C++, which joins the laser, the motion sensor and GPS into one path. I wanted to know if it could beat each of them alone.',
    result: 'It could not. KISS-ICP, a ready-made library, needs only the laser and is typically about 1.9 feet off. As soon as GPS joined in, my path was 4.9 feet off. The well-known library g2o got 4.2 feet with GPS, so the solver was not the main problem. More sensors only help if you know how far to trust each one.',
  },
  map: {
    problem: 'A single scan knows only the current moment, so I add every scan to one map. For this one I still used a single plane per scan, not the squares from chapter 01. The first complete map surprised me: the trail the robot had just driven along was bright yellow, which means risky.',
    decision: 'I checked what the score really measures. It looks at how much the heights differ inside a patch, and there tall grass looks just like a rock. I could have tuned the limits until the yellow was gone. I left it in and wrote down the reason, because the laser alone cannot solve this.',
    result: 'It is the best argument for the camera names from chapter 02. I also learned to test my yardstick first: I compared 13 versions of the map with one score, and it hardly moved. It only counted whether a patch had been seen, not what the map said about it.',
  },
  objects: {
    problem: 'When a tree is hidden for a moment, the tracker forgets it and gives it a new number later. So I let it remember. One version then needed only 99 numbers for the whole drive, down from 979. It looked like my best result by far.',
    decision: 'I did not believe it. The robot never comes back to the same place, so an old number should rarely return. I checked one short stretch, and found the same number on trees up to 50 feet apart. The tracker had stored positions relative to the robot, so its memory drove along. I tied each memory to its place on the map, and let a number return only where that object could still be.',
    result: 'No number jumps more than 66 feet any more. The count went up again, to 272, and that is the better result. By eye I counted 40 to 50 lasting objects, so there is still a gap. It comes from the step before the tracker, where bushes fall apart into new groups with almost every scan. A learned detector would be my next step.',
  },
  brake: {
    problem: 'My first rule watched the seconds left until a crash and braked in steps. When somebody stepped out, it took the speed from 4.5 to 0.4 mph within a tenth of a second. No real robot can brake like that. It also slowed down for people who were never in the way.',
    decision: 'I replaced the steps with a control barrier function. Ten times a second, it works out how much slower the robot has to be to keep 20 inches more than its stopping distance. Then I wrote six situations and ran both rules through all of them.',
    result: 'The hardest braking is twelve times softer, and in two situations without danger the robot just drives on. It has a price: the new rule brakes later and stops closer to people. On a real robot, that distance would have to be larger.',
  },
  together: {
    problem: 'Each part worked on its own. I wanted to see one person go through all of them: from the picture to a distance, to a number, to the brake.',
    decision: 'I built the tracker as a small C++ program of its own that the other parts talk to with fixed messages. For the test I picked a stretch where one person walks ahead of the robot, and looked at every step separately.',
    result: 'The person kept the same number in 157 of 158 pictures. The brake, still with my first rule, never fired. At first that was a real fault, the one from chapter 02. I fixed it, and it still did not fire. So I worked through the distances and speeds: most of the time the person walked faster than the robot, and was never close enough to brake for. No braking was the right answer.',
  },
};

export const FACTS: Record<Ch, Fact[]> = {
  ground: [
    { label: 'One plane for every', after: '16 feet', note: 'Instead of one for the whole scan' },
    { label: 'Steepest slope it accepts', after: '30°', note: 'Anything steeper is a no' },
    { label: 'Size of a patch', after: '20 inches', note: 'Each with its own score, and a note of how sure it is' },
  ],
  camera: [
    { label: 'Laser points in the picture', after: '5,697', note: 'Each one placed on its pixel' },
    { label: 'Points inside my grid', before: '0', after: '5,619', note: 'Before and after I turned it around' },
  ],
  path: [
    { label: 'Laser alone', after: '1.9 feet', note: 'With the library KISS-ICP' },
    { label: 'Laser and GPS, my solver', after: '4.9 feet', note: 'Written in C++' },
    { label: 'Laser and GPS, g2o', after: '4.2 feet', note: 'The library I compared myself with' },
  ],
  map: [
    { label: 'Size of the map', after: '1,640 feet', note: 'On each side, in patches of 20 inches' },
    { label: 'Ways to update a patch', after: '3', note: 'I wrote all three and compared them on the full drive' },
  ],
  objects: [
    { label: 'Far mix-ups', before: '95', after: '0', note: 'One number on objects more than 66 feet apart' },
    { label: 'Numbers for the whole drive', after: '272', note: 'More than the 99 from before, because far-apart trees no longer share one' },
  ],
  brake: [
    { label: 'Hardest braking', before: '18', after: '1.5 m/s²', note: 'When a person steps out 13 feet ahead' },
    { label: 'Situations', after: '6', note: 'The same six for both rules, in simulation' },
    { label: 'Room it keeps', after: '20 inches', note: 'On top of the distance needed to stop' },
  ],
  together: [
    { label: 'Same number, same person', after: '157 of 158', note: 'Pictures in a row' },
    { label: 'Person found by YOLOv8', after: '78 of 80', note: 'Checked against the labels of the recording, with no false alarm' },
  ],
};

export interface Case {
  id: string;
  tab: string;
  stem: string;
  t: string;
  was: string;
  now: string;
}
/** Six situations, drawn from results_m6/cbf_kinematic and results_m6/cbf_cbf. */
export const CASES: Case[] = [
  { id: 'occluded', tab: 'Stepping out', stem: `${V}/occluded`, t: 'For three seconds nobody is there. Then a person appears, 13 feet ahead.', was: 'Drops from 4.5 to 0.4 mph within a tenth of a second.', now: 'Slows down evenly for two seconds and stops 3 feet away.' },
  { id: 'head_on', tab: 'Standing in the way', stem: `${V}/head_on`, t: 'A person stands still, straight ahead.', was: 'Brakes early and gently, and is still creeping forward at the end.', now: 'Brakes later and harder, and has almost stopped 20 inches away.' },
  { id: 'multi_worker', tab: 'Two people', stem: `${V}/multi_worker`, t: 'One person walks towards the robot, another one stands behind.', was: 'Brakes hard in the very first moment.', now: 'Looks at the closer person and slows down evenly.' },
  { id: 'angled_20', tab: 'Walking aside', stem: `${V}/angled_20`, t: 'A person starts straight ahead and walks off to the left.', was: 'Slows down to less than half its speed.', now: 'Waits longer before it brakes. By then the person is out of the way, so it hardly slows down.' },
  { id: 'far_pass', tab: 'Far away', stem: `${V}/far_pass`, t: 'Somebody crosses the trail, 82 feet ahead.', was: 'Slows down, although the person is already walking off the trail.', now: 'Keeps its speed.' },
  { id: 'edge_of_arc', tab: 'Off to the side', stem: `${V}/edge_of_arc`, t: 'Somebody is well off to the side and hardly comes closer.', was: 'Slows down to half its speed.', now: 'Keeps its speed.' },
];

/** The same settings in all three rows; far mix-ups as logged in the write-up of the tracker. */
export const MIXUPS = [
  { l: 'Memory tied to the map', v: 95, more: 127 },
  { l: 'Only where it could still be', v: 11, more: 242 },
  { l: 'Three scans at a time', v: 0, more: 272, ours: true },
];

const X = [30, 225, 420, 615, 810, 1005];
const Y = [60, 165, 270, 375, 480, 585];
const w = (c: number, r: number): [number, number, number, number] => [X[c], Y[r], 155, 76];
const m = (c: number, r: number, wide = 110): [number, number, number, number] => [14 + c * 126, 14 + r * 96, wide, 54];
export const PLAN: Plan = {
  start: 'ground',
  view: { w: '0 40 1190 640', m: '0 0 390 660' },
  lanes: { w: [], m: [] },
  blocks: [
    { id: 'laser', t: ['Laser'], s: '64 beams', kind: 'in', w: w(0, 2), m: m(1, 0), k: 'From the recording', d: 'Ten scans a second, each a cloud of points around the robot. I wrote the loader that reads the raw files.' },
    { id: 'ground', t: ['Find the', 'ground'], s: 'one plane per square', kind: 'ours', w: w(1, 2), m: m(1, 1), k: 'Written by me', d: 'RANSAC in squares of 16 by 16 feet. Every plane is then fitted again to all of its points and compared with its neighbors.', big: { v: '30°', l: 'More tilt than this between neighbors, and the square is left out' } },
    { id: 'grid', t: ['Score the', 'ground'], s: 'slope, roughness, step', kind: 'ours', w: w(2, 2), m: m(1, 2), k: 'Written by me', d: 'Each patch is compared with limits for a Warthog robot: slope, roughness and step height. Risk and confidence are kept apart, so I can tell “unknown” from “safe”.', big: { v: '8 inches', l: 'The highest step it accepts' } },
    { id: 'kiss', t: ['KISS-ICP'], s: 'ready-made', kind: 'step', w: w(1, 1), m: m(0, 1), k: 'A library I used', d: 'It matches each scan with the ones before it and says how far the robot has moved.', big: { v: '1.9 feet', l: 'Typical distance to the published path' } },
    { id: 'gps', t: ['GPS and', 'motion'], s: 'sensors', kind: 'in', w: w(0, 0), m: m(0, 0), k: 'From the recording', d: 'GPS, and a sensor that measures turns and pushes. These two and the laser each wrote down the time in a different format, so my first full run ended in an error. Now they share one clock.' },
    { id: 'solver', t: ['Path', 'solver'], s: 'pose graph', kind: 'ours', w: w(2, 0), m: m(0, 2), k: 'Written by me', d: 'A pose graph with a Levenberg-Marquardt solver and my own math for rotations. The derivatives for the laser and the motion sensor are checked against numerical ones in the tests. It also has a search for places seen before, but this drive never returns to one.' },
    { id: 'map', t: ['World map'], s: '1,640 feet a side', kind: 'ours', w: w(3, 1), m: m(0, 3), k: 'Written by me', d: 'Adds every scan to one large map. I wrote three ways to update a patch: a moving average, log-odds, and simply taking the newest value. When the robot is less sure of its position, the map trusts that scan less.' },
    { id: 'camera', t: ['Camera'], s: 'color pictures', kind: 'in', w: w(0, 4), m: m(2, 0), k: 'From the recording', d: 'A color camera that looks along the trail. It knows what things are, but not how far away.' },
    { id: 'seg', t: ['SegFormer'], s: 'ready-made', kind: 'step', w: w(1, 4), m: m(2, 1), k: 'A model I used', d: 'It gives every pixel a name, such as water, plant or person. I use it as it comes, without training it on this recording.' },
    { id: 'project', t: ['Laser onto', 'picture'], s: 'names for points', kind: 'ours', w: w(1, 3), m: m(2, 2), k: 'Written by me', d: 'Finds the pixel for every laser point, so that the point gets the name from the picture. The names do not reach the risk map yet.', big: { v: '5,697', l: 'Points in the picture, for one scan' } },
    { id: 'group', t: ['Group the', 'points'], s: 'DBSCAN', kind: 'ours', w: w(2, 3), m: m(1, 3), k: 'Written by me', d: 'Collects points that lie close together into objects. I wrote it in C++ for single scans. For three scans at a time, I used the version from scikit-learn.' },
    { id: 'yolo', t: ['YOLOv8'], s: 'ready-made', kind: 'step', w: w(2, 5), m: m(2, 3), k: 'A model I used', d: 'Finds people in the camera picture. I use the smallest version as it comes.' },
    { id: 'track', t: ['Tracker'], s: 'keeps the numbers', kind: 'ours', w: w(3, 4), m: m(1, 4, 236), k: 'Written by me', d: 'A Kalman filter with two kinds of motion, standing and walking, and the Hungarian method to match old objects with new ones. It takes groups of laser points, or people from the camera. For a person, the laser points inside the box give the distance.', big: { v: '95 → 0', l: 'Far mix-ups over the whole drive' } },
    { id: 'brake', t: ['Brake rule'], s: 'barrier function', kind: 'ours', w: w(4, 3), m: m(1, 5, 236), k: 'Written by me', d: 'Compares the distance to the nearest person with the distance needed to stop. Rougher ground gives less grip, so the score of the ground counts too.', big: { v: '10 times', l: 'A second, in my six situations' } },
    { id: 'bus', t: ['NATS'], s: 'message bus', kind: 'step', w: w(4, 1), m: m(0, 4), k: 'A tool I used', d: 'Carries the map and the pictures to the screen. The first map never arrived: a message was 9 MB and the limit was 1 MB. I raised the limit to 16.' },
    { id: 'screen', t: ['Screen'], s: 'map and camera', kind: 'out', w: w(5, 1), m: m(0, 5), k: 'What I see', d: 'The map and the camera side by side, received live while the recorded drive plays again.' },
    { id: 'go', t: ['Drive', 'or brake'], s: 'the answer', kind: 'out', w: w(5, 3), m: m(1, 6, 236), k: 'What comes out', d: 'One number: how much of the wanted speed is allowed right now. There is no robot connected to it. It ran on the recording and in simulation.' },
  ],
  edges: [
    ['gps', 'solver', 'M185 98H420', 'M69 68V74H8V233H14'],
    ['laser', 'kiss', 'M185 308H205V203H225', 'M140 41H132V137H124'],
    ['laser', 'ground', 'M185 308H225', 'M195 68V110'],
    ['laser', 'project', 'M185 308H205V413H225', ''],
    ['camera', 'seg', 'M185 518H225', 'M321 68V110'],
    ['camera', 'yolo', 'M185 518H205V623H420', 'M376 41H384V329H376'],
    ['seg', 'project', 'M302 480V451', 'M321 164V206'],
    ['kiss', 'solver', 'M380 203H400V98H420', 'M69 164V206'],
    ['ground', 'grid', 'M380 308H420', 'M195 164V206'],
    ['ground', 'group', 'M380 308H400V413H420', 'M250 137H258V329H250'],
    ['solver', 'map', 'M575 98H595V203H615', 'M69 260V302'],
    ['grid', 'map', 'M575 308H595V203H615', 'M140 233H132V329H124'],
    ['grid', 'brake', 'M575 308H790V413H810', ''],
    ['group', 'track', 'M575 413H595V518H615', 'M195 356V398'],
    ['yolo', 'track', 'M575 623H595V518H615', 'M321 356V398'],
    ['project', 'track', 'M380 413H390V500H615', ''],
    ['track', 'brake', 'M770 518H790V413H810', 'M258 452V494'],
    ['map', 'bus', 'M770 203H810', 'M69 356V398'],
    ['bus', 'screen', 'M965 203H1005', 'M69 452V494'],
    ['brake', 'go', 'M965 413H1005', 'M258 548V590'],
  ],
};

/** the names a robotics engineer looks for */
export const METHODS = [
  { t: 'Sector RANSAC', d: 'One plane for every 5 × 5 m sector, a least-squares refit, and a check against the neighboring planes.' },
  { t: 'PCA traversability', d: 'Slope, roughness and step height from surface normals, in 0.5 m cells, with a separate confidence for each cell.' },
  { t: 'Pose graph on SO(3)', d: 'Levenberg-Marquardt with Lie group updates and a sparse Cholesky solve, on 2,847 poses. Jacobians are checked against numerical ones.' },
  { t: 'IMU preintegration', d: 'On the SO(3) manifold, after Forster et al., with bias estimation and noise propagation.' },
  { t: 'Scan Context', d: 'Loop closure search with ICP alignment. This drive never crosses its own path, so it found no loop.' },
  { t: 'KISS-ICP odometry', d: '0.577 m ATE against the Cartographer reference. My own solver with GPS reaches 1.49 m.' },
  { t: 'SORT with IMM', d: 'Kalman filters for standing and walking, Hungarian matching, and a second pass that brings back hidden objects.' },
  { t: '1D control barrier function', d: 'It limits the speed ten times a second, with 0.5 m of margin on top of the stopping distance.' },
  { t: 'Tests', d: '162 in C++ and 31 in Python. The Docker smoke test takes about 45 seconds.' },
];

export const PART_OF = [
  { t: 'Written by me', d: 'Everything in green above, in C++17. For the matrix math I used Eigen, but no point cloud library and no OpenCV in the C++ part. The scripts around it are Python.' },
  { t: 'Used as they are', d: 'KISS-ICP, SegFormer and YOLOv8 have their own place in the pipeline. g2o checks my solver and calculates how sure the path is. scikit-learn and Open3D helped with grouping and 3D views.' },
  { t: 'Where the drive comes from', d: 'The recording is RELLIS-3D, a public dataset from Texas A&M University, made with a Clearpath Warthog. I have not run any of this on a robot yet.' },
];

export const CARDS: Doc[] = [
  { t: 'The ground', d: 'How one plane becomes many, step by step.', href: `${DOCS}m2-ransac`, vid: `${V}/doc-ground` },
  { t: 'Camera and laser', d: 'Three coordinate systems, and how to get from one to the other.', href: `${DOCS}m4-fusion`, vid: `${V}/doc-camera` },
  { t: 'The path solver', d: 'The math behind it, and the comparisons with GPS and the libraries.', href: `${DOCS}m8-slam`, vid: `${V}/doc-path` },
  { t: 'The map', d: 'The yellow trail, and the score that did not move.', href: `${DOCS}m9-bev-map`, vid: `${V}/doc-map` },
  { t: 'The tracker', d: 'Every version, with what went wrong in each.', href: `${DOCS}m10-sort-tracker`, vid: `${V}/doc-track` },
  { t: 'The brake', d: 'Both rules, the formula and all six situations.', href: `${DOCS}m13-cbf-safety`, vid: `${V}/doc-brake` },
];

export const TOOLS: Tool[] = [
  TOOL.cpp,
  { t: 'Eigen', icon: 'M3 3h2.600v18H3zM18.400 3H21v18h-2.600zM3 3h5v2.200H3zM3 18.800h5V21H3zM16 3h5v2.200h-5zM16 18.800h5V21h-5zM8 8h3v3H8zM13 13h3v3h-3z' },
  TOOL.python,
  TOOL.torch,
  TOOL.yolo,
  { t: 'SegFormer', icon: TOOL.trt.icon },
  { t: 'g2o', icon: 'M5 2a3 3 0 1 1 0 6 3 3 0 0 1 0-6zM19 5a3 3 0 1 1 0 6 3 3 0 0 1 0-6zM9 16a3 3 0 1 1 0 6 3 3 0 0 1 0-6zM7.700 4.200l8.500 2.600-.6 1.900-8.500-2.600zM5.200 8l1.900-.4 1.800 8-2 .4zM16.200 9.800l1.600 1.200-6.400 6.700-1.500-1.300z' },
  { t: 'KISS-ICP', icon: TOOL.slam.icon },
  { t: 'NATS', icon: 'M2 3h20v14h-8l3 4.500L9.500 17H2zM6 6v8h2.400V9.800l6.200 4.200H18V6h-2.400v4.200L9.400 6z' },
  { t: 'Docker', icon: 'M3 10h3v3H3zM7 10h3v3H7zM11 10h3v3h-3zM7 6h3v3H7zM11 6h3v3h-3zM11 2h3v3h-3zM15 10h3v3h-3zM1 14h18c1.500 0 2.700-.6 3.500-1.600.3 4-4.500 8.600-11.500 8.600C5 21 1.400 18.500 1 14z' },
];
