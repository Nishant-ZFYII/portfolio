import type { Clip, Fact } from '@/components/gokart/data';
import type { Story } from '@/components/nchsb/data';
import type { Tool } from '@/components/hudson/data';
import { TOOL } from '@/components/case/data';
import { makePlan } from '@/components/onepage/plan';

export const V = '/videos/choir';
export const CODE = 'https://github.com/aojedao/AdvancedMechatronics/tree/swarmIRL';
export const UPSTREAM = 'https://github.com/OPT4SMART/ChoiRbot';

export const HERO_STATS = [
  { value: '2 + 1', label: 'Two robots that we built, and one in simulation', date: 'All in one team' },
  { value: '0.31%', label: 'Position error after 120 commands, from wheels and gyro only', date: 'Measured by hand, with a tape' },
  { value: '25', label: 'Looks at the floor every second', date: 'By the camera above' },
  { value: '8 cores', label: 'In one tiny chip, so an urgent job can have its own', date: 'Parallax Propeller' },
];

const clip = (stem: string, caption: string, ratio = '16 / 9'): Clip => ({ stem: `${V}/${stem}`, ratio, caption });
export const CLIPS = {
  explode: clip('explode', 'Both robots in CAD, opened up. The square boards on top are for the camera.', '1366 / 562'),
  floor: clip('floor', 'Both robots on their way to the places they were given.'),
  above: clip('above', 'The same moment, seen by the camera above. The white marker on the floor is the zero point.'),
  count: clip('count', 'A drawing of the memory. The numbers are examples.'),
  gyro: clip('gyro', 'A drawing of the two places where the same sensor was shown.'),
  circle: clip('circle', 'A drawing of both formulas, seen from above.'),
  minus: clip('minus', 'The stop command, before and after the fix.'),
  tasks: clip('tasks', 'A drawing of the table in which the robots agree on who goes where.'),
};

type Ch = 'count' | 'gyro' | 'camera' | 'circle' | 'stop' | 'tasks';
export const STORY: Record<Ch, Story> = {
  count: {
    problem: 'One robot steers by counting the turns of its wheels. Again and again its right wheel suddenly jerked or ran backwards. It looked like bad tuning or a noisy motor.',
    decision: 'I took everything away that could be the reason. I lifted the robot off the ground, switched the motors off, turned the wheel slowly by hand and watched the number. It still jumped. So it was not the motor and not the tuning. In the memory map I saw that the wheel count was stored right behind the working memory of the core that counts. That memory was too small, and the core wrote over its edge into the count.',
    result: 'After that, the right wheel followed the left one, and the robot drove straight. A controller that behaves strangely may only be doing what a wrong number tells it.',
  },
  gyro: {
    problem: 'Straight lines worked now, but every turn was off, and always by about the same amount. The robot’s debug window showed 0.00 for the gyro when it stood still, so the sensor looked fine.',
    decision: 'I compared the number in that window with the number that arrived at the laptop. They came from different places. The window showed a value that no part of the program ever filled in. The laptop received the raw value, without the correction for the small error that every gyro has.',
    result: 'Now the corrected value is sent, and the robot measures its own error for two seconds before it starts. After 120 commands the position was off by 0.31%, which I measured with a tape.',
  },
  camera: {
    problem: 'Counting wheel turns is not enough for two robots. Small errors add up, and neither of them knows where the other one is.',
    decision: 'We put a camera above the floor and a printed marker on each robot. I rewrote the program that finds the markers. A third marker lies on the floor, and every position is measured from it, so the camera can stand anywhere. Daylight kept changing the picture. We moved to a room without windows.',
    result: 'The camera became the only sense the robots need. It looks 25 times a second and tells every robot where it is and which way it faces.',
  },
  circle: {
    problem: 'In simulation, the robots drove to their goals. On the floor, they circled around them. The team changed the settings again and again, by factors of a thousand.',
    decision: 'I asked everybody to stop tuning and read the formula line by line. The turn was worked out for a speed of 0.02 meters a second. A few lines later the speed was set again, to as much as 0.2. That line had come in while we were tuning. So the robot drove up to ten times faster than its turn was made for.',
    result: 'I wrote a version that uses one speed for both. For the demo, the team kept the first formula and made the turn stronger. We also learned that a real motor needs a certain push before it moves at all, which the simulation had never told us.',
  },
  stop: {
    problem: 'A robot sometimes drove on although it had been told to stop. We had already added five different fixes, and some of them blocked each other.',
    decision: 'We printed what was really sent. The robot stopped when it read the text “0.00, 0.00, 0.00”. For a turn of zero the other way round, the computer writes “-0.00”. It means the same number, but it is a different text.',
    result: 'Now the computer compares the numbers, not the text, and always sends a clean zero. The better place for a stop is the robot itself: a timer that cuts the motors when no new command has come for a moment. That is how I would start next time.',
  },
  tasks: {
    problem: 'The robots should agree among themselves who drives where. For the first tests I had given each robot one fixed place. When we went back to free choice, the program crashed within seconds.',
    decision: 'Leaving the fixed list in would have been the easy demo, but then there is nothing left to decide. I read the open-source code and found that I had used one number for two things: the number of the robot and the number of the place. All places were written into the same row of the table. I gave the places their own numbers and added a check for the edges of the table.',
    result: 'In my version, every place had its own row again. For the demo on the floor we went back to one fixed place for each robot.',
  },
};

export const FACTS: Record<'camera', Fact[]> = {
  camera: [
    { label: 'Markers', after: '3', note: 'One on each robot, one on the floor' },
    { label: 'Size of a marker', after: '6 inches', note: 'Large enough to be read from above' },
    { label: 'Pictures to calibrate the camera', after: '40', note: 'Of a checkerboard' },
  ],
};

export const PLAN = makePlan(
  'finder',
  [
    { id: 'camera', t: ['Camera'], s: 'above the floor', kind: 'in', w: [0, 0], m: [0, 0], k: 'What comes in', d: 'A normal USB camera on a tripod. It is the only sensor in the last version. What the robots measure themselves is no longer used for driving.' },
    { id: 'finder', t: ['Marker', 'finder'], s: 'ArUco, OpenCV', kind: 'ours', w: [1, 0], m: [1, 0], k: 'Mostly written by me', d: 'Finds the markers in the picture and works out the position and direction of each robot, measured from the marker on the floor.', big: { v: '25', l: 'Times a second' } },
    { id: 'table', t: ['List of', 'places'], s: 'who may go where', kind: 'ours', w: [2, 1], m: [2, 1], k: 'Changed by us', d: 'Comes with ChoiRbot, where the places are random. We replaced them with real places that the camera can see, and with a clear rule which robot may go there.' },
    { id: 'guide', t: ['The', 'agreement'], s: 'distributed simplex', kind: 'step', w: [2, 0], m: [1, 1], k: 'Ready-made', d: 'The heart of ChoiRbot. Every robot has its own copy of this program. They exchange messages until all of them have the same plan with the shortest way in total.' },
    { id: 'drive', t: ['Drive to', 'the goal'], s: '100 Hz', kind: 'ours', w: [3, 0], m: [1, 2], k: 'Changed by us', d: 'Compares where the robot is with where it should be, and turns that into a speed and a turn. The formula with the two different speeds is here.', big: { v: '2 inches', l: 'This close counts as arrived' } },
    { id: 'sim', t: ['Third robot'], s: 'Gazebo', kind: 'out', w: [3, 1], m: [2, 2], k: 'In simulation', d: 'A TurtleBot3 in Gazebo. It takes part in the agreement like the two real ones.' },
    { id: 'radio', t: ['Radio', 'bridge'], s: 'Bluetooth LE', kind: 'ours', w: [4, 0], m: [1, 3], k: 'Written by the team', d: 'Turns the ROS command into a short text and sends it to each robot, up to ten times a second. When a link breaks, it connects again.' },
    { id: 'pan', t: ['Pandebono'], s: 'Arduino Nano 33 BLE', kind: 'ours', w: [5, 0], m: [2, 3], k: 'Robot 1', d: 'The yellow and blue one, cut from acrylic. An Arduino with Bluetooth on board reads the command and drives two motors.' },
    { id: 'esp', t: ['ESP32'], s: 'Bluetooth to cable', kind: 'ours', w: [4, 1], m: [1, 4], k: 'Written by the team', d: 'The Propeller chip has no radio. The ESP32 receives the command and passes it on through a cable.' },
    { id: 'mate', t: ['Mate'], s: 'Parallax Propeller', kind: 'ours', w: [5, 1], m: [2, 4], k: 'Robot 2', d: 'The metal one with printed wheels. Its chip has eight small cores and no interrupts, so every job that must not wait gets a core of its own.', big: { v: '8', l: 'Cores, 32 KB of memory for all of them' } },
  ],
  [
    ['camera', 'finder'],
    ['finder', 'guide'],
    ['table', 'guide'],
    ['guide', 'drive'],
    ['drive', 'sim'],
    ['drive', 'radio'],
    ['radio', 'pan'],
    ['radio', 'esp'],
    ['esp', 'mate'],
  ],
);

export const METHODS = [
  { t: 'Quadrature decoding on its own cog', d: '16-entry lookup table, polled every 100 μs with waitcnt. 937 counts per wheel turn, shared through hub RAM.' },
  { t: 'Bare-register IMU driver', d: 'MPU-6050 over I2C on a second cog, with an offset calibration from 200 samples at rest.' },
  { t: 'State estimation', d: 'First a complementary filter (0.98 and 0.02) and a 5-state EKF. The one we handed in is a 3-state EKF for x, y and heading.' },
  { t: 'ArUco and solvePnP', d: 'DICT_7X7_250, 15 cm markers, calibrated camera. Poses relative to marker 0, published as Odometry with a time stamp.' },
  { t: 'Distributed simplex', d: 'Linear assignment problem, solved by the agents together with disropt, over an all-to-all graph.' },
  { t: 'Go-to-goal control', d: 'Lyapunov-based law for a unicycle model. My version uses the same linear speed for the turn rate and the output.' },
  { t: 'Bluetooth LE bridge', d: 'ROS 2 Twist to GATT writes with bleak in an asyncio thread, at most 10 Hz for each robot.' },
  { t: 'Docker', d: 'One image with ROS 2, Gazebo and the solver, so that the simulation is set up in one step.' },
];

export const PART_OF = [
  { t: 'What I did', d: 'The wheel counting, the gyro driver, the estimators and most of the program on the Propeller robot. In the last phase the marker finder, the calibration, the first fixed list of places and the Docker image.' },
  { t: 'What we did together', d: 'We were three. We built the robots in three phases, one after the other. My teammates designed most of the mechanics and wrote most of the radio link. We tested and tuned together.' },
  { t: 'What was there', d: 'ChoiRbot is an open-source toolbox from the University of Bologna. It came with the agreement between robots, a drive program and examples in simulation. The camera part and the radio link to our robots were missing.' },
];

const chip = TOOL.teensy.icon;
export const TOOLS: Tool[] = [
  TOOL.ros,
  { t: 'ChoiRbot', icon: 'M12 2a3 3 0 1 1 0 6 3 3 0 0 1 0-6zM4 15a3 3 0 1 1 0 6 3 3 0 0 1 0-6zM20 15a3 3 0 1 1 0 6 3 3 0 0 1 0-6zM10.500 8.500l1.700.9-4.500 7-1.700-1zM13.500 8.500l-1.700.9 4.500 7 1.700-1zM8 17h8v2H8z' },
  { t: 'OpenCV ArUco', icon: 'M2 2h20v20H2zM5 5v14h14V5zM7 7h4v4H7zM13 7h4v2h-4zM13 11h4v6h-2v-4h-2zM7 13h4v4H7z' },
  { t: 'Parallax Propeller', icon: chip },
  { t: 'Arduino', icon: 'M7 7a5 5 0 0 1 3.900 1.900L12 10.400l1.100-1.500A5 5 0 1 1 17 17a5 5 0 0 1-3.900-1.900L12 13.600l-1.100 1.500A5 5 0 1 1 7 7zM7 9.200a2.800 2.800 0 1 0 2.200 4.500L10.500 12 9.200 10.300A2.800 2.800 0 0 0 7 9.200zM17 9.200a2.800 2.800 0 0 0-2.200 1.100L13.500 12l1.300 1.700A2.800 2.800 0 1 0 17 9.200zM5.500 11.400h3v1.200h-3z' },
  { t: 'ESP32', icon: chip },
  { t: 'Raspberry Pi 5', icon: chip },
  { t: 'Bluetooth LE', icon: 'M11 1l7 6-4.700 5L18 17l-7 6v-8.500L7 18l-1.400-1.600L10.300 12 5.600 7.600 7 6l4 3.500zM13 5.200v4.300L15.200 7zM13 14.500v4.300l2.200-1.800z' },
  TOOL.gazebo,
  TOOL.python,
  { t: 'C', icon: 'M20 7.500l-2.700 1.800A6 6 0 1 0 17.300 14.700L20 16.500a9.200 9.200 0 1 1 0-9z' },
];
