import { siteConfig } from '@/lib/shared';

export const V = '/videos/home';
export const KART = '/work/asas-labs/autonomous-gokart';
export const GLASS = '/work/asas-labs/tof-depth-fusion';
export const RIVER = '/work/asas-labs/hudson-river';
export const PARK = '/work/asas-labs/park-survey';
export const NCHSB = '/work/systems/nchsb';
export const TERRA = '/work/systems/terra-perceive';
export const GO2 = '/work/systems/go2-rl';
export const SWARM = '/work/systems/choirbot';
export const HPC = '/work/hpc';
export const NAV = '/work/systems/visual-nav';
export const QUANT = '/work/systems/qgi-lab';

export const HERO = {
  name: 'Nishant Pushparaju',
  line: 'Robotics engineer specializing in LiDAR perception, 3D mapping and autonomous navigation.',
};
/** When the opening film shows which project. The times are printed by tools/home-film/reel.mjs. */
export const STOPS: { at: number; t: string; href: string }[] = [
  { at: 0, t: 'Eleven projects', href: '#work' },
  { at: 3.05, t: 'Level 2 autonomous go-kart', href: KART },
  { at: 14.3, t: 'LiDAR mapping and Gaussian splatting', href: RIVER },
  { at: 24.95, t: 'Depth perception under sensor failure', href: GLASS },
  { at: 33.2, t: 'Automated park inspection', href: PARK },
  { at: 41.05, t: 'Motion planning on an Ackermann vehicle', href: NCHSB },
  { at: 50, t: 'Off-road perception in C++', href: TERRA },
  { at: 57.75, t: 'Quadruped locomotion with RL', href: GO2 },
  { at: 65.9, t: 'Swarm robotics', href: SWARM },
  { at: 72.35, t: 'Vision-only navigation', href: NAV },
  { at: 78.5, t: 'Cloud-bursting GPU cluster', href: HPC },
  { at: 86.25, t: 'Machine learning for commodity prices', href: QUANT },
  { at: 91.85, t: 'Eleven projects', href: '#work' },
];

export const PROOF: { v: string; l: string; href: string }[] = [
  { v: 'Level 2', l: 'Autonomous go-kart, brought from its first motor command to driving from A to B', href: KART },
  { v: 'IEEE CASE', l: 'First-author paper on depth perception under sensor failure, 2026', href: GLASS },
  { v: '218 FPS', l: 'Depth network on a Jetson Orin Nano, ten times faster than the large models', href: GLASS },
  { v: '72.7 M', l: 'LiDAR points in a colored 3D map of the Hudson River esplanade', href: RIVER },
];

export interface Project {
  href: string;
  stem: string;
  /** for clips that are not camera footage of the real robots */
  tag?: string;
  k: string;
  t: string;
  d: string;
  nums: { v: string; l: string }[];
  tools: string[];
  /** which list on /work */
  group: 'lab' | 'systems';
}
export const PROJECTS: Project[] = [
  {
    href: KART, stem: `${V}/p-kart`, group: 'lab',
    k: 'ASAS Labs, NYU · 2026',
    t: 'Level 2 autonomous go-kart for unstructured environments',
    d: 'I took over a kart that had never driven itself and brought up the whole stack: drive-by-wire firmware, LiDAR mapping and localization, perception, and Autoware tuned for a vehicle it was not made for. A person walks alongside and can take over.',
    nums: [
      { v: '58 m', l: 'First autonomous drive from A to B' },
      { v: '0.26 m', l: 'Typical distance from the planned path' },
      { v: '1.5 m', l: 'Stopped ahead of a person in a night test' },
    ],
    tools: ['Autoware', 'ROS 2', 'ESP32', 'Ouster LiDAR', 'Jetson AGX Orin'],
  },
  {
    href: GLASS, stem: `${V}/p-glass`, group: 'lab',
    k: 'IEEE CASE 2026 · First author',
    t: 'Self-calibrating depth perception under sensor failure',
    d: 'A depth camera goes blind on glass, and a laser looks straight through it. I built a fusion method that scales a learned depth network with the pixels that still work, and we distilled the large models into one small enough to run live on the robot.',
    nums: [
      { v: '−86%', l: 'Depth error in our corridor, where the camera can measure' },
      { v: '218 FPS', l: 'On a Jetson Orin Nano' },
      { v: '5.31 M', l: 'Parameters, distilled from the large models' },
    ],
    tools: ['PyTorch', 'TensorRT', 'Depth Anything 3', 'EfficientViT', 'ROS 2'],
  },
  {
    href: RIVER, stem: `${V}/p-river`, group: 'lab',
    k: 'ASAS Labs, NYU · 2026',
    t: 'LiDAR mapping and 3D Gaussian splatting of the Hudson River esplanade',
    d: 'From a single pass with the go-kart, I built a LiDAR-inertial map corrected with GPS, colored it from the camera, and trained a photorealistic Gaussian splat of the whole route that opens in a browser.',
    nums: [
      { v: '0.7 mi', l: 'Of riverfront, mapped in one pass' },
      { v: '72.7 M', l: 'LiDAR points, colored from the camera' },
      { v: '12 ft', l: 'Map drift from GPS at the end of the route, down from 5,095 ft' },
    ],
    tools: ['LIO-SAM', 'gsplat', 'CUDA', 'GNSS/INS', 'Potree'],
  },
  {
    href: NCHSB, stem: `${V}/p-nchsb`, tag: 'Gazebo simulation', group: 'systems',
    k: 'With Nokia Bell Labs · Team lead',
    t: 'Motion planning and real-time autonomy on an Ackermann vehicle',
    d: 'I led a team of three from the first simulation model to the real 1/10-scale car. I replaced a navigation stack made for robots that turn on the spot with Hybrid A* and MPPI, and wrote a racing-line optimizer with its own C++ planner plugin.',
    nums: [
      { v: '2,000', l: 'Candidate paths scored, 20 times a second' },
      { v: '9 of 10', l: 'Simulated drives reached the goal, with no collision' },
      { v: '6 of 6', l: 'Test corridors mapped cleanly' },
    ],
    tools: ['Nav2', 'Hybrid A*', 'MPPI', 'C++', 'Gazebo'],
  },
  {
    href: TERRA, stem: `${V}/p-terra`, tag: 'Public dataset', group: 'systems',
    k: 'Personal project · C++17',
    t: 'Off-road perception, tracking and sensor fusion from first principles',
    d: 'I wrote an off-road perception stack in C++ to own every part of it: ground segmentation, camera-LiDAR fusion, a pose-graph solver, multi-object tracking, and a control barrier function that brakes for people.',
    nums: [
      { v: '2,847', l: 'LiDAR scans of off-road driving, processed end to end' },
      { v: '162', l: 'C++ tests, written along the way' },
      { v: '12×', l: 'Softer braking for people, in simulation' },
    ],
    tools: ['C++17', 'Eigen', 'IMM tracking', 'Pose graphs', 'Docker'],
  },
  {
    href: GO2, stem: `${V}/p-go2`, group: 'systems',
    k: 'NYU · Team of three',
    t: 'Reinforcement learning locomotion for a quadruped',
    d: 'We trained a Unitree Go2 to trot, and I reworked its rewards, its fall checks and its terrain. The policy was tested in a second simulator and chosen as one of three in the course for the real robot, where it took its first steps.',
    nums: [
      { v: '4,096', l: 'Robots trained in parallel' },
      { v: '12 min', l: 'For one full training' },
      { v: 'Top 3', l: 'Of the course, picked for the real robot' },
    ],
    tools: ['Isaac Lab', 'PPO', 'MuJoCo', 'PyTorch', 'Slurm'],
  },
  {
    href: SWARM, stem: `${V}/p-choir`, group: 'systems',
    k: 'NYU · Team of three',
    t: 'Swarm robotics: distributed task allocation on real robots',
    d: 'We took a distributed optimization framework out of simulation and onto robots we built ourselves. I worked on the marker localization, the firmware and the task allocation, and tracked down the faults between the math and the motors.',
    nums: [
      { v: '2 + 1', l: 'Two robots we built and one in simulation, in one team' },
      { v: '0.31%', l: 'Position error after 120 commands, wheels and gyro only' },
      { v: '25 Hz', l: 'Camera localization for every robot' },
    ],
    tools: ['ROS 2', 'Parallax Propeller', 'Arduino', 'Bluetooth LE', 'OpenCV'],
  },
  {
    href: PARK, stem: `${V}/p-park`, tag: '3D replay', group: 'lab',
    k: 'ASAS Labs, NYU · 2026',
    t: 'Automated park inspection from LiDAR and camera',
    d: 'I turned the recordings of the go-kart into a digital inspection of a park. Benches, lamps and bins are found and placed on a map, and ten automatic checks measure the rest, from railing height to trip hazards.',
    nums: [
      { v: '178', l: 'Objects found and placed on the map' },
      { v: '10', l: 'Automatic inspection checks' },
      { v: '350+', l: 'Engineers registered for the workshop that uses it' },
    ],
    tools: ['YOLO-E', 'SigLIP 2', 'Qwen3-VL', 'Rerun', 'Python'],
  },
  {
    href: NAV, stem: `${V}/p-nav`, tag: 'Simulation', group: 'systems',
    k: 'NYU · Team of four',
    t: 'Vision-only navigation without a map or GPS',
    d: 'Our robot gets four photos of its goal and nothing else. We built a system that recognizes places it has seen, verifies each match point by point, and plans its way with A* over a graph of camera images.',
    nums: [
      { v: '2,792', l: 'Camera images are the whole map' },
      { v: '58', l: 'Shortcuts that passed both checks' },
      { v: '4', l: 'Photos of the goal, and no coordinates' },
    ],
    tools: ['CosPlace', 'SuperPoint', 'SuperGlue', 'A*', 'PyBullet'],
  },
  {
    href: QUANT, stem: `${V}/p-quant`, tag: 'Real prices', group: 'systems',
    k: 'NYU Quantum Geometric Intelligence Lab',
    t: 'Machine learning for commodity price forecasting',
    d: 'I compared linear and recurrent models on wheat futures, economic data and news under one set of rules, and traced a result that looked too good back to a data leak. I am also first author of the lab’s survey of the field.',
    nums: [
      { v: '17 years', l: 'Of daily wheat prices' },
      { v: '32', l: 'Training runs under the same rules' },
      { v: '73 pages', l: 'Survey, first author of five' },
    ],
    tools: ['PyTorch', 'GRU with attention', 'ARX', 'FinBERT', 'Optuna'],
  },
  {
    href: HPC, stem: `${V}/p-hpc`, group: 'systems',
    k: 'With NYU IT Research Technology Services',
    t: 'Cloud-bursting GPU cluster on AWS',
    d: 'We extended the university’s Slurm cluster into the cloud: machines start when a job arrives and switch off after it. I connected the campus cluster, set up the containers, and put an image model on a cloud GPU behind a web app.',
    nums: [
      { v: '0 to 20', l: 'CPU machines, started on demand' },
      { v: '10 min', l: 'Without work, and a machine switches off' },
      { v: '76.5 s', l: 'From a click on the web page to a finished picture' },
    ],
    tools: ['AWS ParallelCluster', 'Slurm', 'FSx for Lustre', 'Apptainer', 'SDXL Turbo'],
  },
];

/** A skill and the projects behind it. Every card has its own clip. */
export interface Skill {
  tab: string;
  line: string;
  work: { href: string; stem: string; t: string; d: string }[];
  tools: string[];
}
const K = (n: string) => `${V}/k-${n}`;
export const SKILLS: Skill[] = [
  {
    tab: 'Perception and sensor fusion',
    line: 'Turning raw LiDAR and camera data into objects, distances and free space.',
    work: [
      { href: KART, stem: K('stop'), t: 'Autonomous go-kart', d: 'Brought up LiDAR object detection, wrote an object tracker, and calibrated the camera to the LiDAR with a typical gap of 14 mm.' },
      { href: GLASS, stem: K('glass'), t: 'Depth perception', d: 'Built a depth fusion that keeps working when the depth camera fails on glass.' },
      { href: TERRA, stem: K('name'), t: 'Off-road perception', d: 'Projected LiDAR onto the camera image and tracked people and trees through a whole drive.' },
      { href: PARK, stem: K('park'), t: 'Park inspection', d: 'Found 178 objects and placed each one on the map.' },
    ],
    tools: ['Point clouds', 'Kalman filters', 'IMM tracking', 'Camera-LiDAR calibration', 'OpenCV', 'YOLO-E', 'SAM 2', 'SegFormer'],
  },
  {
    tab: 'SLAM and 3D mapping',
    line: 'Maps that a robot can localize in and a person can walk through.',
    work: [
      { href: RIVER, stem: K('fly'), t: 'Hudson River map', d: 'Joined LiDAR, inertial and GPS data into one consistent map of 0.7 miles.' },
      { href: RIVER, stem: K('splat'), t: 'Gaussian splatting', d: 'Turned the whole route into a photorealistic 3D scene that opens in a browser.' },
      { href: KART, stem: K('map'), t: 'Autonomous go-kart', d: 'Built the LiDAR map and the lanes that the kart localizes and drives in.' },
      { href: TERRA, stem: K('graph'), t: 'Off-road perception', d: 'Wrote a pose-graph solver with Levenberg-Marquardt on SO(3) in C++.' },
    ],
    tools: ['LIO-SAM', 'KISS-ICP', 'NDT', 'Pose graphs', 'IMU preintegration', 'Scan Context', 'gsplat', 'Potree'],
  },
  {
    tab: 'Autonomous driving',
    line: 'Complete stacks on real vehicles, from localization to steering, brake and throttle.',
    work: [
      { href: KART, stem: K('drive'), t: 'First drive from A to B', d: 'Integrated and tuned Autoware on a full-size go-kart, down to 0.26 m from the planned path.' },
      { href: KART, stem: K('lane'), t: 'Localization on the kart', d: 'Found in the logs why the kart lost its place. Rejected LiDAR scans went from 89% to none on the same drive.' },
      { href: NCHSB, stem: K('sim'), t: 'Ackermann vehicle', d: 'Led the team that took a 1/10-scale car from simulation to the real corridor.' },
    ],
    tools: ['Autoware', 'ROS 2', 'Lanelet2', 'NDT localization', 'Model-predictive control', 'Ouster OS-0-128', 'Xsens GNSS/INS', 'Jetson AGX Orin'],
  },
  {
    tab: 'Planning and control',
    line: 'Paths that the machine can really follow, and controllers that keep people safe.',
    work: [
      { href: NCHSB, stem: K('plan'), t: 'Ackermann vehicle', d: 'Set up Hybrid A* and MPPI for narrow corridors, and wrote a C++ planner plugin for Nav2.' },
      { href: TERRA, stem: K('brake'), t: 'Braking for people', d: 'Implemented a control barrier function and tested it in six simulated situations.' },
      { href: SWARM, stem: K('swarm'), t: 'Swarm robotics', d: 'Fixed the distributed task allocation, so that robots can divide the goals among themselves.' },
      { href: NAV, stem: K('nav'), t: 'Vision-only navigation', d: 'Planned with A* over a graph of camera images, with no map and no GPS.' },
    ],
    tools: ['Nav2', 'Hybrid A*', 'A*', 'MPPI', 'MPC', 'CVXPY', 'Control barrier functions', 'Gazebo'],
  },
  {
    tab: 'Deep learning on the edge',
    line: 'Large models, made small and fast enough for the computer on the robot.',
    work: [
      { href: GLASS, stem: K('edge'), t: 'Depth perception', d: 'Distilled the large models into 5.31 million parameters that run at 218 FPS on a Jetson Orin Nano.' },
      { href: PARK, stem: K('boxes'), t: 'Park inspection', d: 'Found objects with YOLO-E, and let SigLIP 2 check every one of them as a second opinion.' },
      { href: HPC, stem: K('pics'), t: 'Image model in the cloud', d: 'Put SDXL Turbo on a cloud GPU behind a web page.' },
    ],
    tools: ['PyTorch', 'TensorRT', 'ONNX', 'Knowledge distillation', 'EfficientViT', 'Depth Anything 3', 'CUDA', 'Hugging Face'],
  },
  {
    tab: 'Reinforcement learning',
    line: 'Locomotion, trained in simulation and taken to a real robot.',
    work: [
      { href: GO2, stem: K('train'), t: 'Training in Isaac Lab', d: 'Shaped rewards for foot placement, posture and foot lift, with 4,096 robots at once.' },
      { href: GO2, stem: K('mujoco'), t: 'Second simulator', d: 'Checked the policy in MuJoCo, which it had never seen.' },
      { href: GO2, stem: K('real'), t: 'Real Unitree Go2', d: 'Took the policy to the robot, where it walked its first steps.' },
    ],
    tools: ['Isaac Lab', 'PPO', 'rsl_rl', 'MuJoCo', 'Reward design', 'Sim-to-real', 'TensorBoard', 'Slurm'],
  },
  {
    tab: 'Quantitative modeling',
    line: 'Forecasting for financial time series, with tests that a wrong result cannot pass.',
    work: [
      { href: QUANT, stem: K('price'), t: 'Price forecasting', d: 'Modeled 17 years of wheat futures with economic data and news sentiment.' },
      { href: QUANT, stem: K('folds'), t: 'Validation over time', d: 'Tested on five expanding windows and found the leak behind a result that looked too good.' },
      { href: QUANT, stem: K('survey'), t: 'Survey of the field', d: 'First author of 73 pages on data, models and scores for commodity prices.' },
    ],
    tools: ['Time-series models', 'ARX', 'GRU with attention', 'Ablation studies', 'FinBERT', 'FRED-MD', 'Optuna', 'pandas'],
  },
  {
    tab: 'Embedded systems',
    line: 'Firmware between the planner and the motors.',
    work: [
      { href: KART, stem: K('bench'), t: 'Drive-by-wire firmware', d: 'Wrote it from scratch: steering, brake, throttle and who may drive, with a checked serial link 50 times a second.' },
      { href: SWARM, stem: K('cad'), t: 'Swarm robots', d: 'Decoded wheel encoders every 100 microseconds on a chip without interrupts.' },
      { href: NCHSB, stem: K('estop'), t: 'Emergency stop', d: 'Moved the stop to the microcontroller, wired to a handheld radio that outranks the main computer.' },
    ],
    tools: ['ESP32', 'FreeRTOS', 'ESP-IDF', 'Embedded C', 'Parallax Propeller', 'Teensy 4.1', 'CAN', 'I2C', 'UART', 'Bluetooth LE'],
  },
  {
    tab: 'Cloud and data',
    line: 'Computing that is there when a job needs it, and gone when it does not.',
    work: [
      { href: HPC, stem: K('cloud'), t: 'Elastic GPU cluster', d: 'Built CPU and GPU queues on AWS that scale from zero, with NYU’s research computing team.' },
      { href: HPC, stem: K('app'), t: 'Web app on a cloud GPU', d: 'Connected a web page to a job on the cluster, from the sentence to the finished picture.' },
      { href: HPC, stem: K('box'), t: 'Containers', d: 'Packed models and their software into images that run the same on every machine of the cluster.' },
    ],
    tools: ['AWS ParallelCluster', 'Slurm', 'FSx for Lustre', 'CloudFormation', 'Apptainer', 'Docker', 'Linux', 'SQL', 'Oracle'],
  },
];
export const ABOUT = [
  'I am a robotics engineer working on perception and autonomy, currently at Aeva in Mountain View, California, where I am a LiDAR Characterization & Perception Engineer.',
  'Before that I led the robotics work at ASAS Labs, NYU. We brought a full-size go-kart from its first motor command to autonomous driving outdoors, and mapped the Hudson River esplanade in 3D with the same sensors.',
  'My research on depth perception under sensor failure was published at IEEE CASE 2026, with me as first author. I hold an MS in Mechatronics, Robotics and Automation Engineering from NYU Tandon, and I contribute to Autoware, ROS 2 and Intel’s OpenVINO.',
  'I do my best work where sensors, software and hardware meet, on machines that have to perform outside the lab.',
];
export const PATH: { when: string; who: string; what: string }[] = [
  { when: 'Now', who: 'Aeva', what: 'LiDAR Characterization & Perception Engineer' },
  { when: '2026', who: 'ASAS Labs, NYU', what: 'Robotics lead: autonomous go-kart and 3D mapping' },
  { when: '2024 to 2026', who: 'NYU Tandon', what: 'MS, Mechatronics, Robotics and Automation Engineering' },
  { when: '2021 to 2023', who: 'Cognizant', what: 'Programmer Analyst, data pipelines' },
  { when: '2017 to 2021', who: 'SRM Institute of Science and Technology', what: 'B.Tech, Mechatronics, Robotics and Automation Engineering' },
];

export const CONTACT = [
  { k: 'Email', t: 'Write to me', d: siteConfig.email, href: `mailto:${siteConfig.email}` },
  { k: 'LinkedIn', t: 'My profile', d: 'Work history and messages', href: siteConfig.linkedin },
  { k: 'GitHub', t: 'My code', d: 'Robotics, perception and ML', href: siteConfig.github },
  { k: 'IEEE Xplore', t: 'My paper', d: 'IEEE CASE 2026, first author', href: siteConfig.ieee },
];
