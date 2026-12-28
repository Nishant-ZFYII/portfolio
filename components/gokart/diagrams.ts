export interface DiaNode {
  t: string;
  d?: string;
  mine?: boolean;
}

export interface DiaCol {
  /** Drawn as a frame with this heading. */
  title?: string;
  /** Label on the arrow that leads into this column. */
  via?: string;
  /** The blocks run one after the other, top to bottom. Without it they sit side by side in the chain. */
  seq?: boolean;
  wide?: boolean;
  nodes: DiaNode[];
}

export interface Dia {
  cols: DiaCol[];
  other: string;
  caption: string;
}

export const DIAGRAMS = {
  comms: {
    cols: [
      {
        nodes: [
          { t: 'LiDAR', d: 'Ethernet. 20 scans a second' },
          { t: 'GNSS and motion', d: 'USB serial. Motion 100 times a second, position 4' },
          { t: 'Depth camera', d: 'USB 3. 15 or 30 images a second' },
        ],
      },
      {
        title: 'Kart’s computer · ROS 2',
        via: 'one clock',
        seq: true,
        nodes: [
          { t: 'Scan converter', d: 'Corrects and repacks every scan', mine: true },
          { t: 'Autoware', d: 'Position, path and steering angle' },
          { t: 'Vehicle interface', d: 'Turns the plan into commands', mine: true },
        ],
      },
      {
        via: 'serial, 50 Hz',
        nodes: [{ t: 'ESP32', d: 'Checks each command and answers 50 times a second', mine: true }],
      },
      {
        via: 'CAN bus',
        nodes: [{ t: 'Steering motor controller', d: '1 Mbit/s, 50 commands a second. Stops without a heartbeat' }],
      },
    ],
    other: 'Open source or bought hardware',
    caption: 'What talks to what, over which link, and how often.',
  },
  esp32: {
    cols: [
      {
        nodes: [
          { t: 'Kart’s computer', d: 'My ROS 2 node, 50 commands a second', mine: true },
          { t: 'Gamepad', d: 'Held by the operator' },
        ],
      },
      {
        title: 'ESP32 · reading',
        via: 'serial, Bluetooth',
        nodes: [
          { t: 'Command task', d: 'Core 1, priority 6. Checks and stores each command', mine: true },
          { t: 'Bluetooth stack', d: 'Core 0. Gamepad sticks and buttons' },
        ],
      },
      {
        title: 'ESP32 · deciding',
        via: 'latest input',
        nodes: [
          {
            t: 'Control task',
            d: 'Core 1, priority 5. Decides who is driving, runs the steering loop, applies the end stops and the emergency stop',
            mine: true,
          },
        ],
      },
      {
        via: 'every 20 ms',
        nodes: [
          { t: 'Steering', d: 'CAN, 1 Mbit/s, to the motor controller' },
          { t: 'Brake', d: 'PWM, through an H-bridge' },
          { t: 'Throttle', d: 'I²C, through a DAC' },
        ],
      },
    ],
    other: 'Open source or bought hardware',
    caption: 'What runs inside the ESP32. Two FreeRTOS tasks share one core, and Bluetooth has the other to itself.',
  },
  localization: {
    cols: [
      {
        nodes: [
          { t: 'LiDAR scan', d: 'Every scan corrected for the kart’s rotation', mine: true },
          { t: 'Signed speed', d: 'From the INS, with a direction', mine: true },
          { t: '3D map', d: 'Points and lanes', mine: true },
        ],
      },
      {
        title: 'Where am I',
        seq: true,
        nodes: [
          { t: 'NDT', d: 'Matches each scan to the map' },
          { t: 'EKF', d: 'Joins the match and the speed' },
        ],
      },
      {
        title: 'Where to go',
        via: 'pose, 50 Hz',
        seq: true,
        nodes: [
          { t: 'Planner', d: 'Route, path and speed' },
          { t: 'MPC and PID', d: 'Steering angle and speed, 33 Hz' },
        ],
      },
      {
        via: 'commands',
        nodes: [{ t: 'Vehicle interface', d: 'Sends them to the ESP32, 50 Hz', mine: true }],
      },
    ],
    other: 'Autoware, set up for this kart',
    caption: 'From a LiDAR scan to a steering command. All of it runs on one Jetson AGX Orin.',
  },
  perception: {
    cols: [
      {
        seq: true,
        nodes: [
          { t: 'LiDAR scan', d: 'Converted, and corrected for the kart’s rotation', mine: true },
          { t: 'Self-filter', d: 'Drops points on the kart itself' },
        ],
      },
      {
        title: 'Find',
        via: 'points',
        seq: true,
        nodes: [
          { t: 'Ground removal' },
          { t: 'Clustering', d: 'Nearby points become one object' },
          { t: 'Shape', d: 'An outline around each object' },
        ],
      },
      {
        title: 'Follow',
        via: 'objects',
        seq: true,
        nodes: [
          { t: 'Autoware tracker', d: 'Position from scan to scan' },
          { t: 'SORT step', d: 'Keeps one identity per object', mine: true },
        ],
      },
      {
        via: 'tracks',
        nodes: [{ t: 'Planner', d: 'Stops for what is in the lane' }],
      },
    ],
    other: 'Autoware, set up for this kart',
    caption: 'From points to a stop. It handled about 12 scans a second on the 10 December drives, with the whole system sharing one computer. On their own, the perception steps keep up with the LiDAR’s 20.',
  },
  mapping: {
    cols: [
      {
        seq: true,
        nodes: [
          { t: 'Record', d: 'LiDAR, motion and satellite data', mine: true },
          { t: 'Check the file', d: 'Opens it and looks at the values', mine: true },
        ],
      },
      {
        via: 'recording',
        nodes: [{ t: 'LIO-SAM', d: 'Works out the path of the sensor, held in place by satellite fixes' }],
      },
      {
        via: 'path',
        seq: true,
        nodes: [
          { t: 'Rebuild', d: 'Places every raw scan on that path', mine: true },
          { t: 'Remove what moved', d: '5.4 million points, over both drives', mine: true },
        ],
      },
      {
        via: 'points',
        nodes: [{ t: '3D map', d: 'Both drives merged, 34 million points', mine: true }],
      },
    ],
    other: 'Open source, set up for this kart',
    caption: 'How the Hudson River Park map was made, from two drives merged into one. LIO-SAM only supplies the path. The points come from the raw scans.',
  },
} satisfies Record<string, Dia>;
