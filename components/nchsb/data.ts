import type { Clip, Fact } from '@/components/gokart/data';

export const V = '/videos/nchsb';
export const CODE = 'https://github.com/Nishant-ZFYII/NCHSB';
export const PAPER_PAGE = '/work/asas-labs/tof-depth-fusion';

export const HERO_STATS = [
  { value: 'Team of 3', label: 'That I led, from the first model to the real car', date: 'With Nokia Bell Labs' },
  { value: '1 week', label: 'Ahead of schedule with the car model', date: 'After one early decision' },
  { value: '9 of 10', label: 'Simulated drives reached the goal, with no collision', date: 'Published in our paper' },
  { value: '6 of 6', label: 'Test corridors mapped cleanly', date: 'In the simulator' },
];

export const RAIL = [
  { id: 'steering', num: '01', month: 'Model', rail: 'Steering' },
  { id: 'planning', num: '02', month: 'Drive', rail: 'Planning' },
  { id: 'line', num: '03', month: 'Speed', rail: 'Racing line' },
  { id: 'maps', num: '04', month: 'Map', rail: 'Maps' },
  { id: 'stop', num: '05', month: 'Safety', rail: 'Stop button' },
  { id: 'next', num: '06', month: 'Next', rail: 'The real corridor' },
];

const clip = (stem: string, caption: string): Clip => ({ stem: `${V}/${stem}`, ratio: '16 / 9', caption });
export const CLIPS = {
  tight: clip('tight', 'The car and a corridor of about 6 feet, drawn to scale.'),
  nav: clip('nav', 'The car driving itself around the corridor in the simulator, sped up.'),
  linkage: clip('linkage', 'The steering of a real car, and the version the simulator could use.'),
  corner: clip('corner', 'The same corner with the default planner and with the one I set up, for the car model in the simulator.'),
  stuck: clip('stuck', 'Simulation, sped up. Left: the simulator. Right: the map the car plans with.'),
  raceline: clip('raceline', 'One of my first lines and a later one, on the map of the course. Both are plans, not drives.'),
  maps: clip('maps', 'A map that fell apart, and the six finished ones.'),
  stopbtn: clip('stopbtn', 'Why the first stop button failed, and where I moved it.'),
};

export interface Story {
  problem: string;
  decision: string;
  result: string;
}
export const STORY: Record<'steering' | 'planning' | 'line' | 'maps' | 'stop', Story> = {
  steering: {
    problem: 'I started from the idea that an exact copy of the car would also drive like the real one, so I modeled the steering part by part. But then the simulator froze at start-up, and the team could not begin with navigation. Our weekly review was six days away and my advisor was out of reach. I asked the mechanical students and the self-driving team, but they had not run into it. Online, the advice was to reinstall everything.',
    decision: 'I turned that down, because nothing said it would help. I asked what the planner really needs to know. It needs the angle of each front wheel, not the forces inside the rods. I went through this with our contact at Nokia Bell Labs, and made the call to simplify the joints and keep the exact shape only for looks. My first version turned both wheels by the same angle, so I gave each wheel its own joint.',
    result: 'I checked it with the steering turned fully to both sides, and then on a figure eight. The team could start on navigation, and we moved on to the real car a week ahead of schedule. I recorded the working car and wrote the reasons down, and both Nokia Bell Labs and my advisor approved.',
  },
  planning: {
    problem: 'In tight corners, the default navigation drew turns our car could not follow. The steering swung from side to side, and the car ended up wedged against the wall. Testing stood still, and we had a week.',
    decision: 'Tuning the default settings would not have helped, because they start from the wrong kind of robot. I changed all three parts that assumed it: the route planner, the controller that follows the route, and what the car does when it is stuck.',
    result: 'Every route is now made of curves, with the turning limit of the simulated car built in. When it is stuck, it waits or backs up one foot instead of trying to spin. The same planner and type of controller later drove the simulator tests in our paper, and reached the goal in 9 of 10 drives.',
  },
  line: {
    problem: 'The shortest path is not the fastest one, and a line down the middle wastes the little space there is. My first tries were plainly wrong: one of them went straight through the solid block in the middle.',
    decision: 'I plotted every attempt over the map before letting the car near it. Then I wrote my own optimizer, which looks for a smooth line between the walls, and a planner in C++ that hands the line to the car.',
    result: 'A planned lap around the block, which the navigation software can load like any other route. It still came too close to the outer wall at the start, so for driving we kept the route planner from chapter 02.',
  },
  maps: {
    problem: 'In a plain corridor, every stretch of wall looks the same to the laser. The car mistook one part for another, and its map bent and folded over itself.',
    decision: 'I saw that the flat walls gave the laser nothing to recognize. So the test corridors got pillars and cabinets, at uneven distances, because a regular pattern would confuse it again. Then I tried trusting the wheels alone, and that made it worse: the map spread out like a fan. What worked was in between. The laser may correct the position, but only by a few inches at a time.',
    result: 'All six test corridors came out clean, from a simple straight one to a full loop.',
  },
  stop: {
    problem: 'Recording the camera filled the computer’s memory. The dashboard froze, the stop button on it did nothing, and the car drove on towards a glass wall until the handheld radio stopped it. It was one of three near misses in two hours.',
    decision: 'The team suggested cutting the time limit from 500 to 100 milliseconds. I turned that down, because a timer inside a frozen computer does not run, however short it is. A separate watchdog program on the same computer would have had the same weakness. The radio had worked because it did not go through that computer, so I built the emergency stop around it.',
    result: 'The stop now sits on the small microcontroller in front of the motor. The radio is wired directly to it and outranks the main computer, so the car can be stopped even when that computer is frozen.',
  },
};

export const FACTS: Record<'steering' | 'planning' | 'line' | 'maps' | 'stop', Fact[]> = {
  steering: [
    { label: 'Finished', after: '1 week early', note: 'On to the real car before the planned date' },
    { label: 'Cost of the simpler steering', after: '0.4 inches', note: 'Off the line on a figure eight: 4.7 inches, against 4.3 on paper for the exact model' },
    { label: 'Left until the review', after: '6 days', note: 'When I decided to simplify the model' },
  ],
  planning: [
    { label: 'Reached the goal', after: '9 of 10', note: 'Simulated drives in our paper, without a collision' },
    { label: 'Smallest turn it plans', after: '14 inches', note: 'For the car model in the simulator. The default assumed it could spin in place' },
    { label: 'When stuck', after: '1 foot back', note: 'It waits or reverses, instead of trying to spin' },
  ],
  line: [
    { label: 'Planned lap', after: '84 feet', note: 'Around the block, after early tries that went through it' },
    { label: 'Written by me', after: '2 programs', note: 'The optimizer in Python, the Nav2 planner in C++' },
  ],
  maps: [
    { label: 'Clean maps', after: '6 of 6', note: 'From a straight corridor to a full loop' },
    { label: 'Correction allowed', after: '6 inches', note: 'At a time, so that similar walls cannot pull the map apart' },
  ],
  stop: [
    { label: 'Where the stop lives', after: 'Teensy', note: 'The small microcontroller in front of the motor, not the dashboard' },
    { label: 'Needs the main computer', before: 'Yes', after: 'No', note: 'The radio is wired straight to the Teensy' },
    { label: 'Who wins', after: 'The radio', note: 'It outranks every command from the main computer' },
  ],
};

export const WORK = [
  { t: 'The robot model', d: 'A URDF with separate left and right steering joints, driven by an Ackermann controller in ros2_control. The inner wheel turns more than the outer one.' },
  { t: 'Navigation for a car', d: 'Smac Hybrid A* in place of NavFn, with Reeds-Shepp curves and a turning radius of at least 14 inches. MPPI in place of DWB, set to compare 2,000 paths, 2.8 seconds ahead, at 20 Hz. Reversing costs double, so the car only backs up when it has to.' },
  { t: 'Racing line', d: 'A quadratic program in CVXPY, solved offline, with a speed limit from tire grip for each point. Loaded by a global planner plugin for Nav2, written in C++.' },
  { t: 'Mapping', d: 'SLAM Toolbox with a narrow search window for scan matching, about 6 inches and 8.5 degrees, so that similar walls cannot pull the map apart.' },
  { t: 'A bridge for commands', d: 'Nav2 and the steering controller expect different message types and delivery settings, so commands never arrived and no error said why. A small node sits between them and translates.' },
  { t: 'Three ways to stop', d: 'I built the stop in three layers, and all three ran on the car. A breaker cuts the battery. The radio goes straight to the microcontroller and overrides everything. And the microcontroller stops the motor when fresh commands stop coming. After a stop, the car waits until someone resets it.' },
  { t: 'From simulator to car', d: 'A second package starts from the same planner and controller, with a lower speed limit. It uses real sensor drivers instead of Gazebo, and a Teensy 4.1 instead of simulated joints. The ELRS radio receiver is wired straight to the Teensy, not to the Jetson.' },
];

export const PART_OF = [
  { t: 'My part', d: 'I led a team of three. I built the simulation, the car model, the navigation setup, the racing line tools and the package that runs them on the car.' },
  { t: 'With the team', d: 'Bringing up the electronics and the sensors on the real car was shared work.' },
  { t: 'What it became', d: 'It became the test car for our IEEE paper. A student team at NYU now develops it into an indoor delivery robot with Nokia Bell Labs, and uses our method to map other corridors on campus.' },
];
