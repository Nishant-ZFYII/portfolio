export interface Version {
  v: string;
  t: string;
  /** what was changed */
  d: string;
  /** what the test said */
  r: string;
  /** what we took from it */
  l: string;
  rooms?: number;
  hall?: number;
}
export const VERSIONS: Version[] = [
  { v: 'V1', t: 'The first try', d: 'A small network, MobileNetV3, trained on photos of ordinary rooms.', r: 'The test said 247 feet of error. But the large model I graded it against gives numbers without a unit, so that was not a real score.', l: 'I switched to a large model that answers in meters, and tested that one first.' },
  { v: 'V2', t: 'Balancing two tasks', d: 'Distance and object type compete for the same network. These were two short test runs, only to find out how to balance them.', r: 'With equal, fixed weights both tasks failed. With learned weights and a limit on them, the training stayed stable.', l: 'Let the network learn the balance, but never without a limit.' },
  { v: 'V3', t: 'A new way to train', d: 'A loss that punishes large errors more, and a slow, careful start for the part of the network that already knew something.', r: '3.8 feet of error in ordinary rooms.', l: 'The training was stable now. The network was simply too small.', rooms: 3.8 },
  { v: 'V4', t: 'A stronger network', d: 'The same training, now with the network I had picked: EfficientViT-B1.', r: 'A third less error, from this one change.', l: 'The network and the way of training only worked well together.', rooms: 2.5, hall: 4.5 },
  { v: 'V5', t: 'Harder pictures', d: 'The same photos, but turned, blurred, darkened and partly covered on purpose.', r: '26% better in ordinary rooms, and 59% worse in our own corridor.', l: 'One good score is not enough. From here on, every version was tested in both places.', rooms: 1.9, hall: 7.2 },
  { v: 'V6', t: 'More places first', d: 'It started with thousands of other indoor pictures (SUN RGB-D and DIODE), and learned the rooms after that.', r: 'Our best score in ordinary rooms. In the corridor, almost nothing changed.', l: 'More rooms do not teach a model what a corridor looks like.', rooms: 1.7, hall: 7.1 },
  { v: 'V7', t: 'Only corridors', d: 'V5, trained further on a public recording of empty corridors.', r: 'Better in corridors, and it forgot the rooms.', l: 'Training for one place works, but it has a price.', rooms: 4.3, hall: 5.6 },
  { v: 'V8', t: 'Both at once', d: 'V5 again, trained further on rooms and corridors, half and half.', r: 'A little worse than V5 in both places.', l: 'Mixing did not work. One after the other did.', rooms: 1.9, hall: 7.4 },
  { v: 'V9', t: 'Rooms first, then corridors', d: 'The broadly trained V6, trained further only on corridors.', r: 'It is right more often in our corridor than any other version: on 17% of the pixels, against 9% for V4. V4 still makes fewer very large errors.', l: 'This is the version on the car, where one number per picture then corrects its scale.', rooms: 5.1, hall: 5.2 },
];

export interface Loss {
  id: 'big' | 'type' | 'edge' | 'even';
  t: string;
  d: string;
  /** name and formula for researchers */
  k: string;
  f: string;
}
export const LOSSES: Loss[] = [
  { id: 'big', t: 'Large mistakes count extra', d: 'A wall that is a few feet off can cause a crash. An inch does not matter much. So small errors count as they are, and large ones count up to 2.6 times.', k: 'Reverse Huber (berHu)', f: 'L = e if e ≤ c, else (e² + c²) ÷ 2c, with c = 0.2 × the largest error' },
  { id: 'type', t: 'What is it?', d: 'For every pixel, the model also says floor, wall, person, furniture, glass or other. A robot should keep more distance to a person than to a wall.', k: 'Cross-entropy', f: 'over 6 types, only where a picture has labels' },
  { id: 'edge', t: 'Calm walls, sharp edges', d: 'Depth should be smooth on a wall. Where the photo shows an edge, such as a door frame, a jump costs less.', k: 'Edge-aware smoothness', f: 'L = |∇depth| × exp(−|∇photo|), with weight 0.1' },
  { id: 'even', t: 'A fair balance', d: 'The network learns by itself how much distance and object type count. In three of my runs these weights ran away, so now they have a limit.', k: 'Uncertainty weighting', f: '½e⁻ˢ·distance + e⁻ᵗ·type + ½s + ½t, with s and t kept between −2 and 2' },
];

const D = 'https://nishant-zfyii.github.io/ml_inference/';
const P = '/images/case/doc-';
export interface Doc {
  k?: string;
  t: string;
  d: string;
  href: string;
  img?: string;
  /** a short loop instead of the picture: path without t- and without the ending */
  vid?: string;
}
/** Every link goes to the exact page of the detailed documentation. */
export const DOC = {
  full: { t: 'The full documentation', d: 'Everything in detail: hardware, training, tests, open questions.', href: D, img: `${P}full.jpg` },
  short: { k: 'Start here', t: 'The short version', d: 'The project on one page, with videos of the maps and drives.', href: 'https://asas-labs.github.io/tof-depth-fusion/', img: `${P}short.jpg` },
  architecture: { t: 'The architecture in detail', d: 'Four diagrams: the code, the network, the part on the car and the losses.', href: `${D}architecture.html`, img: `${P}architecture.jpg` },
  fusion: { t: 'How the depth is put together', d: 'The part that runs on the car, step by step.', href: `${D}architecture.html#3-runtime-depth-fusion`, img: `${P}architecture.jpg` },
  hardware: { t: 'The hardware', d: 'The car, both sensors and the computer, with their limits.', href: `${D}hardware.html`, img: `${P}hardware.jpg` },
  training: { t: 'The training, from V1 to V9', d: 'Each version with its settings, its scores and the reason for the next one.', href: `${D}training.html`, img: `${P}training.jpg` },
  teach: { t: 'How a small model learns from large ones', d: 'Which model teaches what, and where each one runs.', href: `${D}concepts/knowledge-distillation`, img: `${P}kd.jpg` },
  v9: { t: 'V9, the model on the car', d: 'Its training, the simulator drives, and where not to use it.', href: `${D}models/v9-corridor-specialist`, img: `${P}v9.jpg` },
  sensor: { t: 'How the depth camera fails', d: 'Which surfaces it cannot measure, and the physics behind that.', href: `${D}concepts/tof-failure-modes#what-surfaces-fail-and-why`, img: `${P}tof.jpg` },
  idea: { t: 'The main idea, explained', d: 'How the pixels that still work repair the others.', href: `${D}concepts/bootstrap-perception`, img: `${P}idea.jpg` },
} satisfies Record<string, Doc>;
