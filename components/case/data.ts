import type { Clip, Fact } from '@/components/gokart/data';
import { TOOLS, type Tool } from '@/components/hudson/data';

export const V = '/videos/case';
export const PAPER = 'https://ieeexplore.ieee.org/document/11704210';
export const CODE = 'https://github.com/ASAS-Labs/tof-depth-fusion';
export const SITE = 'https://asas-labs.github.io/tof-depth-fusion/';
export const NCHSB = '/work/systems/nchsb';
export const TALK = 'tMGo5z3vM7M';

export const HERO_STATS = [
  { value: '1st author', label: 'Of a six-page paper', date: 'IEEE CASE 2026' },
  { value: '−86%', label: 'Depth error in our corridor, after one change I found', date: 'From 14.1 to 1.9 feet, where the camera can measure' },
  { value: '+55%', label: 'More obstacle area on the map than with LiDAR alone', date: 'Corridor recording, with the larger model' },
  { value: '10×', label: 'Faster than the large models, in less than half the memory', date: '218 pictures a second on the car' },
];

export const RAIL = [
  { id: 'glass', num: '01', month: 'Start', rail: 'The problem' },
  { id: 'options', num: '02', month: 'Choice', rail: 'Other options' },
  { id: 'idea', num: '03', month: 'Idea', rail: 'The idea' },
  { id: 'model', num: '04', month: 'Build', rail: 'A small model' },
  { id: 'result', num: '05', month: 'Result', rail: 'What changed' },
  { id: 'car', num: '06', month: 'Test', rail: 'On the car' },
  { id: 'calls', num: '07', month: 'My calls', rail: 'Decisions' },
];

const clip = (stem: string, caption: string): Clip => ({ stem: `${V}/${stem}`, ratio: '16 / 9', caption });

export const CLIPS = {
  blind: clip('blind', 'The same moment from both cameras on the car. The windows on the right are missing from the depth picture.'),
  outside: clip('outside', 'The LiDAR map of the corridor while it is being built. The straight side is a real wall, the spiky side is glass.'),
  options: clip('options', 'Three quicker answers I looked at first, and the one I kept.'),
  steps: clip('steps', 'One picture from the glass corridor, step by step. Filled in here by the larger model, Depth Anything 3 Small.'),
  overlay: clip('overlay', 'My own recording from March 2026, sped up. What the laser and the two depth models see at that moment, from above.'),
  band: clip('band', 'The same points, with and without the height rule.'),
  memory: clip('memory', 'Memory use on the car’s computer, an NVIDIA Jetson Orin Nano.'),
  live: clip('live', 'A drive along the corridor. The car records the two small pictures, and the large one is the result.'),
  cover: clip('cover', 'How many squares of the map are marked as an obstacle.'),
  gates: clip('gates', 'Three drives with the same rule. Only the source of the distance changes.'),
};

export const PURPOSE = [
  { t: 'The robots', d: 'Many affordable indoor robots carry the same two sensors as our car: a laser scanner that sees one flat slice of the room, and a depth camera.' },
  { t: 'What goes wrong', d: 'Glass and shiny floors make both of them miss things. The robot does not notice. An empty spot on its map looks like free floor, so it drives there.' },
  { t: 'What we wanted', d: 'Make such a robot safer with the sensors it already has, without drawing a map of every building by hand. A student team at NYU is now turning the car into an indoor delivery robot with Nokia Bell Labs.' },
];

export const OPTIONS = [
  { t: 'Draw the map by hand', d: 'I got the floor plan from campus safety, cleaned it up and loaded it into the car. It worked for one corridor. It knew nothing about chairs or people, and the next building would need the same work again. Not every building has a digital plan, or wants to hand it out.' },
  { t: 'Use the university’s cluster', d: 'I asked PhD students and computer vision professors in our robotics lab, and this was the advice. I tested it, and the answer came back 150 ms late. At the speed we had planned, the car would have driven 6 to 8 inches without seeing anything, and up to twice that when it changed from one Wi-Fi point to the next.' },
  { t: 'Buy a 3D LiDAR', d: 'It was more than we could spend, and its laser goes through glass just like the one we had.' },
];

export const MODEL_FACTS: Fact[] = [
  { label: 'Memory', before: '6.5 GB', after: '2.7 GB', note: 'Of the 8 GB that the whole car shares' },
  { label: 'Pictures a second', before: '22', after: '218', note: 'Fast enough for every picture the camera takes' },
  { label: 'Size', after: '5.3 M', note: 'Parameters, in one network for both distance and type of object' },
];

export const RESULT_FACTS: Fact[] = [
  { label: 'In our glass corridor', after: '+55%', note: 'More obstacle area on the map than with LiDAR alone, measured with a larger model on a recording' },
  { label: 'With people walking around', after: '+110%', note: 'The same comparison, on a public recording' },
  { label: 'Along the glass', after: '2×', note: 'As much wall on the map as with the depth camera alone' },
  { label: 'In the simulator, without LiDAR', after: '9 of 10', note: 'Drives with our small model reached the goal, without a collision. Perfect depth did no better' },
];

export const LIMITS = [
  { t: 'The last three feet', d: 'Very close to an obstacle, only 9% of the small model’s distances are about right. The larger model manages 71%. A separate safety check has to take over there.' },
  { t: 'Made for corridors', d: 'The scaling needs no preparation. The small model does: it learned from corridors, got better there and worse in ordinary rooms, so today it belongs on fixed routes.' },
  { t: 'Three drives', d: 'The test on the real car was one drive for each sensor. The next step is at least 15 drives, with the distance to the glass measured by tape.' },
];

export const CREDITS = [
  { t: 'Nishant Pushparaju', d: 'First author. I found that the scale was the fault and that the working pixels could correct it. I built the first training pipeline, chose the network for the small model, and ran the corridor tests and the map study. The final versions were trained as a team.' },
  { t: 'Prof. Aliasghar Arab', d: 'My advisor at ASAS Labs and co-author of the paper.' },
  { t: 'Nokia Bell Labs', d: 'Supported the work with an award to ASAS Labs, together with the NYU TAC program.' },
];

export const LINKS = [
  { k: 'GitHub', t: 'Code for the paper', d: 'Training, evaluation, the part that runs on the car, and the full change log.', href: CODE },
  { k: 'Hugging Face', t: 'The trained models', d: 'Free to download.', href: 'https://huggingface.co/collections/NishantPushparaju/bootstrap-perception-monocular-depth-models' },
  { k: 'arXiv', t: 'The first version', d: 'An earlier draft of the paper, under another title.', href: 'https://arxiv.org/abs/2603.28890' },
];

const icon = (t: string) => TOOLS.find((x) => x.t === t)!;
const nvidia = icon('NVIDIA CUDA').icon;
/** The company marks are the ones already used on the Hudson page; tools without a mark of their own get a small drawing. */
export const TOOL: Record<string, Tool> = {
  ros: icon('ROS 2'),
  torch: icon('PyTorch'),
  python: icon('Python'),
  hf: icon('Hugging Face'),
  jetson: { t: 'Jetson Orin Nano', icon: nvidia },
  trt: { t: 'TensorRT', icon: nvidia },
  sam: { t: 'SAM 2', icon: icon('Mask R-CNN').icon },
  yolo: { t: 'YOLOv8', icon: 'M2 5h3V3H0v6h2zM22 5h-3V3h5v6h-2zM2 19h3v2H0v-6h2zM22 19h-3v2h5v-6h-2zM8 8h8v8H8z' },
  da3: { t: 'Depth Anything 3', icon: 'M2 3h20v3H2zM5 8.500h14v3H5zM8 14h8v3H8zM10.500 19.500h3v2.500h-3z' },
  vit: { t: 'EfficientViT', icon: 'M1 1h6v6H1zM9 1h6v6H9zM17 1h6v6h-6zM1 9h6v6H1zM9 9h6v6H9zM1 17h6v6H1z' },
  nav2: { t: 'Nav2', icon: 'M12 1l9 21-9-5-9 5z' },
  slam: { t: 'SLAM Toolbox', icon: 'M1 4l7-3 8 3 7-3v19l-7 3-8-3-7 3zM8 3.500v14l1.500.600v-14zM15 6v14l1.500-.600v-14z' },
  gazebo: { t: 'Gazebo', icon: 'M12 0l10.500 6v12L12 24 1.500 18V6zM12 2.600L5 6.600l7 4 7-4zM3.800 8.700v8l7 4v-8zM20.200 8.700l-7 4v8l7-4z' },
  teensy: { t: 'Teensy 4.1', icon: 'M5 5h14v14H5zM8 1h1.500v3H8zM11.200 1h1.500v3h-1.500zM14.500 1H16v3h-1.500zM8 20h1.500v3H8zM11.200 20h1.500v3h-1.500zM14.500 20H16v3h-1.500zM1 8h3v1.500H1zM1 14.500h3V16H1zM20 8h3v1.500h-3zM20 14.500h3V16h-3z' },
  cvx: { t: 'CVXPY', icon: 'M2 3h2.200c0 9 3 15.500 7.800 15.500S19.800 12 19.800 3H22c0 10.500-3.800 18-10 18S2 13.500 2 3zM12 13.500a2 2 0 1 0 0 4 2 2 0 0 0 0-4z' },
  cpp: { t: 'C++', icon: 'M10 4.500a7.500 7.500 0 1 0 0 15 7.500 7.500 0 0 0 5-2l-2-2.200a4.500 4.500 0 1 1 0-6.600l2-2.200a7.500 7.500 0 0 0-5-2zM16 10h1.500V8.500H19V10h1.500v1.500H19V13h-1.500v-1.500H16zM18.500 14H20v-1.500h1.500V14H23v1.500h-1.500V17H20v-1.500h-1.500z' },
};
