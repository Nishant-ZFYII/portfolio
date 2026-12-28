export const BASE = '/work/asas-labs/autonomous-gokart';
export const CLIPS = '/videos/gokart/film';

export type StatusKind = 'field' | 'demo' | 'bench' | 'failed' | 'inherited' | 'note';

/** A line of text shown over a clip while it plays, between seconds `a` and `b`. */
export interface ClipNote {
  a: number;
  b: number;
  /** small label above the headline */
  k?: string;
  t: string;
  d?: string;
  /** small print, for saying what the picture is not */
  n?: string;
  /** a box around the part of the picture the note is about: left, top, width, height in % of the frame */
  mark?: [number, number, number, number];
  /** second at which the box appears, when that is later than the note */
  markFrom?: number;
}

export interface Clip {
  /** file stem under CLIPS: <stem>.mp4 and <stem>.jpg (poster) */
  stem: string;
  /** CSS aspect-ratio */
  ratio: string;
  tag?: string;
  caption: string;
  fit?: 'cover' | 'contain';
  notes?: ClipNote[];
  /** where the notes sit: bottom left (default) or top right */
  notePos?: 'bl' | 'tr' | 'split';
  /** red notes, for the failed day */
  noteRed?: boolean;
}

export interface Fact {
  label: string;
  before?: string;
  after: string;
  note?: string;
}

export interface DeepLink {
  label: string;
  href: string;
}

export interface Chapter {
  id: string;
  num: string;
  /** short label for the top rail */
  rail: string;
  month: string;
  when: string;
  title: string;
  lede: string[];
  layout: 'wide' | 'pair' | 'mixed' | 'path' | 'embed' | 'board';
  clips: Clip[];
  facts: Fact[];
  status: { kind: StatusKind; label: string };
  statusNote: string;
  deep: DeepLink[];
}

export const STATUS_LEGEND: { kind: StatusKind; label: string; meaning: string }[] = [
  {
    kind: 'field',
    label: 'Field-proven',
    meaning: 'It worked on the kart, outdoors, and there is a recording of it.',
  },
  {
    kind: 'demo',
    label: 'Demonstrated in the field',
    meaning: 'It worked on the kart once or a few times.',
  },
  {
    kind: 'bench',
    label: 'Bench-proven',
    meaning: 'It worked in the lab, with the wheels off the ground or on a replayed recording.',
  },
  {
    kind: 'inherited',
    label: 'Built',
    meaning: 'It is finished, and has not been tested as part of the whole system.',
  },
];

/**
 * The timeline film: one line from July to December that zooms into nine stops.
 * `from` is the second at which the camera starts moving into that stop.
 * Regenerated from the render; see TIMELINE_STOPS_BEGIN / END.
 */
export const TIMELINE = {
  stem: 'timeline',
  duration: 215.53,
  end: 203.53,
  // TIMELINE_STOPS_BEGIN
  stops: [
    { from: 5.50, date: 'July', label: 'Starting point' },
    { from: 33.60, date: '30 Jul', label: 'Teleoperation' },
    { from: 52.13, date: '15 Sep', label: 'Localization' },
    { from: 67.23, date: '1 Oct', label: 'Drive-by-wire' },
    { from: 88.07, date: '2 Oct', label: 'First drive' },
    { from: 102.30, date: '27 Oct', label: 'Perception' },
    { from: 115.00, date: '29 Nov', label: 'Field day' },
    { from: 150.43, date: '8 Dec', label: 'Replay' },
    { from: 168.07, date: '10 Dec', label: 'Person stop' },
  ] as { from: number; date: string; label: string }[],
  // TIMELINE_STOPS_END
};

export const HERO_STATS = [
  { value: '58 m', label: 'First drive from A to B with nobody touching the controls', date: 'Field-proven · 2 Oct 2026' },
  { value: '0.26 m', label: 'Typical distance from its planned path on that drive', date: 'Field-proven · 2 Oct 2026' },
  { value: '63.6 m', label: 'A to B again, this time with obstacle detection running', date: 'Field-proven · 27 Oct 2026' },
  { value: '1.5 m', label: 'Stopped this far ahead of a person, at a 1.0 m/s test cap', date: 'Demonstrated in the field · 10 Dec 2026' },
];

export const CHAPTERS: Chapter[] = [
  {
    id: 'inherited',
    num: '01',
    rail: 'Start',
    month: 'Jul',
    when: 'July 2026',
    title: 'The kart I took over had never driven itself.',
    lede: [
      'When I started, the lab had sensor rigs designed in CAD and 3D-printed, cameras on test mounts, a recorded drive of the test site with a rough template of a map, and Autoware (open-source self-driving software) running on a screen.',
      'Nothing connected that software to the kart. The piece that should have passed Autoware’s commands to the motors was a placeholder. The screen said **“autonomous”** and the kart did nothing. There was no gamepad control, no drive-by-wire and no microcontroller firmware. The only way to move the kart was to sit in it and drive.',
    ],
    layout: 'wide',
    clips: [
      {
        stem: 'c1-inherited',
        ratio: '16 / 9',
        tag: 'Before I started',
        caption: 'Footage from before I started: the dashboard, the kart in the lab, a sensor rig in CAD and being assembled, camera tests, the first map being recorded (sped up), Autoware on a screen, a steering-mount design, and the kart driven by hand.',
        notes: [
          { a: 0, b: 5.0, k: 'Before July 2026', t: 'What was there when I started.' },
          { a: 5.0, b: 10.87, k: 'What was there · 1 of 5', t: 'Sensor rigs', d: 'Designed in CAD, 3D-printed and assembled.' },
          { a: 10.87, b: 13.67, k: 'What was there · 2 of 5', t: 'Camera tests', d: 'A depth camera and an action camera on printed mounts.' },
          { a: 13.67, b: 17.3, k: 'What was there · 3 of 5', t: 'A first map', d: 'A recorded drive, and a rough template of a map.' },
          { a: 17.3, b: 20.73, k: 'What was there · 4 of 5', t: 'Localization, on a screen', d: 'Autoware said “autonomous”. Its link to the kart was a placeholder that commanded nothing.' },
          { a: 20.73, b: 23.33, k: 'What was there · 5 of 5', t: 'A steering mount', d: 'As a design in CAD.' },
          { a: 23.33, b: 27.1, k: 'And that was all', t: 'Nothing drove it', d: 'except a person at the wheel.' },
        ],
      },
    ],
    facts: [
      { label: 'Link from the software to the motors', after: 'A placeholder', note: 'It reported “autonomous” while steering, brake and throttle received nothing.' },
      { label: 'Wheelbase in the vehicle model', before: '2.79 m', after: '1.260 m', note: 'The first figure is a Lexus. The second is the kart, measured on 8 Sep.' },
      { label: 'LiDAR height in the software', before: '3.40 m', after: '1.411 m', note: 'Also copied from the Lexus. Measured by fitting the ground in the scans, 10 Sep.' },
    ],
    status: { kind: 'note', label: 'Starting point' },
    statusNote: 'Everything in this clip was there before I started.',
    deep: [{ label: 'The project date by date', href: `${BASE}/timeline-and-status` }],
  },
  {
    id: 'gamepad',
    num: '02',
    rail: 'Teleop',
    month: 'Jul',
    when: '29–30 July 2026',
    title: 'First, I made it drivable from a gamepad.',
    lede: [
      'The first thing I built was remote control. I wrote the microcontroller firmware from scratch: a gamepad talks over Bluetooth to a small microcontroller, and the microcontroller moves the steering and the throttle.',
      'On 29 July the front wheels answered the stick on the bench. On 30 July the kart drove outside from the gamepad with a rider aboard. This first version listened to the gamepad only. **The computer could not command it yet**, and it had no brake control.',
    ],
    layout: 'mixed',
    clips: [
      { stem: 'c2-bench', ratio: '16 / 9', tag: 'Bench · 29 July', caption: 'On the bench: a thumb on the stick, and the front wheels turn.' },
      {
        stem: 'c2-night',
        ratio: '9 / 16',
        tag: 'First test outside · 30 July',
        caption: 'The first test outside. A rider sits in the kart while the person walking beside it drives from the gamepad.',
      },
    ],
    facts: [
      { label: 'How the kart could be driven', before: 'By a person at the wheel', after: 'From a gamepad' },
      { label: 'Microcontroller firmware', before: 'None', after: 'Written from scratch' },
      { label: 'Not there yet', after: 'Computer link, brake', note: 'Both came next, in chapter 04.' },
    ],
    status: { kind: 'field', label: 'Field-proven · 30 Jul 2026' },
    statusNote: 'The gamepad stays in the system as the manual override. The computer may drive only while the gamepad is connected and its sticks are centred.',
    deep: [{ label: 'Electronics and drive-by-wire', href: `${BASE}/drive-by-wire` }],
  },
  {
    id: 'localization',
    num: '03',
    rail: 'Localization',
    month: 'Sep',
    when: 'August – 15 September 2026',
    title: 'I taught it to know where it is.',
    lede: [
      'A kart that drives itself has to know its position the whole time it is moving. This one uses a LiDAR, a laser scanner that measures the distance to everything around it, and matches each scan against a 3D map of Brooklyn Commons, the plaza it drives on.',
      'There was a rough template of that map when I started. I cleaned it up with LIO-SAM (an open-source mapping method) and took out the people the LiDAR had caught walking through. Later I split its single lane into four, so the kart could plan routes on it.',
      'When I first replayed a recorded drive through the matcher, it threw out **89% of the scans**. The LiDAR sits on the kart facing backwards, and the speed reading had no direction in it, so whenever the kart drove forwards the software thought it was going the other way. I put the direction back into the speed. On the same drive, the rejected scans went to zero.',
    ],
    layout: 'embed',
    clips: [
      {
        stem: 'd-loc-compare',
        ratio: '16 / 9',
        caption: 'The same drive through the localizer twice, at double speed. On the left, the speed has no direction: scans are rejected (red) and the estimated position drifts the wrong way. On the right, the speed has a direction, and every scan is accepted (lime). An offline re-run of the drive the map was made from.',
      },
    ],
    facts: [
      { label: 'Points in the Brooklyn Commons map', after: '7,497,016', note: 'About 4 cm apart, over an area of 242 by 176 m.' },
      { label: 'Scans rejected by the matcher', before: '89.4%', after: '0%', note: '700 of 783 scans, then none, on the same 45 seconds of driving.' },
      { label: 'Live on the kart', after: '50 Hz', note: 'Parked, 15 Sep. Driven from 2 Oct.' },
    ],
    status: { kind: 'field', label: 'Field-proven · 15 Sep 2026' },
    statusNote: 'Live on the kart since 15 September, and used on the move since the first drive on 2 October.',
    deep: [
      { label: 'Localization, planning and control', href: `${BASE}/autoware-and-control` },
      { label: 'Sensors, communication and maps', href: `${BASE}/mapping-and-sensors` },
    ],
  },
  {
    id: 'drive-by-wire',
    num: '04',
    rail: 'Drive-by-wire',
    month: 'Oct',
    when: 'August – 1 October 2026',
    title: 'I gave the computer a way to steer, brake and accelerate.',
    lede: [
      'The gamepad firmware could not hear the computer yet. I added a serial link that throws away corrupted messages, control of the brake, and the rules for when the computer is allowed to drive.',
      'On the computer side I replaced the placeholder with a real vehicle interface. By 1 October all three controls answered Autoware with the wheels off the ground.',
    ],
    layout: 'path',
    clips: [
      {
        stem: 'c3-bench',
        ratio: '16 / 9',
        tag: 'Bench',
        caption: 'An oscilloscope on the seat during bench work, filmed 29 July, and the cockpit as it looked by October, with no steering wheel fitted.',
      },
    ],
    facts: [
      { label: 'Commands delivered, computer to microcontroller', after: '99.97%', note: 'Out of 15,000, with the link idle and under load. 22 Sep.' },
      { label: 'Steering sensor span after rewiring', before: 'half the range read 0', after: '−84.1° to +71.3°', note: 'Two wires were swapped. I found them with a meter, 21 Aug.' },
      { label: 'If the computer goes silent, steering power is off in', after: '0.54 s', note: 'Typical run, measured on the bench on 22 Sep.' },
      { label: 'Steering, brake and throttle under computer control', after: 'all 19 tests passed', note: 'With the wheels off the ground, 1 Oct.' },
    ],
    status: { kind: 'bench', label: 'Bench-proven · 1 Oct 2026' },
    statusNote: 'The computer may drive only when it is armed, its commands are fresh, and the gamepad is connected and centred. If Autoware goes silent for half a second, the kart brakes by itself. Gamepad button X is a latched emergency stop.',
    deep: [{ label: 'Electronics and drive-by-wire', href: `${BASE}/drive-by-wire` }],
  },
  {
    id: 'first-drive',
    num: '05',
    rail: 'First drive',
    month: 'Oct',
    when: '2 October 2026',
    title: 'It drove from A to B with nobody touching the controls.',
    lede: [
      'This is a low-compute project. Everything the kart needs to drive itself runs on one embedded computer, a Jetson AGX Orin, and I had to make it work with that. With the LiDAR, Autoware and all the processing running together, RViz (the 3D display) kept crashing. So I dropped the display and set the start position, the goal and the go command from a terminal.',
      'That is what cost me the first attempt that morning. Going autonomous from the terminal takes two separate requests, the documentation did not make that clear, and I had sent one. The second attempt covered 54.77 m before the throttle command dropped too low to turn the motor. **The third drove the full 58 metres**, with steering, throttle and brake all under computer control.',
      'Afterwards I went through the recordings and traced the second attempt to a throttle calibration that was about 60% optimistic. I later replaced it with a measured one.',
    ],
    layout: 'pair',
    clips: [
      { stem: 'c5-run', ratio: '16 / 9', tag: '2 October · empty seat', caption: 'The kart crossing the plaza by itself, seat empty.' },
      { stem: 'c5-hands', ratio: '16 / 9', tag: 'Hands off', caption: 'The gamepad is the manual override. It is held up with thumbs off the sticks; nobody is steering.' },
    ],
    facts: [
      { label: 'Distance driven, A to B', before: '0 m', after: '58.01 m' },
      { label: 'Distance from the planned path', after: '0.255 m median', note: 'How closely the kart followed the path it had planned. Worst case 0.82 m.' },
      { label: 'Speed', after: '0.65 m/s mean', note: 'Peak 1.10 m/s.' },
      { label: 'Computer on board', after: '1 × Jetson AGX Orin', note: 'It runs the sensors, localization, planning and control. A small microcontroller handles the motors.' },
    ],
    status: { kind: 'field', label: 'Field-proven · 2 Oct 2026' },
    statusNote: 'One clean run out of the three recorded that day. Almost ten more followed, most of them not recorded.',
    deep: [{ label: 'Localization, planning and control', href: `${BASE}/autoware-and-control` }],
  },
  {
    id: 'perception',
    num: '06',
    rail: 'Perception',
    month: 'Oct',
    when: '26–27 October 2026',
    title: 'Then I taught it to see what is in the way.',
    lede: [
      'The ground is taken out of every LiDAR scan, the points that are left are grouped into objects, and each object is followed from scan to scan to work out where it is heading. It is all geometry, with no trained model, and it runs on the same computer as everything else.',
      'I tested it in the lab before it went near the plaza. I had found a setting that would have turned the LiDAR data back to front, so I put a virtual box 12 m ahead and reversed the setting on purpose, to be sure my test would catch it. It did. Lab testing caught six bugs before the kart went outside.',
      'The next day the kart drove **63.6 m from A to B with perception running**, and picked out a chair 8.5 m ahead.',
    ],
    layout: 'pair',
    clips: [
      {
        stem: 'c6-mapview',
        ratio: '1280 / 624',
        tag: 'The 27 October run, on the LiDAR map',
        caption: 'The 27 October run drawn on the LiDAR map, sped up. The red marker is the kart, the cyan line is the path it drove from START to GOAL, and the readout is its measured speed.',
      },
      {
        stem: 'd-perception',
        ratio: '16 / 9',
        tag: 'From points to objects',
        caption: 'How the kart turns a LiDAR scan into objects, one step at a time: all points, ground removed, points grouped, a box around each group, then each box followed over time. The white block is the kart. Rendered from the 29 November recording; the grouping step was recomputed afterwards.',
      },
    ],
    facts: [
      { label: 'A to B with perception running', after: '63.6 m', note: 'Peak speed 1.58 m/s.' },
      { label: 'First sight of a chair ahead', after: '8.5 m ahead', note: 'On the kart, during that drive.' },
      { label: 'Scans the perception steps keep up with', after: '19.7 a second', note: 'The LiDAR’s full rate. Live in the lab, 8 Dec. About 12 on the kart with everything else running.' },
      { label: 'Bugs caught on the bench before the field', after: '6' },
    ],
    status: { kind: 'field', label: 'Field-proven · 27 Oct 2026' },
    statusNote: 'It finds and follows objects without labelling them, so a person and a chair are both just objects to it.',
    deep: [{ label: 'Perception and tracking', href: `${BASE}/perception` }],
  },
  {
    id: 'field-day',
    num: '07',
    rail: 'Field day',
    month: 'Nov',
    when: '29 November 2026',
    title: 'A full day of testing with people, and five faults to fix.',
    lede: [
      'The night before, the steering stopped responding. I listened to the messages on the kart’s CAN bus and heard about **6,100 a second instead of 155**, all from the steering motor’s controller repeating itself because nothing answered. The microcontroller had dropped off the bus. A restart brought the steering back that evening, and the field day went ahead.',
      'By 29 November, driving from A to B was my baseline test. On this field day five separate faults showed up at once, from the throttle to the stop rules. The one about people: **it stopped for a person at a distance, then let go when they came too close**. I found all five in the day’s recordings, about 110 GB.',
      'I wrote a tool that reads every layer of a run back out of its recording, and made ten fixes that evening. The next day I ran three of them through the real code. That turned up one more bug, and once I had corrected it all three passed.',
    ],
    layout: 'board',
    clips: [
      {
        stem: 'c7-failed',
        ratio: '16 / 9',
        caption: 'The kart’s own camera and status readout on 29 November. The path and boxes were drawn on afterwards from the recording. Faults 3 and 4 were not caught on camera; those two shots show the kart’s LiDAR from above.',
        notePos: 'tr',
        noteRed: true,
        notes: [
          { a: 0, b: 4.6, k: '29 November', t: 'A day of testing with obstacles and people.' },
          { a: 4.6, b: 9.6, k: 'Fault 1 of 5', t: 'It could barely get moving.', d: 'Why: the throttle map promised more than the motor gives at low voltage.', n: 'On screen: the speed asked for (cmd) climbs to 1.9 m/s. The kart (v) crawls at 0.2 to 0.5.', mark: [0.4, 83.5, 26.6, 4.3] },
          { a: 9.6, b: 14.6, k: 'Fault 2 of 5', t: 'The emergency stop fired and cancelled, 24 times in one run.', d: 'Why: a once-a-second health report was held to a one-second deadline.', n: 'On screen: one emergency stop from that day (MRM EMERGENCY_STOP). The 24 were counted in the logs, not in this clip.', mark: [0.3, 0.3, 50, 6.1], markFrom: 12.0 },
          { a: 14.6, b: 19.6, k: 'Fault 3 of 5', t: 'It held itself at zero speed for 152 seconds.', d: 'Why: a safety check I had added that morning read the kart’s own rear as an obstacle.', n: 'Not on camera. This view: the kart’s LiDAR, from above.' },
          { a: 19.6, b: 24.6, k: 'Fault 4 of 5', t: 'It lost confidence in its position.', d: 'The map-match score fell below its pass mark for about 40% of two runs. The cause is still open.', n: 'Not on camera. This view: the kart’s LiDAR, from above.' },
          { a: 24.6, b: 29.6, k: 'Fault 5 of 5', t: 'It stopped for people at a distance, but not up close.', d: 'Why: the stop rules were still sized for a full-size car. I resized them that evening, and on 10 December it stopped 1.5 m short of a person.', n: 'On screen: an object under a metre ahead, and the status reads CLEAR.', mark: [0.3, 0.3, 31.3, 6.1] },
          { a: 29.6, b: 34.4, k: 'That evening', t: 'Five faults, all found in the recordings.', d: 'I wrote ten fixes that night. Three were proven on the bench the next day.' },
        ],
      },
    ],
    facts: [],
    status: { kind: 'failed', label: 'Faults found · 29 Nov 2026' },
    statusNote: 'Three fixes were proven in the lab the next day. The stopping fix was shown on the kart on 10 December.',
    deep: [{ label: 'The field day: five faults in one day', href: `${BASE}/field-day` }],
  },
  {
    id: 'replay',
    num: '08',
    rail: 'Replay',
    month: 'Dec',
    when: '7–8 December 2026',
    title: 'I turned that day into a test bench.',
    lede: [
      'One recording from 29 November held the raw LiDAR data, so I could re-run it through each new version of the perception chain without going back outside.',
      'Watching the replay, a person changed identity on almost every frame. Across the scene the chain handed out **1,850 identities in 98 seconds**. Four rounds of tuning barely helped. Objects were vanishing for a frame or two at a time and coming back as new ones, so I wrote my own tracker, which holds on to them through the gaps.',
    ],
    layout: 'wide',
    clips: [
      {
        stem: 'c8-tracks',
        ratio: '1280 / 472',
        tag: 'Replay of the 29 Nov recording',
        caption: 'The 29 November recording replayed through my tracker and seen from above. The red box is a person walking in the kart’s path. It stays one object.',
      },
    ],
    facts: [
      { label: 'Identities given to the objects in the kart’s path', before: '18', after: '2', note: 'Same recording: the November software, then the December version with my tracker.' },
      { label: 'How long a track keeps its identity', before: '0.29 s', after: '2.55 s', note: 'Median, with the tracker running in the live chain on replay, 10 Dec.' },
      { label: 'Camera-to-LiDAR calibration', before: 'never measured', after: '14 mm', note: 'Typical gap between the two views after calibration, 8 Dec.' },
    ],
    status: { kind: 'bench', label: 'Bench-proven · 8 Dec 2026' },
    statusNote: 'Proven on replay, then run on the kart on 10 December.',
    deep: [{ label: 'Perception and tracking', href: `${BASE}/perception` }],
  },
  {
    id: 'person-stop',
    num: '09',
    rail: 'Person stop',
    month: 'Dec',
    when: '10 December 2026',
    title: 'It stopped for a person.',
    lede: [
      'On 29 November the kart let go of its stop when a person came too close. Eleven days later, with the stop rules resized for a kart, it held.',
      'It was a night run at walking pace, capped at 1.0 m/s. One person walked into its lane, and the kart stopped **1.5 m short** of them and held. Another crossed 7 m ahead, and it stopped for them too. A third stepped in close, 0.9 m ahead. The kart halted, but my code was asking for the lightest braking that night, so it rolled up to their feet as they stepped back.',
      'The same evening the emergency stop triggered 0 to 1 times per recording, against 24 times in one run in November, and a launch assist got the kart moving from rest.',
    ],
    layout: 'wide',
    clips: [
      {
        stem: 'c9-stops',
        ratio: '16 / 9',
        caption: 'Three moments from one night run, each from two sides: the kart’s own camera on the left, and a phone on the right, held by the person it stops for or, in the third, following behind. The two recordings are lined up to the same instant, and the second and third moments end on a freeze frame. The status text, colours and labels on the kart’s picture were drawn afterwards from the recording; its “2.0 m/s” banner is an offline advisory, not the speed limit that night. Faces are blurred.',
        notePos: 'split',
        notes: [
          { a: 0, b: 3.55, k: '10 December', t: 'A night run at walking pace.' },
          { a: 3.55, b: 10.35, k: '1 of 3 · Walking in', t: 'A person walks into its lane.', d: 'The kart stops 1.5 m short of them and holds.' },
          { a: 10.35, b: 19.4, k: '2 of 3 · Stepping in close', t: 'A person steps in close.', d: 'The kart calls the halt at 0.9 m and rolls up to their feet as they step back.' },
          { a: 19.4, b: 26.37, k: '3 of 3 · Crossing', t: 'A person crosses 7 m ahead.', d: 'The path turns red and the kart stops.' },
        ],
      },
    ],
    facts: [
      { label: 'Stopped short of a person', after: '1.5 m', note: 'At a 1.0 m/s test cap.' },
      { label: 'Brake level on every planner stop that night', after: '0.2, the minimum', note: 'Found in the recordings the next day and corrected in the code. Not driven yet.' },
      { label: 'Emergency-stop triggers', before: '24 in one run', after: '0–1 per recording', note: '29 Nov against 10 Dec.' },
      { label: 'Steering speed the controller assumed', before: '40–60°/s', after: 'about 10°/s', note: 'Measured on the kart that day, median 9.9°/s. The controller had been asking for turns the steering could not make. With the measured value, its commands were calmer.' },
    ],
    status: { kind: 'demo', label: 'Demonstrated in the field · 10 Dec 2026' },
    statusNote: 'Shown in one night run at walking pace. Measuring the stopping distance is the next step.',
    deep: [
      { label: 'Perception and tracking', href: `${BASE}/perception` },
      { label: 'Timeline and skills', href: `${BASE}/timeline-and-status` },
    ],
  },
];

/** The first lesson, shown between chapters 2 and 3. */
export const INTERLUDE = {
  big: '6,178 m',
  bigNote: 'of drift in 93 seconds · 31 July 2026',
  title: 'My first recording looked fine and was useless.',
  body: [
    'The message counts, the rates and the file size were all right. One setting had dropped the timestamp from every LiDAR point, though, and the map I made from the recording drifted more than six kilometres in a minute and a half.',
    'I found out hours later, when it was too late to record again. After that I wrote tools that open a recording and check the values inside, and I run them before I leave the site.',
  ],
};

/**
 * The 3D map of the test site.
 * The page shows a fly-through video of it. To embed and link the hosted interactive viewer instead, paste the
 * viewer's address into MAP_VIEWER_URL. It is empty until that is decided.
 */
const MAP_VIEWER_URL = '';

export const MAP_EMBED = {
  live: MAP_VIEWER_URL !== '',
  url: MAP_VIEWER_URL,
  poster: 'c4-map',
  title: 'The Brooklyn Commons map',
  note: 'A 3D view of the point-cloud map, built on the open-source Potree viewer: 7.5 million points, coloured by height, with the drivable lanes and their directions drawn on top.',
  /** shown while no viewer address is set: a fly-through of the same map */
  clip: {
    stem: 'c4-map',
    ratio: '16 / 9',
    tag: 'The Brooklyn Commons map',
    caption: 'A fly-through of the map the kart drives on: 7.5 million measured points, coloured by height, with the lanes and their directions drawn on top.',
  } as Clip,
  liveNote: 'Drag to orbit, scroll to zoom.',
};

export const SIGNAL_PATH = {
  nodes: [
    { k: 'Open source', t: 'Autoware', d: 'Plans the path and asks for a steering angle, a speed and an acceleration.', mine: false },
    { k: 'On the computer', t: 'Vehicle interface', d: 'Runs on the Jetson computer. Turns Autoware’s request into frames for the microcontroller, 50 times a second.', mine: true },
    { k: 'On the microcontroller', t: 'Microcontroller firmware', d: 'ESP32. Checks every frame, enforces steering end stops, decides who is allowed to drive.', mine: true },
  ],
  acts: [
    { k: 'Steering', t: 'Motor controller, over CAN' },
    { k: 'Brake', t: 'Brake actuator' },
    { k: 'Throttle', t: 'Voltage to the motor drive' },
  ],
  foot: [
    { k: 'lime', t: 'Custom-built for this kart' },
    { k: 'none', t: 'Not drawn: the gamepad, which can take over at any time and has the emergency stop.' },
  ],
};

export interface Fault {
  n: string;
  title: string;
  cause: string;
  fix: string;
  proof: string;
  open?: boolean;
}

export const FAULTS: Fault[] = [
  {
    n: '1',
    title: 'It could barely get moving.',
    cause: 'The throttle command was a simple fraction of the target speed. At the speeds I was asking for, the voltage sat below what the motor needs to break away from rest.',
    fix: 'Replaced five workarounds with a measured model of the motor, plus one short launch assist. Set the top speed to what the kart can do: 4.0 → 2.3 m/s.',
    proof: '18 of 18 tests passing on 30 Nov, after they exposed one more bug',
  },
  {
    n: '2',
    title: 'The emergency stop fired and cancelled 24 times in one run.',
    cause: 'A health message sent once a second was being judged against a one-second timeout, so it kept arriving “late”.',
    fix: 'Gave that message, and the others like it, three seconds to arrive.',
    proof: 'Tested the next day: no more false alarms',
  },
  {
    n: '3',
    title: 'It held itself at zero speed for 152 seconds.',
    cause: 'A safety check I had added that morning was seeing the kart’s own body in the LiDAR. I had only tested the area in front.',
    fix: 'Disabled that check and added a filter that removes the kart’s own body from every scan.',
    proof: 'Filter test through the real code: 10 of 10',
  },
  {
    n: '4',
    title: 'It lost confidence in its position.',
    cause: 'The localization score fell below its pass mark for 39–40% of two runs. The other five runs were clean. It happens at particular spots on the plaza. My main suspect is the map, which was recorded with a quarter of the LiDAR’s beams.',
    fix: 'Next step: record a new map with all 128 beams.',
    proof: 'Still open',
    open: true,
  },
  {
    n: '5',
    title: 'It stopped for people at a distance, but not up close.',
    cause: 'I blamed the tracker for half a day, until I counted: every object got through it, and the planner was dropping them. Its stopping rules were still sized for a full-size car, with a 5 m margin.',
    fix: 'Retuned the stopping logic for a kart and for objects of unknown type. Stop margin 5.0 → 2.0.',
    proof: 'On the kart, 10 Dec: stopped 1.5 m short of a person',
  },
];

export interface StackNode {
  id: string;
  title: string;
  short: string;
  own: 'built' | 'configured' | 'hardware';
  ownLabel: string;
  what: string;
  did: string[];
  num: string;
  numLabel: string;
  href: string;
  hrefLabel: string;
}

export const STACK: { head: string; nodes: StackNode[] }[] = [
  {
    head: 'Sense',
    nodes: [
      {
        id: 'sensors',
        title: 'Sensors',
        short: '128-beam LiDAR, GNSS and inertial unit, depth camera',
        own: 'hardware',
        ownLabel: 'Brought up and verified',
        what: 'An Ouster OS-0-128 LiDAR, an Xsens GNSS and inertial unit, and an Orbbec depth camera, all feeding a Jetson AGX Orin computer.',
        did: [
          'Found faults that raised no error: clocks set to 1970, a motion sensor sending all zeros, and a depth camera that goes blind in sunlight.',
          'Measured where the LiDAR and the camera sit on the kart. The LiDAR height in the software was 3.40 m, and it is really 1.411 m.',
        ],
        num: '15.8% → 2.3%',
        numLabel: 'LiDAR scans dropped while recording at 10 scans a second, after I kept the recorder off the two processor cores the LiDAR needs',
        href: `${BASE}/mapping-and-sensors`,
        hrefLabel: 'Sensors, communication and maps',
      },
      {
        id: 'recording',
        title: 'Recording and checks',
        short: 'Tools that check what a recording contains',
        own: 'built',
        ownLabel: 'Custom tools',
        what: 'A pre-flight check, a recorder and a verifier. They open each recording and check the values, the clocks and the timing of every point.',
        did: [
          'Wrote them after a recording that looked fine turned out to be useless.',
          'The same habit later showed that 43.4% of scans were missing from a recording, with no error raised.',
        ],
        num: 'Field-proven',
        numLabel: 'in use since 13 Aug 2026',
        href: `${BASE}/mapping-and-sensors`,
        hrefLabel: 'Sensors, communication and maps',
      },
    ],
  },
  {
    head: 'Understand',
    nodes: [
      {
        id: 'localization',
        title: 'Localization',
        short: 'Matches each scan to a 3D map to find the kart',
        own: 'configured',
        ownLabel: 'Debugged and tuned',
        what: 'Autoware’s scan matcher compares each LiDAR scan against a point-cloud map, and the localization output reports where the kart is.',
        did: [
          'Cleaned up the map from a rough template and took the people out of it.',
          'Gave the speed input a direction, because the LiDAR faces backwards. Rejected scans went from 89% to 0%.',
          'Added motion correction to every scan, using the LiDAR’s own inertial unit. It does most of its work in turns, and a little on straights.',
        ],
        num: '50 Hz',
        numLabel: 'position updates a second, live on the kart, 15 Sep',
        href: `${BASE}/autoware-and-control`,
        hrefLabel: 'Localization, planning and control',
      },
      {
        id: 'perception',
        title: 'Perception',
        short: 'Turns LiDAR points into tracked objects',
        own: 'built',
        ownLabel: 'Assembled and extended',
        what: 'It removes the kart’s own body and the ground from each scan, groups the remaining points into objects, follows them, and predicts where they are going next.',
        did: [
          'Wrote the tracker that holds identities steady after the stock one changed them on almost every frame.',
          'Wrote a separate stop check that treats unreadable sensor data as an obstacle. It is tested on the bench and waits for a braking test before it gets control of the kart.',
        ],
        num: '18 → 2',
        numLabel: 'identities given to the objects in the kart’s path, November software against December with my tracker',
        href: `${BASE}/perception`,
        hrefLabel: 'Perception and tracking',
      },
    ],
  },
  {
    head: 'Decide',
    nodes: [
      {
        id: 'planning',
        title: 'Planning',
        short: 'Picks a route on the lane map and decides when to stop',
        own: 'configured',
        ownLabel: 'Configured and retuned',
        what: 'Autoware plans a route along lanes drawn on the map, then a trajectory, and decides whether anything ahead requires a stop.',
        did: [
          'Split the lane map from one lane into four, about 285 m in total, so the kart can plan a route.',
          'Worked out why the “autonomous” button stayed greyed out: the goal must sit on a lane and point within 45° of its direction. Wrote a checker for both.',
        ],
        num: '5.0 → 2.0',
        numLabel: 'stop margin in metres, resized from a car to a kart. On 10 Dec the kart stopped 1.5 m short of a person.',
        href: `${BASE}/autoware-and-control`,
        hrefLabel: 'Localization, planning and control',
      },
      {
        id: 'control',
        title: 'Control',
        short: 'Turns the plan into steering and speed requests',
        own: 'configured',
        ownLabel: 'Measured and corrected',
        what: 'A model-predictive controller follows the trajectory and asks for a steering angle and an acceleration.',
        did: [
          'Measured how fast the steering can really move (about 10° per second) and set the controller’s limit to match. It had assumed 40–60.',
          'Replaced the vehicle model: wheelbase, track width, wheel radius and steering limit were all a Lexus.',
        ],
        num: '0.255 m',
        numLabel: 'median distance from the planned path on the first clean run',
        href: `${BASE}/autoware-and-control`,
        hrefLabel: 'Localization, planning and control',
      },
    ],
  },
  {
    head: 'Act',
    nodes: [
      {
        id: 'interface',
        title: 'Vehicle interface',
        short: 'The bridge from Autoware to the kart',
        own: 'built',
        ownLabel: 'Custom software',
        what: 'A program on the Jetson that reports the kart’s real state to Autoware and sends its requests to the microcontroller.',
        did: [
          'Replaced a placeholder that said “autonomous” and did nothing.',
          'Replaced a throttle setting nobody had measured, which was about 60% too optimistic.',
        ],
        num: '99.97%',
        numLabel: 'of commands delivered, bench, 22 Sep',
        href: `${BASE}/drive-by-wire`,
        hrefLabel: 'Electronics and drive-by-wire',
      },
      {
        id: 'firmware',
        title: 'Microcontroller and actuators',
        short: 'Steering motor, brake actuator, throttle, gamepad override',
        own: 'built',
        ownLabel: 'Custom firmware',
        what: 'An ESP32 drives the steering motor, the brake actuator and the throttle voltage, and listens to the gamepad.',
        did: [
          'Wrote the firmware from scratch: gamepad control first, then the computer link, brake control and the rules for who may drive.',
          'Found and rewired a steering sensor that was over-driving its input pin and reading zero over half its range.',
        ],
        num: '0.54 s',
        numLabel: 'from losing the computer to steering power off, measured 22 Sep',
        href: `${BASE}/drive-by-wire`,
        hrefLabel: 'Electronics and drive-by-wire',
      },
    ],
  },
];

export const NUMBERS: { from?: string; to: string; label: string; d: string }[] = [
  { to: '63.6 m', label: 'Driven from A to B with obstacle detection on', d: 'In July the kart had never moved by itself. After the first run on 2 October it finished A to B almost ten more times.' },
  { to: '1.5 m', label: 'Stopped this far short of a person', d: 'On 10 December, at walking pace. Eleven days earlier it let go of its stop when someone came close.' },
  { from: '89%', to: '0%', label: 'LiDAR scans rejected by the localizer', d: 'On the same recorded drive, before and after I gave the speed reading a direction.' },
  { from: '3.5', to: '20 a second', label: 'LiDAR scans reaching Autoware', d: 'One line of code was taking 266 ms per scan.' },
  { from: '24', to: '1 at most', label: 'Emergency stops in one recording', d: 'False alarms on the November field day, against 10 December.' },
  { from: '18', to: '2', label: 'Times the same few objects were counted as new', d: 'Lower is better. Same recording, November software against December with my tracker.' },
];

export const RULES: { title: string; body: string }[] = [
  {
    title: 'I look inside the data.',
    body: 'My first recording had the right size and the right message counts, and was useless. Now I check the values in every recording before I leave the site.',
  },
  {
    title: 'I write my guess down first.',
    body: 'I expected the localization fault to be about low speeds. It was about direction. Having the guess on paper made it easy to see that I was wrong and move on.',
  },
  {
    title: 'I check that a test can fail.',
    body: 'I turned the sensor data back to front on purpose, to see whether my perception test would notice. It did.',
  },
  {
    title: 'I run every fix through the real code.',
    body: 'After the November field day I had ten fixes that compiled. Running three of them through the real code turned up one more bug.',
  },
  {
    title: 'I test safety checks on every side of the kart.',
    body: 'I had tested one only against the space in front. The back of the kart set it off, and the kart stood still for two and a half minutes.',
  },
  {
    title: 'I measure the values I am given.',
    body: 'The wheelbase, sensor height, steering speed and throttle settings in the software did not match this kart. I measured them and replaced them.',
  },
];

/** the handover list for the next lab members */
export const NEXT_ITEMS: { t: string; d: string }[] = [
  { t: 'Measure the stopping distance.', d: 'It stopped 1.5 m short of a person at walking pace, in one run. Next comes a measured test, repeated at several speeds.' },
  { t: 'Add a hardware kill switch.', d: 'The emergency stop is a latched gamepad button today, in software. A physical switch should cut the power as well.' },
  { t: 'Record a new map with all 128 beams.', d: 'The current one comes from an April recording with fewer beams. A new map should steady the localization, and allow a first check of its absolute accuracy.' },
  { t: 'Tune the controller for a kart.', d: 'It still runs with settings made for a car. My fix for a weave has been driven once.' },
  { t: 'Load two firmware changes.', d: 'One lets the steering link recover by itself after a bus fault, the other is the newest brake fix. Both are written. They need a check with the wheels off the ground first.' },
  { t: 'Find out why the brake is sometimes late.', d: 'In 2 of 18 presses it took 0.82 to 1.06 seconds to respond.' },
  { t: 'Record at the full scan rate.', d: 'At full rate, 43.4% of the scans were lost. I ruled out the disk, the processor and the bandwidth, and record at a lower rate until then.' },
];

const DOCS = 'https://autoware-buggy.pages.dev/docs';
const REPO_LINK = 'https://github.com/ASAS-Labs/gokart_vehicle_interface';
const REPO_FIRMWARE = 'https://github.com/Nishant-ZFYII/Embedded_Systems';
export const MAP_URL = 'https://asas-labs.github.io/Brooklyn-Commons-Map/viewer.html';

/** the public documentation; `pics` are pages of it, the third one lies on top */
export const DOCS_MAIN = {
  href: `${DOCS}/operations/bring-up-and-checks`,
  d: '38 pages with the full detail: how to bring the kart up and run it, what changed, and the known issues.',
  pics: ['k-perc-2', 'k-sensors-0', 'k-run-0', 'k-issues-3'],
};
/** for each page of the walkthrough, the same documentation page as in PAGE_LINKS */
export const PAGE_DOCS: Record<string, string> = {
  'drive-by-wire': 'k-wire',
  'mapping-and-sensors': 'k-sensors',
  'autoware-and-control': 'k-local',
  perception: 'k-perc',
  'field-day': 'k-issues',
  'timeline-and-status': 'k-run',
};

/** A card without `href` is a placeholder. */
export const LINKS: { k: string; t: string; d: string; href?: string; soon?: string }[] = [
  {
    k: 'GitHub',
    t: 'Code of the vehicle interface',
    d: 'It takes what Autoware asks for and passes it on to the steering, brake and throttle.',
    href: REPO_LINK,
  },
  {
    k: 'GitHub',
    t: 'ESP32 firmware',
    d: 'The code on the microcontroller that moves the steering, brake and throttle.',
    href: REPO_FIRMWARE,
  },
  {
    k: 'GitHub',
    t: 'Code on the kart’s computer',
    d: 'Autoware set up for this kart, with the sensor, recording and test tools.',
    soon: 'Available soon',
  },
  {
    k: '3D map',
    t: 'The Brooklyn Commons map in your browser',
    d: 'Orbit and zoom through the map the kart finds itself in, with its lanes drawn on top.',
    href: MAP_URL,
  },
];

/** The quiet links under a deep page's title. Docs links go to the documentation page on the same subject. */
export const PAGE_LINKS: Record<string, { t: string; href: string }[]> = {
  'drive-by-wire': [
    { t: 'Firmware on GitHub', href: REPO_FIRMWARE },
    { t: 'Vehicle interface on GitHub', href: REPO_LINK },
    { t: 'Full documentation', href: `${DOCS}/architecture/stacks/embedded-firmware-and-can` },
  ],
  'mapping-and-sensors': [
    { t: 'Full documentation', href: `${DOCS}/architecture/stacks/sensors` },
    { t: 'Interactive 3D map', href: MAP_URL },
  ],
  'autoware-and-control': [
    { t: 'Full documentation', href: `${DOCS}/architecture/stacks/localization` },
  ],
  perception: [
    { t: 'Full documentation', href: `${DOCS}/architecture/stacks/perception` },
  ],
  'field-day': [
    { t: 'Full documentation', href: `${DOCS}/reference/known-issues` },
  ],
  'timeline-and-status': [
    { t: 'Full documentation', href: `${DOCS}/operations/bring-up-and-checks` },
  ],
};

export interface DeepPage {
  slug: string;
  t: string;
  d: string;
  href: string;
  /** clip on the page's card: a short t-<stem>.mp4 loop with <stem>.jpg as poster */
  poster: string;
  /** clip behind the page's title */
  hero: string;
  /** short label for the top bar */
  rail: string;
  /** the walkthrough chapter this page belongs to */
  chapter: string;
  stats: { value: string; label: string; date: string }[];
}

export const DEEP_PAGES: DeepPage[] = [
  {
    slug: 'drive-by-wire',
    t: 'Electronics and drive-by-wire',
    d: 'I wrote the firmware and the control software that let a computer steer, brake and accelerate the kart.',
    href: `${BASE}/drive-by-wire`,
    poster: 'c2-bench',
    hero: 'c3-bench',
    rail: 'Electronics',
    chapter: 'drive-by-wire',
    stats: [
      { value: '99.97%', label: 'Of commands from the computer reached the microcontroller', date: 'Bench-proven · 22 Sep 2026' },
      { value: '19 of 19', label: 'Steering, brake and throttle tests passed under computer control', date: 'Bench-proven · 1 Oct 2026' },
      { value: '0.54 s', label: 'From losing the computer to steering power off', date: 'Bench-proven · 22 Sep 2026' },
      { value: '3.8 → 68 s', label: 'Autonomous mode held without dropping out, before and after my firmware fix. 68 s was the full test', date: 'Bench-proven · Sep 2026' },
    ],
  },
  {
    slug: 'mapping-and-sensors',
    t: 'Sensors, communication and maps',
    d: 'I got every sensor and controller talking to one computer, tracked down the faults that raised no error, and worked on two 3D maps.',
    href: `${BASE}/mapping-and-sensors`,
    poster: 'c4-map',
    hero: 'c4-map',
    rail: 'Sensors & maps',
    chapter: 'localization',
    stats: [
      { value: '3.5 → 20', label: 'LiDAR scans a second reaching Autoware, before and after my fix', date: 'Bench-proven · 7 Sep 2026' },
      { value: '15.8 → 2.3%', label: 'Of scans dropped while recording at 10 a second, before and after my fix', date: '14 Aug 2026' },
      { value: '1,553 → 3.7 m', label: 'Gap between the end of my Hudson River Park map and the satellite position, before and after I got the satellite data into it', date: 'Offline · Aug 2026' },
      { value: '7.5 M', label: 'Points in the Brooklyn Commons map, the one the kart drives on', date: 'In use since 15 Sep 2026' },
    ],
  },
  {
    slug: 'autoware-and-control',
    t: 'Localization, planning and control',
    d: 'I got Autoware to find the kart on a map, plan a path and drive it, up to the first autonomous run.',
    href: `${BASE}/autoware-and-control`,
    poster: 'c6-mapview',
    hero: 'c5-run',
    rail: 'Autoware',
    chapter: 'first-drive',
    stats: [
      { value: '58 m', label: 'First drive from A to B with nobody touching the controls', date: 'Field-proven · 2 Oct 2026' },
      { value: '0.26 m', label: 'Typical distance from the planned path on that run', date: 'Field-proven · 2 Oct 2026' },
      { value: '89 → 0%', label: 'Of LiDAR scans rejected by the localizer, before and after my fix', date: 'On replay · Fixed 19 Aug 2026' },
      { value: '50', label: 'Position updates a second, live on the kart', date: 'Field-proven · 15 Sep 2026' },
    ],
  },
  {
    slug: 'perception',
    t: 'Perception and tracking',
    d: 'I built the part that sees what is in the way, and wrote the tracker that follows it.',
    href: `${BASE}/perception`,
    poster: 'c8-tracks',
    hero: 'c6-lidar',
    rail: 'Perception',
    chapter: 'perception',
    stats: [
      { value: '63.6 m', label: 'From A to B with perception running', date: 'Field-proven · 27 Oct 2026' },
      { value: '1.5 m', label: 'Stopped this far ahead of a person', date: 'Demonstrated in the field · 10 Dec 2026' },
      { value: '57 → 100%', label: 'Of the time holding on to a person ahead, November software against December', date: 'On replay of a 29 Nov recording' },
      { value: '14 mm', label: 'Typical gap between camera and LiDAR views after I calibrated them', date: 'Bench-proven · 8 Dec 2026' },
    ],
  },
  {
    slug: 'field-day',
    t: 'The field day: five faults in one day',
    d: 'What went wrong on 29 November, how I traced each fault, and what I did about it.',
    href: `${BASE}/field-day`,
    poster: 'c7-failed',
    hero: 'c7-failed',
    rail: 'Field day',
    chapter: 'field-day',
    stats: [
      { value: '5', label: 'Faults found in the day’s recordings', date: '29 Nov 2026' },
      { value: '110 GB', label: 'Of recordings read back to find them', date: '29 Nov 2026' },
      { value: '10', label: 'Fixes written that evening', date: 'Three Bench-proven · 30 Nov 2026' },
      { value: '1.5 m', label: 'Stopped short of a person, eleven days later', date: 'Demonstrated in the field · 10 Dec 2026' },
    ],
  },
  {
    slug: 'timeline-and-status',
    t: 'Timeline and skills',
    d: 'The project month by month, with the skills and tools behind it. The one to read if you are short on time.',
    href: `${BASE}/timeline-and-status`,
    poster: 'c5-run',
    hero: 'hero',
    rail: 'Timeline',
    chapter: 'person-stop',
    stats: HERO_STATS,
  },
];
