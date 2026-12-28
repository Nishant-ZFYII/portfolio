import type { Clip, Fact } from '@/components/gokart/data';
import type { Sheet } from '@/components/gokart/fan';
import type { Go } from '@/components/hudson/deep-data';
import type { Pick } from '@/components/hudson/picker';

export const V = '/videos/park';
export const I = '/images/park';
export const PAGE = '/work/asas-labs/park-survey';

export const RAIL = [
  { id: 'map', num: '01', month: 'Aug', rail: 'The park' },
  { id: 'list', num: '02', month: 'Dec', rail: 'The list' },
  { id: 'dog', num: '03', month: 'Dec', rail: 'Robot dog' },
  { id: 'checks', num: '04', month: 'Dec', rail: 'Ten checks' },
  { id: 'trust', num: '05', month: 'Dec', rail: 'How sure' },
  { id: 'guide', num: '06', month: 'Dec', rail: 'The guide' },
];

export const HERO_STATS = [
  { value: '178', label: 'Benches, lamps, bins and more, each with its place on the map', date: 'From the first drive' },
  { value: '10 checks', label: 'From railing height to shade on the benches', date: 'December 2026' },
  { value: '40 of 40', label: 'False objects from a robot dog, found and taken off the list', date: 'From the second drive' },
  { value: '350+', label: 'Engineers registered for the workshop that uses it', date: 'So far' },
];

export const JUMP: { href: string; k: string; t: string; loop?: string; img?: string; top?: boolean }[] = [
  { href: '#checks', k: 'Short clips', t: 'See the ten checks', loop: `${V}/checks` },
  { href: '#dog', k: 'What went wrong', t: 'The robot dog YOLO‑E took for a fire hydrant', img: `${V}/dog.jpg` },
  { href: '#explainer', k: 'Video, under 5 minutes', t: 'Watch the whole project', img: `${V}/project.jpg` },
  { href: '#docs', k: 'Paper and documentation', t: 'Read how it was done', img: `${I}/paper-5.jpg`, top: true },
];

export const OPEN_CLIP: Clip = {
  stem: `${V}/open`,
  ratio: '16 / 9',
  caption: 'Left: the go-kart in Hudson River Park, filmed on a phone. Right: the same paving in the 3D map made from the drive. People near the camera are blurred.',
};

export const LEVEL_CLIP: Clip = {
  stem: `${V}/level`,
  ratio: '4 / 1',
  caption: 'The whole park from the side, in true proportions. Blue is the path of the go-kart, first with the laser alone and then after the correction.',
};

export const PEOPLE_CLIP: Clip = {
  stem: `${V}/people`,
  ratio: '16 / 9',
  caption: 'Orange is everything the laser hit that was a person. A walker leaves a long trail, because the map adds up every scan.',
};

export const DOG_CLIP: Clip = {
  stem: `${V}/dog`,
  ratio: '16 / 9',
  caption: 'The names YOLO‑E gave the robot dog. Without a box, it was not counted in that picture. People are blurred.',
};

/** from the recording to something an engineer can use; `clip` is a short loop, its first picture is f-<clip>.jpg */
export const FLOW = [
  { t: 'Two recordings', d: '10,490 photos and 8,949 laser scans, picked from 558 GB', clip: 'kart' },
  { t: 'One level map', d: 'Scans lined up, corrected with gravity and GPS, people taken out', clip: 'lidar' },
  { t: 'A list of objects', d: 'Found in the photos by YOLO‑E, placed with the laser scans, checked by SigLIP 2', clip: 'boxes' },
  { t: 'Ten checks', d: 'Railings, width, slope, trip hazards, bumps, puddles, shade, lamps, signs and condition', clip: 'five' },
  { t: 'Ready to use', d: 'A 3D replay to click through, and files for mapping and drawing software', clip: 'click' },
];

export const MAP_FACTS: Fact[] = [
  { label: 'Map height at the far end', before: '−270 ft', after: '+10 ft', note: 'Compared with the start. By GPS the height changes by about 7 ft' },
  { label: 'People removed from the map', after: '97%', note: 'Tested on a 650-foot piece' },
];

export const LIST_CLIP: Clip = {
  stem: `${V}/list`,
  ratio: '16 / 9',
  caption: 'The list being made, replayed from the first drive. The green line is the path of the go-kart, and a label appears once an object is confirmed.',
};

export const KINDS = [
  { k: 'b', one: 'bench', t: 'benches', img: 'bench' },
  { k: 'l', one: 'street lamp', t: 'street lamps', img: 'lamp' },
  { k: 't', one: 'litter bin', t: 'litter bins', img: 'bin' },
  { k: 'u', one: 'utility cover', t: 'utility covers', img: 'cover' },
  { k: 's', one: 'sign', t: 'signs', img: 'sign' },
  { k: 'p', one: 'planter', t: 'planters', img: 'planter' },
  { k: 'r', one: 'bike rack', t: 'bike racks', img: 'rack' },
  { k: 'o', one: 'life ring', t: 'life rings', img: 'ring' },
];

export const DOG_STEPS = [
  { t: 'What YOLO‑E counted', n: 277, d: 'The 40 red dots are the robot dog, counted again and again as it walked ahead.' },
  { t: 'First fix: YOLO‑E again', n: 277, d: 'In some photos YOLO‑E had also drawn a “robot dog” box. I dropped every find under such a box. All 40 were still there.' },
  { t: 'Second fix: SigLIP 2', n: 237, d: 'SigLIP 2, a second model, compares up to eight photos of each object with the words on the list. It recognized the dog, and all 40 were taken out.' },
];

const RED = '#d9483b';
const YELLOW = '#fbe38a';
const GREEN = '#2f9e57';
const LIMIT: [string, string][] = [
  [GREEN, 'Fine'],
  [YELLOW, 'At the limit'],
  [RED, 'Past it'],
];

export const CHECKS: Pick[] = [
  {
    clip: 'railing',
    name: 'Railings',
    k: 'Check 1 of 10',
    t: 'Is the railing high enough?',
    d: 'Building codes ask for 42 inches where a guard is needed. This railing measures about half an inch less, and that is too small a gap for the LiDAR to settle.',
    big: { v: '41.5 in', l: 'typical height' },
    key: [
      [GREEN, 'Above 42 in'],
      [YELLOW, 'At 42 in'],
      [RED, 'Below'],
    ],
  },
  {
    clip: 'width',
    name: 'Width',
    k: 'Check 2 of 10',
    t: 'Can a wheelchair get through?',
    d: 'The path is usually 24 feet wide. At the tightest spot, the yellow patch in the picture, 4.6 feet are left. The accessibility minimum is 3 feet.',
    big: { v: '4.6 ft', l: 'at the tightest spot' },
    key: [
      [GREEN, '10 ft or more'],
      [YELLOW, '5 ft'],
      [RED, 'Under 3 ft'],
    ],
  },
  {
    clip: 'slope',
    name: 'Slope',
    k: 'Check 3 of 10',
    t: 'Does the path lean too much?',
    d: 'A path that leans sideways pulls a wheelchair off its line. The limit is 1 inch for every 4 feet, and 37 of the 515 places measured were clearly over it.',
    n: 'The piece in the picture has none of the 37.',
    big: { v: '37 of 515', l: 'places clearly lean too much' },
    key: LIMIT,
  },
  {
    clip: 'trip',
    name: 'Trip hazards',
    k: 'Check 4 of 10',
    t: 'Where could someone trip?',
    d: 'Raised edges are marked from half an inch up. Three are certain, all in the picture: two on a raised paver edge beside a litter bin, and one that is only the foot of a staircase.',
    big: { v: '3 certain', l: 'and 22 possible ones to look at' },
    key: [
      ['#12e07a', 'The edge'],
      [RED, 'Higher'],
      ['#2f6fae', 'Lower'],
    ],
  },
  {
    clip: 'rough',
    name: 'Bumps',
    k: 'Check 5 of 10',
    t: 'How bumpy is the ride?',
    d: 'Every 33 feet of path gets a score, worked out the way highways are scored. The score is good for ranking, so a crew knows where to look first.',
    big: { v: '24 of 94', l: 'pieces much rougher than usual' },
    key: [
      [GREEN, 'Smooth'],
      [YELLOW, 'Typical'],
      [RED, 'Rough'],
    ],
  },
  {
    clip: 'water',
    name: 'Puddles',
    k: 'Check 6 of 10',
    t: 'Where would water collect?',
    d: 'Low spots are found by filling the map with water on the computer. As a test I added my own puddles. It found all 12 that were 1.2 inches deep, but 4 of 12 at half that.',
    n: 'The weakest check: 9 of 12 on the second drive.',
    big: { v: '12 of 12', l: 'deeper test puddles found' },
    key: [['#5aa9e0', 'Water in a low spot']],
  },
  {
    clip: 'shade',
    name: 'Shade',
    k: 'Check 7 of 10',
    t: 'Which benches are in the sun?',
    d: 'The sun of 14 August moves across the trees in the map, from 9 am to 6 pm. At 9 am two thirds of the path is shaded, not counting the buildings. At 3 pm it is 28%.',
    big: { v: '21 of 52', l: 'benches in the sun at 3 pm' },
    key: [
      ['#ffeda3', 'Sun'],
      ['#1b5b45', 'Shade'],
    ],
  },
  {
    clip: 'lamps',
    name: 'Lamps',
    k: 'Check 8 of 10',
    t: 'How far apart are the lamps?',
    d: 'A longer gap can be a dark stretch, or a lamp YOLO‑E missed. So each long gap was searched again: the laser data for a pole, and the photos with Qwen3-VL. 13 missed lamps turned up.',
    n: 'Four of the 13 are in the picture.',
    big: { v: '53 ft', l: 'usual gap between lamps' },
    key: [
      ['#ffc94d', 'Already on the list'],
      ['#17d3ff', 'Found again'],
    ],
  },
  {
    clip: 'signs',
    name: 'Signs',
    k: 'Check 9 of 10',
    t: 'What do the signs say?',
    d: 'Two models, Florence-2 and Qwen3-VL, read several photos of each sign. A line only counts when at least two readings agree. Of 13 signs and life ring boxes, 5 were read in full and 6 in part.',
    big: { v: '11 of 13', l: 'read, at least in part' },
    key: [
      [RED, 'Rule'],
      ['#f5b942', 'Warning'],
      ['#4aa3ff', 'Information'],
    ],
  },
  {
    clip: 'condition',
    name: 'Condition',
    k: 'Check 10 of 10',
    t: 'Is anything broken?',
    d: 'SigLIP 2 looks for rust, broken parts, graffiti and overflowing bins, and Qwen3-VL has to agree. Nothing was flagged, but how often it would miss something has not been tested yet.',
    big: { v: '0 of 178', l: 'objects flagged' },
    key: [['#00c853', 'No damage seen']],
  },
  {
    clip: 'click',
    name: 'Photos',
    k: 'See for yourself',
    t: 'Click a spot, see the photo.',
    d: 'A coloured map is hard to check on its own. Click a point, and the camera photo that saw it best opens next to it. The pink dots are the points that belong to that photo.',
    n: 'The photo is enlarged here. About one point in ten was never seen by the camera.',
  },
];

export const RAILING_SPLIT = [
  { v: '11.3%', t: 'Clearly below' },
  { v: '87.5%', t: 'Too close to call' },
  { v: '1.2%', t: 'Clearly high enough' },
];

export const TWICE_FACTS: Fact[] = [
  { label: 'Found on both drives', before: '12%', after: '51%', note: '91 of 178 objects. The rest are not sorted yet: missed, hidden, moved or a wrong guess' },
  { label: 'Distance between the two finds', after: '2.6 ft', note: 'Typical, once the two maps are lined up' },
  { label: 'Difference in GPS', after: '17 ft', note: 'So the map is good for measuring in the park, but not for exact addresses' },
];

export const PAPER = '/papers/hudson-river-park-survey.pdf';

export const DIMOS_URL = 'https://github.com/dimensionalOS/dimos';
export const AUTOWARE_URL = 'https://autoware.org';

/** the six steps of the guide: what to do, and how */
export const STEPS = [
  { t: 'Look around the park', d: 'Open the 3D replay. Every check has its own tab, and a click on any spot opens the photo of it.' },
  { t: 'Choose what to look for', d: 'Add a word to the list, such as “bollard”, and set how far apart two of them have to be. Nothing has to be trained again.' },
  { t: 'Set the limit your office uses', d: 'Each limit is one number on one line. The reference card says which rule it comes from.' },
  { t: 'Run the check again', d: 'It takes between a few seconds and a few minutes on the 650-foot practice piece. Then compare the counts before and after.' },
  { t: 'Measure it yourself', d: 'Pick three railing heights, two widths and three lamp gaps by hand, and see how far off the computer is.' },
  { t: 'Hand it over', d: 'Open the results in GIS or CAD, and write one page: what to visit first, and what the survey could not see.' },
];

/** settings the guide lets an engineer change */
export const TUNE = [
  { t: 'Railing height', now: '42 in', to: '36 in', d: 'Most of this railing is close to 42 inches. With a different limit, “too close to call” becomes a clear answer.' },
  { t: 'Side slope', now: '1 in 48', to: '2%', d: 'The two sound the same, but 1 in 48 is 2.08%. The exercise shows which places that small gap moves.' },
  { t: 'Slope along the path', now: '1 in 20', to: '1 in 12', d: 'The first is where a path starts to count as a ramp. The second is the steepest a ramp may be.' },
  { t: 'Trip hazard', now: '½ in', to: '¼ in', d: 'The list gets longer, but the laser cannot measure a quarter inch. So the guide asks whether you would send a crew.' },
];

/** Put the public registration link between the quotes and the button on the page becomes a link. */
export const REGISTER: string = '';

/** Placeholders. After the workshop, replace `soon` with `href` to turn a card into a link. */
export const DOCS: Sheet[] = [
  { t: 'Workshop guide', d: '22 pages: the ideas behind each check, and every exercise step by step.', img: `${I}/guide-1.jpg`, soon: 'Public after the workshop' },
  { t: 'Reference card', d: 'The ten checks, the rule behind each one, and how exact it is.', img: `${I}/guide-18.jpg`, soon: 'Public after the workshop' },
  { t: 'Survey checklist', d: 'What to ask for when you order a survey like this.', img: `${I}/guide-20.jpg`, soon: 'Public after the workshop' },
];

export const WORK = [
  { t: 'Reading only what is needed', d: 'The two recordings are 558 GB. The photos and scans are read straight from cloud storage, and everything else is skipped, so about seven times less has to be downloaded.' },
  { t: 'Keeping the map level', d: 'KISS-ICP lines up the laser scans, but small errors add up and the map tips over. The direction of gravity from the motion sensor and the GPS height pull it level again.' },
  { t: 'Keeping only what stays', d: 'A point is kept only when it is seen from three positions of the go-kart, at least 20 inches apart. This also removes people standing next to a parked kart, because a parked kart has only one position.' },
  { t: 'Finding objects by name', d: 'YOLO‑E takes a list of words. Each find gets its place from the LiDAR points inside its outline, and needs three sightings.' },
  { t: 'A second opinion', d: 'SigLIP 2 compares up to eight photos of each object with the names. It caught the robot dog, and corrected a life ring that was listed as a sign.' },
  { t: 'Noticing a moved camera', d: 'Between the two drives the camera had been tilted by about 8.5 degrees, and nothing in the recording said so. I caught it from the edges and the horizon in the photos, and gave each drive its own calibration.' },
  { t: 'Testing the tests', d: 'I press test puddles into the map to see if the check finds them, and run it on flat ground, where it must find none. For the shade check, the shadows have to point away from the sun.' },
  { t: 'Photos inside the map', d: 'About nine in ten map points carry a photo in Rerun. Getting a click to work in all of the views took me four rounds.' },
  { t: 'Files engineers use', d: 'The point cloud and the objects are saved for GIS and CAD: LAZ, GeoPackage, Shapefile and DXF in New York’s own map grid, in feet, and KML for Google Earth.' },
];

export const MORE: Go[] = [
  { k: 'Same recording', t: 'Walk through the park in 3D', d: 'The same two drives, shown as a 3D scene you can move through.', href: '/work/asas-labs/hudson-river' },
  { k: 'The vehicle', t: 'The self-driving go‑kart', d: 'It drives a route on its own and stops for people.', href: '/work/asas-labs/autonomous-gokart' },
  { k: 'The lab', t: 'This project at ASAS Labs', d: 'The research page of the lab.', href: 'https://asas-labs.com/hudson-river-park.html' },
];
