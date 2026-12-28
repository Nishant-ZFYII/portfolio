export interface Block {
  id: string;
  /** one or two short lines, as drawn */
  t: string[];
  s?: string;
  kind: 'in' | 'step' | 'ours' | 'out' | 'opt' | 'train';
  /** place on a wide screen, and on a phone */
  w: [number, number, number, number];
  m: [number, number, number, number];
  k: string;
  d: string;
  math?: 'scale' | 'fuse';
  big?: { v: string; l: string };
}

/** In the order in which the Next button walks through them. */
export const BLOCKS: Block[] = [
  { id: 'color', t: ['Color camera'], s: '1280 × 720', kind: 'in', w: [30, 325, 155, 76], m: [14, 190, 172, 54], k: 'Sensor', d: 'A normal picture. It shows the window frames, the reflections and the floor, so it still has something to say where the other sensors go blind.' },
  { id: 'tof', t: ['Depth camera'], s: 'Femto Bolt', kind: 'in', w: [30, 435, 155, 76], m: [204, 190, 172, 54], k: 'Sensor', d: 'It measures distance with infrared light. What it returns is real, but on glass, on shiny floor and far away it returns nothing.', big: { v: '45%', l: 'of its pixels are empty in our corridor, on average' } },
  { id: 'net', t: ['Depth model'], s: 'DA3-Small or V9', kind: 'step', w: [225, 325, 155, 76], m: [14, 280, 172, 54], k: 'On the car', d: 'It turns the color picture into depth for every pixel. The shape is good, the size is not. Either the larger DA3-Small runs here, or the small model we trained.' },
  { id: 'check', t: ['Check the pixels'], s: 'confidence ≥ 0.5', kind: 'step', w: [225, 435, 155, 76], m: [204, 280, 172, 54], k: 'On the car', d: 'A measured pixel is kept when the sensor is sure of it (confidence of at least 0.5) and the distance is between 0.05 and 5 m. Everything else counts as missing.' },
  { id: 'scale', t: ['Find the scale'], s: 'one number per frame', kind: 'ours', w: [420, 325, 155, 76], m: [14, 370, 290, 54], k: 'The core of the paper', math: 'scale', d: 'At every good pixel, divide the measured depth by the predicted one, then take the median. The failing camera calibrates the model that fills its gaps, on every single frame.', big: { v: '−86%', l: 'depth error, from this one step' } },
  { id: 'fuse', t: ['Fill the gaps'], s: 'measured first', kind: 'ours', w: [615, 325, 155, 76], m: [14, 460, 362, 54], k: 'The core of the paper', math: 'fuse', d: 'A real measurement is never replaced. The scaled model only answers where the camera had no answer.' },
  { id: 'lidar', t: ['2D LiDAR'], s: 'RPLiDAR S2', kind: 'in', w: [30, 545, 155, 76], m: [14, 550, 150, 54], k: 'Sensor', d: 'One flat slice all the way around the car. It is exact on walls, sees straight through glass, and misses everything above or below the slice.' },
  { id: 'map', t: ['Obstacle map'], s: 'Nav2 costmap', kind: 'out', w: [810, 325, 155, 76], m: [14, 650, 362, 54], k: 'On the car', d: 'The repaired picture becomes a point cloud. Only points between 5 cm and 2 m above the floor go on the map, next to the LiDAR. With floor and ceiling, the whole corridor would be one obstacle. Nav2 itself did not have to change.', big: { v: '+55%', l: 'more obstacle area than with LiDAR alone' } },
  { id: 'drive', t: ['Drive or stop'], s: 'MPPI · stop rule', kind: 'out', w: [1005, 325, 155, 76], m: [14, 740, 362, 54], k: 'What the car does', d: 'In the simulator, an MPPI planner drove on a map made only from the small model’s depth, without the LiDAR. On the real car we used a simpler test that reads the distance directly: move at 0.3 m/s, and only while more than 1.2 m ahead is free.', big: { v: '9 of 10', l: 'simulated drives reached the goal, with no collision. Perfect depth did no better' } },
  { id: 'objects', t: ['Object types'], s: 'only when needed', kind: 'opt', w: [615, 215, 155, 70], m: [226, 550, 150, 54], k: 'Optional', d: 'People, glass and walls can each get their own safety margin. YOLOv8 and SAM 2 can find them in the color picture, but that found no extra obstacles and took more than twice as long, so it only runs when a route needs it. The small model gives the object type together with the depth.' },
  { id: 'photos', t: ['Training', 'pictures'], s: 'rooms + corridors', kind: 'train', w: [30, 55, 155, 76], m: [14, 50, 110, 60], k: 'Before the drive', d: 'Public photos of ordinary rooms first (SUN RGB-D and DIODE, then NYU Depth V2), then a public recording of empty corridors (LILocBench). The recording with people was kept for testing.' },
  { id: 'teacher', t: ['Large', 'teachers'], s: 'DA3-Large, SAM 2', kind: 'train', w: [225, 55, 155, 76], m: [140, 50, 110, 60], k: 'Before the drive', d: 'They give very good answers but are far too large for the car. So they work beforehand, on NYU’s cluster, and write down the answers the small model learns from.' },
  { id: 'student', t: ['Small', 'student'], s: 'EfficientViT-B1', kind: 'train', w: [420, 55, 155, 76], m: [266, 50, 110, 60], k: 'Before the drive', d: 'One network with 5.31 M parameters that learns distance and object type together. Once trained, it moves onto the car as the depth model.', big: { v: '218 / s', l: 'pictures on the car’s computer, in 2.7 GB' } },
];

/** from, to, path on a wide screen, path on a phone (empty = not drawn there) */
export const EDGES: [string, string, string, string][] = [
  ['photos', 'teacher', 'M185 93H217', 'M124 80H134'],
  ['teacher', 'student', 'M380 93H412', 'M250 80H260'],
  ['student', 'net', 'M497 131V190H275V317', 'M321 110V150H7V307H8'],
  ['color', 'net', 'M185 363H217', 'M100 244V273'],
  ['tof', 'check', 'M185 473H217', 'M290 244V273'],
  ['net', 'scale', 'M380 363H412', 'M100 334V363'],
  ['check', 'scale', 'M380 463H497V409', 'M250 334V363'],
  ['check', 'fuse', 'M380 485H692V409', 'M345 334V453'],
  ['scale', 'fuse', 'M575 363H607', 'M160 424V453'],
  ['net', 'objects', 'M335 325V262H607', ''],
  ['color', 'objects', 'M107 325V232H607', ''],
  ['objects', 'map', 'M770 250H887V317', 'M300 604V643'],
  ['fuse', 'map', 'M770 363H802', 'M195 514V643'],
  ['lidar', 'map', 'M185 583H887V409', 'M89 604V643'],
  ['map', 'drive', 'M965 363H997', 'M195 704V733'],
];

export interface Call {
  v: string;
  l: string;
  t: string;
  s: string;
  d: string;
  r: string;
}
export const CALLS: Call[] = [
  {
    v: '−86%',
    l: 'depth error, after correcting only the scale',
    t: 'I questioned the scale before giving up on the model.',
    s: 'Our first small models failed in our corridor. I tested the large model they had learned from, and it was 14 feet off too. The easy conclusion was that it does not work there.',
    d: 'I wrote down what each outcome would mean, then tested the scale on its own. The model’s formula for real distances did not fit our camera, so I replaced it with one number per picture, taken from the depth camera’s own good pixels.',
    r: 'The error fell from 14.1 to 1.9 feet. A model a tenth of the size then did almost as well, and that one could run on the car.',
  },
  {
    v: '1,159',
    l: 'training pictures without an answer to learn from',
    t: 'I followed the training data back to its source.',
    s: 'Our small model was meant to copy a large one, and it stayed weak. Nothing had crashed, and no message pointed anywhere.',
    d: 'I checked where its answers came from. The large model had only labeled the 290 test pictures, so all 1,159 training pictures had quietly used other labels. I had it label every picture.',
    r: 'From then on, the small model really learned from the large one. The training now counts the labels at the start and warns if one is missing.',
  },
  {
    v: '3 runs',
    l: 'failed, and all for the same reason',
    t: 'I found out why training kept falling apart.',
    s: 'One network learns distance and object type together. In three different runs, the training suddenly went wrong.',
    d: 'I compared the runs instead of just starting again. In all of them, the automatic balance between the two tasks had run away. I recommended putting a limit on it.',
    r: 'With the limit and a calmer way of training, it did not come back. Both are part of the published method.',
  },
  {
    v: '459',
    l: 'pictures from our own corridor, as a second test',
    t: 'I did not trust the better score.',
    s: 'V5 cut the error on public photos by 26%. By that score, it was our best version so far.',
    d: 'I also tested it on pictures from our own corridor. There it was 59% worse than the version before.',
    r: 'From then on we looked at both scores, and we trained V9 for corridors on purpose.',
  },
  {
    v: '2.4×',
    l: 'the time per picture, and no extra obstacle found',
    t: 'I said no to a feature I liked.',
    s: 'Safety matters a lot in our lab, so wider margins around people and glass sounded right.',
    d: 'I measured it before making it a fixed part. It took 206 ms instead of 87 ms per picture and found nothing that we had missed.',
    r: 'It stays available for routes that need it, and does not slow down every other drive.',
  },
  {
    v: '1 result',
    l: 'removed before we published',
    t: 'I took out our best-looking number.',
    s: 'An early table showed a large gain in how well the car knows its position.',
    d: 'I went back to how it had been measured and found that the recordings had been played at different speeds. The comparison was not fair.',
    r: 'It is not in the paper, although it would have looked good there.',
  },
];

export interface Result {
  id: string;
  tab: string;
  t: string;
  unit: string;
  rows: { l: string; v: number; show: string; more?: string; ours?: boolean }[];
  d: string;
  how: string;
}
export const RESULTS: Result[] = [
  {
    id: 'glass',
    tab: 'Glass corridor',
    t: 'Occupied cells on the live map, in our corridor',
    unit: 'cells of 5 × 5 cm',
    rows: [
      { l: 'LiDAR', v: 2295, show: '2,295' },
      { l: 'LiDAR + depth camera', v: 3061, show: '3,061', more: '+33%' },
      { l: 'LiDAR + repaired depth', v: 3546, show: '3,546', more: '+55%', ours: true },
      { l: 'Model without LiDAR', v: 1461, show: '1,461', more: '−36%' },
    ],
    d: 'Learned depth adds most when it works with the LiDAR. Alone it does worse, which is why it never replaces a sensor. I also counted false alarms on 459 frames: 5.2% of the cells that should be free were marked, and some of those are real things the LiDAR cannot see.',
    how: 'Live replay of our own recording. Learned depth from DA3-Small.',
  },
  {
    id: 'people',
    tab: 'People',
    t: 'Occupied cells on the live map, with people walking',
    unit: 'cells of 5 × 5 cm',
    rows: [
      { l: 'LiDAR', v: 957, show: '957' },
      { l: 'LiDAR + depth camera', v: 1106, show: '1,106', more: '+16%' },
      { l: 'LiDAR + learned depth', v: 2000, show: '2,000', more: '+110%', ours: true },
      { l: 'Model without LiDAR', v: 3053, show: '3,053', more: '+219%' },
    ],
    d: 'Here the problem is different: the depth camera works, but the LiDAR only sees one slice of a person. The model alone marks even more cells, but without the exact walls of the LiDAR to hold them in place.',
    how: 'Public LILocBench recording, dynamics_0. Learned depth from DA3-Small.',
  },
  {
    id: 'versions',
    tab: 'Model versions',
    t: 'Depth error of our small model on ordinary rooms',
    unit: 'RMSE in meters, lower is better',
    rows: [
      { l: 'V3, first network', v: 1.16, show: '1.160' },
      { l: 'V4, stronger network', v: 0.774, show: '0.774', more: '−33%' },
      { l: 'V5, harder pictures', v: 0.572, show: '0.572', more: '−51%' },
      { l: 'V6, more rooms first', v: 0.51, show: '0.510', more: '−56%', ours: true },
    ],
    d: 'V6 has about the same score here as DA3-Small (0.513 m), with less than a sixth of the parameters. V9 continues from V6 with corridor data. It reaches 0.382 m on the public corridor recording, and pays for it with 1.553 m in ordinary rooms.',
    how: 'NYU Depth V2, 290 validation pictures. DA3-Small is scaled to each picture and averaged per picture, so that comparison is not exact.',
  },
  {
    id: 'speed',
    tab: 'Speed and memory',
    t: 'Pictures per second on the Jetson Orin Nano',
    unit: 'frames per second, with memory next to it',
    rows: [
      { l: 'DA3-Small', v: 21.9, show: '21.9', more: '5.1 GB' },
      { l: 'DA3-Small + YOLOv8', v: 19.2, show: '19.2', more: '5.7 GB' },
      { l: 'Full set, with SAM 2 on demand', v: 21.8, show: '21.8', more: '6.5 GB' },
      { l: 'Our small model', v: 218, show: '218', more: '2.7 GB', ours: true },
    ],
    d: 'The small model needs 4.6 ms per picture. From camera to map, the camera’s own 30 pictures a second are now the limit, not the model.',
    how: 'Small model in TensorRT at half precision, 240 × 320 pixels.',
  },
];
