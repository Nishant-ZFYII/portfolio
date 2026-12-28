import type { Clip, Fact } from '@/components/gokart/data';
import type { Plan } from '@/components/case/tech';
import type { Story } from '@/components/nchsb/data';
import type { Tool } from '@/components/hudson/data';
import type { Pick } from '@/components/onepage/picker';
import { TOOL } from '@/components/case/data';

export const V = '/videos/go2';
export const CODE = 'https://github.com/Nishant-ZFYII/rob6323_go2_project';
export const COURSE = 'https://machines-in-motion.github.io/RL_class_go2_project/';
export const TUTORIAL = 'https://github.com/machines-in-motion/rob6323_go2_project/blob/master/tutorial/tutorial.md';

export const HERO_STATS = [
  { value: '4,096', label: 'Robots that practiced at the same time', date: 'In simulation' },
  { value: '12 min', label: 'For one full training, 500 rounds', date: 'On NYU’s cluster' },
  { value: '96%', label: 'Of the full score for following the commanded speed', date: 'The goal of the course, met by two runs' },
  { value: 'Top 3', label: 'Among the three best of the course, picked for the real robot', date: 'Course at NYU' },
];

const clip = (stem: string, caption: string): Clip => ({ stem: `${V}/${stem}`, ratio: '16 / 9', caption });
export const CLIPS = {
  before: clip('before', 'Points for speed and turning only. It gets around, but its legs find no rhythm.'),
  after: clip('after', 'With all six rules. The green and blue arrows show where it should go and where it is going.'),
  score: clip('score', 'Two of our runs, redrawn from our training graph. The highest possible score is 50.'),
  paws: clip('paws', 'A drawing of the loophole, and of the rule on my branch that closes it.'),
  dip: clip('dip', 'A drawing of the false alarm. The red line is the same everywhere. The green one is set for each piece of ground.'),
  terrain: clip('terrain', 'The rough ground in Isaac Lab.'),
  friction: clip('friction', 'Training with friction in every joint.'),
  mujoco: clip('mujoco', 'The same kind of walk in MuJoCo, filmed from the screen. We pull the robot up with the mouse and set it down again.'),
  real: clip('real', 'Our policy on the Go2 in the lab.'),
};

/** Parts 1 to 6 of the course tutorial. */
export const RULES: Pick[] = [
  { stem: `${V}/smooth`, tab: 'Move smoothly', t: 'Rule 1: move smoothly', was: 'The commands to the motors jumped from one moment to the next, and the legs shook.', now: 'Every sudden change costs points. The legs move calmly.' },
  { stem: `${V}/motor`, tab: 'Push gently', t: 'Step 2: our own motor control', was: 'The simulator moved the legs with its own built-in control.', now: 'We calculate the force for all 12 motors ourselves, 200 times a second. It also gave us a place to add friction later.' },
  { stem: `${V}/stop`, tab: 'Falling ends the try', t: 'Rule 3: a fall ends the try', was: 'A try ended only when the body hit the floor or the robot flipped over. One that sank down on bent legs could carry on.', now: 'It also ends when the body gets too low. The robot has to stay up on its legs.' },
  { stem: `${V}/clock`, tab: 'Keep the beat', t: 'Rule 4: keep the beat', was: 'Every leg did what it wanted.', now: 'A clock says when each paw should be down, and each paw steps three times a second. Paws that cross step together, like in a trot.' },
  { stem: `${V}/body`, tab: 'Stay level', t: 'Rule 5: stay level', was: 'The body tipped, bounced and rolled.', now: 'All three cost points, and so do legs that move too fast.' },
  { stem: `${V}/feet`, tab: 'Lift the paws', t: 'Rule 6: lift the paws', was: 'The paws stayed close to the floor and dragged.', now: 'A paw on its way forward should rise about 3 inches, and must not touch the floor.' },
];

type Ch = 'paws' | 'fall' | 'bumps' | 'second' | 'real';
export const STORY: Record<Ch, Story> = {
  paws: {
    problem: 'The robot collected good points and still shuffled. It dragged its paws over the floor instead of lifting them. Stiffer motors looked like the quick fix, but they would only have pushed harder against the floor.',
    decision: 'I looked at what the rule really measured. Our shared version counted only the force that pushes straight up, so a paw that slid along lightly hardly showed. The rule on my branch counts the force in every direction. The touch sensor also numbers the paws differently from the robot, so I made sure that we read the right ones.',
    result: 'In my version, dragging a paw costs more points and lifting it costs none. Since then, I first check what a score really measures.',
  },
  fall: {
    problem: 'On uneven ground, tries ended too early, although the robot had not fallen. Our check compared the height of its body with one fixed number. A robot on a lower piece of ground was below that number, and counted as fallen.',
    decision: 'The easy way out was to leave the check off. I ran it that way for a while, but I did not want to keep it. A robot that may lie on its belly and still collect points learns the wrong thing, and on a real one it can burn out the motors. So I measured the height from the robot’s own piece of ground, and kept the checks for touching the floor and flipping over.',
    result: 'Higher or lower ground no longer counts as a fall, and real falls still end the try.',
  },
  bumps: {
    problem: 'I started with the ready-made rough ground of Isaac Lab. Robots appeared in the same spot, ran into each other and were out before their first step. My own first version still had bumps of 1 to 4 inches.',
    decision: 'I spread the robots over more pieces of ground and made the bumps much smaller, so that they could learn to walk first. Later I set the penalties too high, and in one run the robot simply stood still. A bad step cost more than a good one earned. I lowered the penalties again and paid more for speed.',
    result: 'It walks over bumps of less than half an inch. That is a first step: the 4 inches I started with are still open. In simulation this version also feels the ground around it with 187 measuring points. The version for the real robot had to do without them.',
  },
  second: {
    problem: 'A robot can learn the quirks of its simulator. The motors in Isaac Lab were perfect, and real joints have friction.',
    decision: 'We added friction to all 12 joints and changed its strength with every try, so that the robot could not get used to one value. We also put the policy into a second simulator, MuJoCo, that it had never seen.',
    result: 'With friction the score went down, as expected, because walking is harder that way. It learned to push harder and kept walking. In MuJoCo it kept the same rhythm, and it stood on its feet again after we had pulled it into the air.',
  },
  real: {
    problem: 'The three best policies of the course were allowed to run on the Go2 in the lab. Ours was one of them. Until then it had only walked in simulation.',
    decision: 'We used the version for flat ground, because it does not need to see the floor. It works with its joints, its balance, its speed and the command where to go.',
    result: 'It walked its first steps by itself. Then it went into a turn, lost its balance and fell over. Turning on a real floor is where I would continue.',
  },
};

export const FACTS: Record<'rules' | 'bumps', Fact[]> = {
  rules: [
    { label: 'Points for speed', after: '48.1', note: 'Goal of the course: 48. Highest possible: 50' },
    { label: 'Points for turning', after: '24.1', note: 'Goal of the course: 24. Highest possible: 25' },
    { label: 'One try', after: '20 seconds', note: 'Unless the robot falls before' },
  ],
  bumps: [
    { label: 'Pieces of ground', before: '100', after: '256', note: 'For 256 robots on rough ground' },
    { label: 'Measuring points', after: '187', note: 'On 5 by 3 feet around the robot, in simulation only' },
  ],
};

const X = [30, 225, 420, 615, 810, 1005];
const Y = [60, 165, 270, 375];
const w = (c: number, r: number): [number, number, number, number] => [X[c], Y[r], 155, 76];
const m = (c: number, r: number): [number, number, number, number] => [14 + c * 126, 14 + r * 96, 110, 54];
export const PLAN: Plan = {
  start: 'points',
  view: { w: '0 40 1190 430', m: '0 0 390 466' },
  lanes: { w: [], m: [] },
  blocks: [
    { id: 'command', t: ['Command'], s: 'where to go', kind: 'in', w: w(0, 0), m: m(0, 0), k: 'What goes in', d: 'Three numbers: how fast forward, how fast to the side, how fast to turn. They change from try to try, so the robot has to learn all directions.' },
    { id: 'feel', t: ['What it', 'feels'], s: 'joints and balance', kind: 'in', w: w(0, 1), m: m(1, 0), k: 'What goes in', d: 'Position and speed of all 12 joints, the speed of the body, which way is down, and its own last move.', big: { v: '52', l: 'Numbers go into the network each time, with the command and the clock' } },
    { id: 'clock', t: ['Gait clock'], s: '3 Hz per paw', kind: 'ours', w: w(0, 2), m: m(2, 0), k: 'From the course guide, built in by us', d: 'One value for each paw that says where it should be in its step. Two paws that cross share the same beat.' },
    { id: 'policy', t: ['The policy'], s: 'a small network', kind: 'step', w: w(1, 1), m: m(1, 1), k: 'Trained by us', d: 'A neural network with three layers (256, 128, 64). It decides where each of the 12 joints should go next.', big: { v: '50 times', l: 'It decides again every second' } },
    { id: 'pd', t: ['Motor', 'control'], s: 'PD, 200 Hz', kind: 'ours', w: w(2, 1), m: m(1, 2), k: 'From the course guide, built in by us', d: 'Turns “this joint should be there” into a force. The further away the joint is, the harder it pushes, and a second term keeps it from swinging back and forth.', big: { v: '200 times', l: 'Calculated every second' } },
    { id: 'friction', t: ['Friction'], s: 'new for every try', kind: 'ours', w: w(3, 1), m: m(1, 3), k: 'Written by us', d: 'Takes away some of the force, like a real gearbox does: a part that sets in as soon as the joint moves, and a part that grows with speed. Both are drawn at random for every try.' },
    { id: 'sim', t: ['Isaac Lab'], s: '4,096 robots', kind: 'step', w: w(4, 1), m: m(1, 4), k: 'Ready-made', d: 'NVIDIA’s simulator runs all the robots side by side on one graphics card.', big: { v: '4,096', l: 'Robots at once, 20 seconds for each try' } },
    { id: 'falls', t: ['Fall check'], s: 'starts a new try', kind: 'ours', w: w(5, 1), m: m(2, 4), k: 'Extended by us', d: 'Ends the try when the body touches the floor or flips over. We added the height. On rough ground, the height counts from the robot’s own piece of ground. That part is mine.' },
    { id: 'points', t: ['The rules'], s: 'points for a step', kind: 'ours', w: w(4, 2), m: m(0, 4), k: 'Built in and tuned by us', d: 'Two rewards for following the command, the others for how it walks: smooth, level, on the beat, with lifted paws. Every rule has a weight. We tried many until they worked together.' },
    { id: 'ppo', t: ['PPO'], s: 'the learning', kind: 'step', w: w(3, 2), m: m(0, 2), k: 'Ready-made', d: 'The learning method, from the library rsl_rl. After every round it changes the network a little, towards the moves that earned more points.', big: { v: '500', l: 'Rounds for one training' } },
    { id: 'mujoco', t: ['MuJoCo'], s: 'second simulator', kind: 'out', w: w(1, 3), m: m(2, 2), k: 'The check', d: 'A different simulator, only for testing. If the walk had relied on a quirk of the first one, it would show here.' },
    { id: 'robot', t: ['Real Go2'], s: 'in the lab', kind: 'out', w: w(2, 3), m: m(2, 3), k: 'Where it ends', d: 'A Unitree Go2, the robot dog in the lab. It ran our policy after training, without learning any further.' },
  ],
  edges: [
    ['command', 'policy', 'M185 98H205V203H225', 'M69 68V90H195V110'],
    ['feel', 'policy', 'M185 203H225', 'M195 68V110'],
    ['clock', 'policy', 'M185 308H205V203H225', 'M321 68V90H195V110'],
    ['policy', 'pd', 'M380 203H420', 'M195 164V206'],
    ['pd', 'friction', 'M575 203H615', 'M195 260V302'],
    ['friction', 'sim', 'M770 203H810', 'M195 356V398'],
    ['sim', 'falls', 'M965 203H1005', 'M250 425H266'],
    ['sim', 'points', 'M887 241V270', 'M140 425H124'],
    ['points', 'ppo', 'M810 308H770', 'M69 398V260'],
    ['ppo', 'policy', 'M615 308H330V241', 'M69 206V137H140'],
    ['policy', 'mujoco', 'M280 241V375', 'M250 137H321V206'],
    ['policy', 'robot', 'M280 241V355H497V375', 'M250 137H383V329H376'],
  ],
};

/** the names a robotics engineer looks for */
export const METHODS = [
  { t: 'PPO in Isaac Lab', d: 'rsl_rl, 4,096 environments, 500 iterations. Actor and critic are MLPs with 256, 128 and 64 units and 52 observations, 239 on rough ground.' },
  { t: 'Explicit PD torque control', d: 'Kp 20, Kd 0.5, at 200 Hz, with the policy at 50 Hz. The implicit actuator is switched off.' },
  { t: 'Raibert heuristic', d: 'Foot placement targets from the commanded velocity, with a 3 Hz trot clock and a phase offset of 0.5 for diagonal pairs.' },
  { t: 'Contact shaping', d: 'On my branch, the 3D norm of the contact force during swing. The shared version uses the vertical part. Both have separate indices for the articulation and the contact sensor.' },
  { t: 'Action rate penalty', d: 'First and second differences of the actions, over a buffer of the last three.' },
  { t: 'Actuator friction', d: 'Smoothed stiction with tanh, plus viscous drag. Fs up to 2.5 and μv up to 0.3, drawn again for every episode.' },
  { t: 'Terrain', d: 'Generated height field with 16 × 16 tiles of 8 m, a RayCaster height scanner, and terminations relative to the tile origin.' },
  { t: 'Sim-to-sim', d: 'The policy trained in Isaac Lab, replayed in MuJoCo.' },
  { t: 'Slurm', d: 'Training jobs on NYU’s cluster, compared in TensorBoard.' },
];

export const PART_OF = [
  { t: 'What I did', d: 'I built all six steps on my own branch, and most of the version for rough ground: the terrain, the fall check, the start positions and the new weights.' },
  { t: 'What we did together', d: 'We were three. We trained and compared the runs together, added friction, and took the policy into MuJoCo and onto the robot.' },
  { t: 'What was there', d: 'The course gave us a basic version that only rewards speed and turning, and a tutorial for the six steps. Friction and rough ground were optional.' },
];

export const TOOLS: Tool[] = [
  { t: 'Isaac Lab', icon: TOOL.trt.icon },
  TOOL.torch,
  TOOL.python,
  { t: 'MuJoCo', icon: 'M2 20V4h3.200L12 13.500 18.800 4H22v16h-3.200V9.500L12 18.800 5.200 9.500V20z' },
  { t: 'rsl_rl (PPO)', icon: 'M12 2a10 10 0 0 1 9.500 7H18.200A7 7 0 0 0 5.600 9.200L8 11.500H1V4.500l2.400 2.400A10 10 0 0 1 12 2zM12 22a10 10 0 0 1-9.500-7h3.300a7 7 0 0 0 12.600-.2L16 12.500h7v7l-2.400-2.400A10 10 0 0 1 12 22z' },
  { t: 'TensorBoard', icon: 'M2 2h2.600v17.400H22V22H2zM7 15l4-6 3.500 3.500L20 4l2 1.300-7 10.700-3.600-3.600L9 16.300z' },
  { t: 'Slurm', icon: 'M2 3h20v5H2zM2 10h20v5H2zM2 17h20v5H2zM5 5v1h2V5zM5 12v1h2v-1zM5 19v1h2v-1z' },
  { t: 'Unitree Go2', icon: 'M2 7h15l2-3h3v5h-3l-1 3 2 4-2 5h-2.500l1.500-5-2.500-3H8l-2 3.500L8 21H5.500L3 16.500 5 12 2 10z' },
];
