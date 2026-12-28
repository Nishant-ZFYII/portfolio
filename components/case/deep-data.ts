import { PAGES } from '@/components/gokart/fan';
import type { Go } from '@/components/hudson/deep-data';
import type { Pick } from '@/components/hudson/picker';
import type { Tool } from '@/components/hudson/data';
import { CODE, NCHSB, PAPER, SITE, TOOL, V } from './data';
import { DOC, type Doc } from './train-data';

export const BASE = '/work/asas-labs/tof-depth-fusion';

export interface CasePage {
  slug: string;
  href: string;
  rail: string;
  /** chapter of the main page this one belongs to */
  chapter: string;
  title: string;
  line: string;
  /** one line for the cards */
  card: string;
  hero: string;
  /** the numbers under the headline */
  stats: { value: string; label: string }[];
  scenes: Pick[];
  end: { t: string; d: string; links: Go[] };
  /** exact pages of the documentation */
  docs: Doc[];
  /** the technical work, one plain sentence first */
  work: { t: string; d: string }[];
  tools: Tool[];
}

const page = (p: Omit<CasePage, 'href' | 'hero'>): CasePage => ({ ...p, href: `${BASE}/${p.slug}`, hero: `${V}/h-${p.slug}` });
const paper: Go = { k: 'IEEE Xplore', t: 'Read the paper', d: 'Six pages, published at IEEE CASE 2026.', href: PAPER };
const code: Go = { k: 'GitHub', t: 'See the code', d: 'Training, evaluation and the part that runs on the car.', href: CODE };
const site: Go = { k: 'Project site', t: 'Watch the drives', d: 'The recordings from the corridor, next to each other.', href: SITE };
export const PAPER_PICS = [2, 3, 1, 5].map((n) => `${PAGES}/case-${n}.jpg`);

export const DEEP: CasePage[] = [
  page({
    slug: 'blind-to-glass',
    rail: 'Blind to glass',
    chapter: 'glass',
    title: 'Why the car could not see glass',
    line: 'Two different sensors, and both missed the same wall. Before I could fix it, I had to understand why.',
    card: 'Where the laser goes, and why two sensors that agree can both be wrong.',
    stats: [
      { value: '45%', label: 'Of the depth picture was empty, on average' },
      { value: '12,384', label: 'Pictures I checked to be sure of that' },
      { value: '1 in 3', label: 'Readings where our method and the LiDAR were more than 5 feet apart' },
      { value: '7%', label: 'Readings where the two sensors disagreed, so neither warned about the glass' },
    ],
    scenes: [
      {
        clip: 'blind',
        name: 'Two cameras',
        k: 'What I saw',
        t: 'Almost half of the picture was missing.',
        d: 'The depth camera measures distance with its own infrared light. On glass, on shiny floor and far away, it gave no answer at all.',
        big: { v: '45%', l: 'of the pixels, on average' },
      },
      {
        clip: 'beams',
        name: 'The light',
        k: 'Why it happens',
        t: 'Glass sends the light somewhere else.',
        d: 'The LiDAR’s laser goes straight through. The depth camera’s light bounces away or leaves too. I found the reasons in the maker’s own manual, so no setting would have fixed it.',
      },
      {
        clip: 'outside',
        name: 'The map',
        k: 'What it did to the map',
        t: 'The map showed what was behind the glass.',
        d: 'Facing the glass, the laser reported 13.4 feet, because it was measuring what stood behind it. Our method later placed the glass at 10.4 feet in the same moment. I could not test driving on a map like that.',
      },
      {
        clip: 'laser',
        name: 'Replay',
        k: 'On the real car',
        t: 'The laser found the tables outside.',
        d: 'This is my own screen while I replayed one of our drives along the windows. Red is the laser, green and blue are the two depth models. On the window side the laser slips between the frames and marks the tables and chairs outside.',
        cap: 'A drive from March 2026, replayed on my computer.',
      },
      {
        clip: 'empty',
        name: 'Free floor',
        k: 'Why it is dangerous',
        t: 'An empty pixel looks like free floor.',
        d: 'The planner only avoids what is marked. Nothing came back from the glass, so nothing was marked, and the planned path led straight at it.',
      },
      {
        clip: 'agree',
        name: 'Agreement',
        k: 'What I took from it',
        t: 'Comparing the two sensors would not have warned me.',
        d: 'Checking one sensor against the other is a common safety idea. It only helps when the two fail in different places, and glass fools both.',
        n: 'From 1,131 comparisons in the paper.',
      },
    ],
    end: { t: 'So the fix had to come from somewhere else.', d: 'A normal camera does see the window frames, the reflections and the plants behind the glass. That was the way in.', links: [{ k: 'Next', t: 'One number per picture', d: 'How the good pixels repair the bad ones.', href: `${BASE}/one-number` }, paper, site] },
    docs: [DOC.sensor, DOC.hardware],
    work: [
      { t: 'Reading the sensor’s limits', d: 'The Orbbec Femto Bolt is a time-of-flight camera. It drops a pixel when the infrared return is too weak, too strong or mixed.' },
      { t: 'Counting the loss', d: 'I measured the share of invalid pixels over 12,384 frames, 410 seconds of driving.' },
      { t: 'Lining up two cameras', d: 'Depth and colour cameras see from two places. I lifted every depth pixel into 3D and projected it into the colour image, instead of just resizing one picture onto the other.' },
      { t: 'From pixel to map', d: 'I followed an empty pixel through the point cloud into the Nav2 costmap, where it leaves a cell free.' },
      { t: 'Sensors that fail together', d: 'LiDAR and depth camera disagreed on 7% of the samples. LiDAR and the fused depth differed by more than 1.5 m on 33%.' },
      { t: 'Mapping', d: 'SLAM Toolbox built the maps from each source, so the glass side could be compared.' },
    ],
    tools: [TOOL.ros, TOOL.slam, TOOL.nav2, TOOL.python, TOOL.jetson],
  }),
  page({
    slug: 'one-number',
    rail: 'One number',
    chapter: 'idea',
    title: 'One number per picture',
    line: 'A camera model can guess the shape of a room but not its size. The depth pixels that still worked could tell me the size.',
    card: 'The idea behind the paper, shown on one picture from the glass corridor.',
    stats: [
      { value: '−86%', label: 'Depth error, from changing one number' },
      { value: '22%', label: 'Of the depth pixels were enough, in the hardest stretch' },
      { value: '459', label: 'Corridor pictures used to test the idea' },
      { value: '0', label: 'Calibration steps before a drive' },
    ],
    scenes: [
      {
        clip: 'size',
        name: 'The size',
        k: 'Finding the fault',
        t: 'The large model was 14 feet off in our corridor.',
        d: 'Before looking for a better model, I checked whether only the scale was wrong. I kept the same model, corrected its scale, and most of the error was gone.',
        big: { v: '14.1 → 1.9 ft', l: 'typical error' },
      },
      {
        clip: 'steps',
        name: 'Step by step',
        k: 'The idea',
        t: 'The good pixels tell the model how big things are.',
        d: 'Where both have a value, divide the real distance by the guessed one and take the middle value. That one number turns the whole guess into real distances.',
      },
      {
        clip: 'keep',
        name: 'What to keep',
        k: 'The rule',
        t: 'Real measurements always win over the model.',
        d: 'Every working depth pixel is kept, and the model only fills the empty ones. That lets it add a wall the laser looks straight through, without replacing anything that was measured.',
      },
      {
        clip: 'live',
        name: 'In motion',
        k: 'The result',
        t: 'The holes are filled while the car drives.',
        d: 'A new number is worked out for every picture, so nobody has to calibrate the camera first or hold up a test pattern.',
      },
      {
        clip: 'places',
        name: 'Other places',
        k: 'Around the building',
        t: 'Other parts of the building left holes too.',
        d: 'White corridors, an open door with windows behind it, bar stools with thin legs: the depth camera left holes in all of them, and the same method filled them.',
        cap: 'Filled in here by the larger model, Depth Anything 3 Small.',
      },
    ],
    end: { t: 'It worked, but only with a large model.', d: 'The car’s computer had no room for one, so the next job was to make it small.', links: [{ k: 'Next', t: 'A smaller model', d: 'From a set of large models to one small one.', href: `${BASE}/a-smaller-model` }, paper, code] },
    docs: [DOC.idea, DOC.fusion],
    work: [
      { t: 'Scale from the good pixels', d: 'Per frame, the scale is the median of measured depth divided by predicted depth, over all valid pixels.' },
      { t: 'What counts as valid', d: 'A pixel is kept when its confidence is at least 0.5 and its depth is between 0.05 and 5 m.' },
      { t: 'Why the median', d: 'A few bad pixels at the edge of the glass do not pull it away, as they would pull an average.' },
      { t: 'Keeping the map open', d: 'Each point is moved into the car’s frame, and only heights from 0.05 to 2.0 m go on the map. Without that, floor and ceiling would fill it completely.' },
      { t: 'Into the planner', d: 'The repaired picture is published as an ordinary point cloud. Nav2 already understands those, so its code did not have to change.' },
      { t: 'Testing the teacher', d: 'I wrote down what each outcome would mean, then ran the teacher (DA3-Metric-Large) directly on 459 corridor frames. RMSE was 4.302 m with its own formula and 0.586 m with the median. Both are measured where the depth camera had a value. For the holes, the evidence is the map of the glass wall and the stop test on the car.' },
      { t: 'No calibration step', d: 'It needs no target, no recording made beforehand and no outside measurement.' },
    ],
    tools: [TOOL.da3, TOOL.torch, TOOL.ros, TOOL.nav2, TOOL.python],
  }),
  page({
    slug: 'a-smaller-model',
    rail: 'A smaller model',
    chapter: 'model',
    title: 'A model small enough for the car',
    line: 'The large models filled the car’s computer on their own. We trained a small one to copy their answers, and it took nine versions.',
    card: 'A mistake with units, 1,159 missing answers, and a version that scored better and did worse.',
    stats: [
      { value: '10×', label: 'Faster than the large models' },
      { value: '−58%', label: 'Memory on the car’s computer' },
      { value: '−56%', label: 'Depth error from the third to the sixth version' },
      { value: '6× smaller', label: 'Than DA3-Small, with about the same score in ordinary rooms' },
    ],
    scenes: [
      {
        clip: 'memory',
        name: 'Memory',
        k: 'The limit',
        t: 'The large models left too little memory for driving.',
        d: 'Mapping, planning and steering share the same 8 GB. With the large models there was almost nothing left for them, and in my first tests the board switched itself off.',
        big: { v: '6.5 → 2.7 GB', l: '' },
      },
      {
        clip: 'units',
        name: 'Units',
        k: 'First version',
        t: 'The first test said 247 feet of error.',
        d: 'No room is that big, so I looked at the numbers before touching the model. The large model we were copying gave distances without a unit, and our test read them as meters. The small model had not failed to learn. I switched to a large one that answers in meters.',
      },
      {
        clip: 'labels',
        name: 'Missing answers',
        k: 'A quiet fault',
        t: 'None of the training pictures had an answer to copy.',
        d: 'The small model was still far off, so I followed the training data back to its source. The large model had only gone through the 290 test pictures, not the 1,159 we trained on. I had it do all of them and trained again.',
        n: 'Nothing had crashed, and no message said so.',
      },
      {
        clip: 'versions',
        name: 'Versions',
        k: 'Getting better',
        t: 'Less than half the error in four versions.',
        d: 'I had found a stronger network, and the team had worked out a better way to train. V4 put the two together, and more varied pictures did the rest.',
        big: { v: '3.8 → 1.7 ft', l: 'typical error' },
      },
      {
        clip: 'worse',
        name: 'V5',
        k: 'The surprise',
        t: 'V5 scored better, but not in our corridor.',
        d: 'It did better on the public test photos, so we expected a better robot. I also tested it on pictures from our own corridor, and there it was clearly worse. From then on, every version was also tested in our corridor.',
      },
      {
        clip: 'nine',
        name: 'Side by side',
        k: 'What they see',
        t: 'Four versions on the same drive.',
        d: 'The measured pixels are the same in every picture. What differs is what each version fills in: V5 and V6 learned from rooms, V7 and V9 also from corridors.',
        cap: 'No pictures were kept of V1 to V4 and V8.',
      },
      {
        clip: 'rooms',
        name: 'V9',
        k: 'The trade',
        t: 'We made it a specialist.',
        d: 'V9 first learned from many rooms and then only from corridors. It got better in corridors and worse in ordinary rooms, so we keep it to fixed routes. Training on both at once had made things worse.',
        cap: 'Both lower pictures include what the depth camera measured itself. The rest comes from the model.',
      },
    ],
    end: { t: 'It fits, and more than 3 GB are free again for driving.', d: 'That is what made the test on the real car possible.', links: [{ k: 'Next', t: 'On the car', d: 'What the planner sees now, and three drives along the glass.', href: `${BASE}/on-the-car` }, { k: 'Hugging Face', t: 'Get the models', d: 'The trained versions, free to download.', href: 'https://huggingface.co/collections/NishantPushparaju/bootstrap-perception-monocular-depth-models' }, code] },
    docs: [DOC.training, DOC.teach],
    work: [
      { t: 'Learning from larger models', d: 'DA3-Metric-Large teaches distance. YOLOv8 with SAM 2 labels people and furniture, and simple depth rules label floor, wall and glass. The student is EfficientViT-B1 with 5.31 M parameters. The last corridor step learns from measured depth.' },
      { t: 'Two tasks in one network', d: 'Distance and object type share one encoder. The second one is there for safety: a robot should keep more distance to a person than to a wall. In my runs the learned weights of the two tasks ran away, so we gave them a limit (−2 to 2). Equal, fixed weights failed too.' },
      { t: 'Which pictures, and why', d: 'PhD students in our lab helped me choose. NYU Depth V2 for ordinary rooms, SUN RGB-D and DIODE for other textures and light, LILocBench for corridors. Our own corridor was only for testing.' },
      { t: 'Not just an average', d: 'A lazy model could answer with one typical distance everywhere. So we compared the shape of each picture with the measured one. For V5, the correlation was 0.91.' },
      { t: 'Checks before training', d: 'The teacher is tested on five pictures with known distances before it labels the rest. The job stops by itself if units, shape or scale look wrong.' },
      { t: 'Bigger was not better', d: 'I also trained a network three times larger. On the 290 test photos its distances were about 5% worse, so we kept the small one and improved the data instead.' },
      { t: 'Two scores', d: 'From V4 on, every version was measured on the public set and on 459 frames from our own corridor.' },
      { t: 'On the Jetson', d: 'Exported to TensorRT at half precision: 4.6 ms per picture. The camera’s 30 pictures a second set the pace.' },
    ],
    tools: [TOOL.torch, TOOL.vit, TOOL.da3, TOOL.yolo, TOOL.sam, TOOL.trt, TOOL.jetson, TOOL.hf],
  }),
  page({
    slug: 'on-the-car',
    rail: 'On the car',
    chapter: 'car',
    title: 'What changed on the car',
    line: 'A better depth picture only matters if the car drives differently. These are the tests of that, and where it still falls short.',
    card: 'More obstacles on the map, three drives along the glass, and the last three feet.',
    stats: [
      { value: '+55%', label: 'Obstacle area on the map, compared with LiDAR alone' },
      { value: '+110%', label: 'The same, with people walking around' },
      { value: '2×', label: 'As much wall along the glass' },
      { value: '9 of 10', label: 'Simulated drives reached the goal, with no collision' },
    ],
    scenes: [
      {
        clip: 'cover',
        name: 'The map',
        k: 'In the corridor',
        t: 'More of the corridor is on the map.',
        d: 'I replayed a recording from the corridor and counted what ended up on the map the car plans with. This was done with a larger model, before the small one took over.',
        big: { v: '+55%', l: 'compared with LiDAR alone' },
      },
      {
        clip: 'person',
        name: 'A person',
        k: 'With people',
        t: 'The LiDAR hardly notices a person.',
        d: 'It scans one flat slice, so somebody walking by is a few dots. With depth added, the whole person is on the map.',
      },
      {
        clip: 'walls',
        name: 'The walls',
        k: 'Along the glass',
        t: 'Twice as much wall in the map.',
        d: 'Both maps come from the same camera on the same drive. The left one uses only what the camera measured.',
      },
      {
        clip: 'sim',
        name: 'Simulator',
        k: 'First test drives',
        t: 'It reached the goal 9 times out of 10.',
        d: 'The LiDAR was not allowed to help here, so the car had to find the walls with our small model alone. With perfect depth it also managed 9. The one miss was the planner running out of time, not a crash.',
      },
      {
        clip: 'gates',
        name: 'Three drives',
        k: 'On the real car',
        t: 'With our method, the car stopped.',
        d: 'In each drive, one source alone decided whether the car may move on. The LiDAR and the plain depth camera kept reporting enough free space. Our method read 3.8 feet, just under the limit, and the car stopped.',
      },
      {
        clip: 'yard',
        name: 'Up close',
        k: 'What is still weak',
        t: 'It is not reliable in the last three feet.',
        d: 'I tested this range on its own, because it decides whether the car hits something. This close, the larger model is still clearly better than our small one.',
      },
    ],
    end: { t: 'A student team is taking it further.', d: 'They are turning the car into an indoor delivery robot, and they use our method to map other corridors on campus.', links: [paper, site, { k: 'The car', t: 'See how it was built', d: 'Steering, planning and an emergency stop.', href: NCHSB }] },
    docs: [DOC.v9, DOC.short],
    work: [
      { t: 'What reaches the planner', d: 'Occupied cells in the live costmap: 2,295 with LiDAR, 3,061 with raw depth added, 3,546 with DA3-Small depth added.' },
      { t: 'Can the model work alone?', d: 'No. By itself it found 76.7% of the reference obstacles, so it only ever adds to the sensors.' },
      { t: 'Saying no to a feature', d: 'Different safety margins for people, glass and walls found nothing new and took 206 ms instead of 87 ms per frame. We only use them when needed.' },
      { t: 'Counting false alarms', d: 'Of the cells the reference calls free, 5.2% were marked as an obstacle. Some are real things the LiDAR cannot see, so I sorted them by cause.' },
      { t: 'The stop rule', d: 'The car moves at 0.3 m/s and only while more than 1.2 m is free in a cone of 25° to each side. The fused reading reached 1.15 m, LiDAR 1.52 m and raw depth 1.41 m.' },
      { t: 'Leaving out a good number', d: 'An early table showed a large gain in localization. I found that the recordings had been played at different speeds, so I took it out before the final version.' },
    ],
    tools: [TOOL.ros, TOOL.nav2, TOOL.slam, TOOL.gazebo, TOOL.jetson, TOOL.trt, TOOL.python],
  }),
];
