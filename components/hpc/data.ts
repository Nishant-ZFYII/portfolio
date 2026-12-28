import type { Clip, Fact } from '@/components/gokart/data';
import type { Story } from '@/components/nchsb/data';
import type { Tool } from '@/components/hudson/data';
import { TOOL } from '@/components/case/data';
import { makePlan } from '@/components/onepage/plan';

export const V = '/videos/hpc';
export const TALK = 'https://youtu.be/irx46ugvJ00';
export const PCLUSTER = 'https://docs.aws.amazon.com/parallelcluster/latest/ug/what-is-aws-parallelcluster.html';
export const APPTAINER = 'https://apptainer.org/docs/user/latest/';
export const SDXL = 'https://huggingface.co/stabilityai/sdxl-turbo';

export const HERO_STATS = [
  { value: '0', label: 'Computers running when nobody needs them', date: 'Except the one you log in to' },
  { value: '20', label: 'CPU computers can start for one queue', date: 'GPU computers have their own' },
  { value: '10 min', label: 'Without work, then a computer is switched off', date: 'Automatically' },
  { value: '76.5 s', label: 'From a click on a web page to a finished picture', date: 'On a GPU in the cloud' },
];

const clip = (stem: string, caption: string, ratio = '16 / 9'): Clip => ({ stem: `${V}/${stem}`, ratio, caption });
export const CLIPS = {
  elastic: clip('elastic', 'A drawing of the idea. The settings are the ones of our cluster.'),
  ready: clip('ready', 'The state of my cluster in the recording, drawn as pictures.'),
  loop: clip('loop', 'A drawing of the same job, with and without a person who decides.'),
  door: clip('door', 'A drawing of what happened between the two clusters.'),
  box: clip('box', 'One container on the shared disk, used by every computer.'),
  app: clip('app', 'My web page while the GPU works, sped up.', '1010 / 155'),
  gpu: clip('gpu', 'The same model in the terminal, while it loads on an NVIDIA L4, sped up.', '640 / 95'),
  pics: clip('pics', 'Two pictures from the cluster: a city at night, and an astronaut near Saturn.'),
  request: clip('request', 'The times of one picture in the terminal, from the recording.'),
};

type Ch = 'elastic' | 'loop' | 'door' | 'box' | 'web';
export const STORY: Record<Ch, Story> = {
  elastic: {
    problem: 'A cloud computer costs money every minute, whether somebody uses it or not. A cluster that is always on would be paid for mostly while it waits.',
    decision: 'In our team’s template, only one computer stays on, the one you log in to. All others are only a line in a list. When a job arrives, Slurm asks the cloud for the computers it needs. After about ten quiet minutes they are given back.',
    result: 'In my test cluster, 30 computers were ready to be called, and 29 of them were switched off. The price of that is a short wait: the first job has to wait until its computer has started.',
  },
  loop: {
    problem: 'Long trainings had to be started again by hand, often at night or on a weekend. Researchers told us how much time that cost them. So I first designed it without any clicks: a program that starts the next part by itself.',
    decision: 'The director of the computing team asked me one question: what if a job hangs and never ends? I tested it with an endless loop. My program did exactly what I had built it for, and started the job again and again. It would have spent the budget and told nobody.',
    result: 'I changed the design. The computer does the work, but a person says yes before new money is spent. Since then I ask early who pays when my automation is wrong.',
  },
  door: {
    problem: 'From NYU’s own cluster, called Torch, I could not reach the one in the cloud. There was no error message. The connection just hung, although my key was in the right place.',
    decision: 'A wrong key gives an answer. Silence means that something in front does not let you through. The firewall in the cloud only knew the address of my own laptop. The quick way would have been to open the door for the whole internet. I looked up the address of Torch instead and added one rule for it.',
    result: 'Torch got in at the next try, and the door is still closed for everybody else.',
  },
  box: {
    problem: 'Every computer in the cluster starts empty. Docker is the usual way to bring your software along, but it needs rights that nobody should have on a shared cluster.',
    decision: 'I used Apptainer, which does the same without these rights, and installed it once on the disk that all computers share. A Docker image is turned into one file there.',
    result: 'Every new computer can use it at once. In my test, a container with Ubuntu 26.04 ran on a computer with Ubuntu 22.04.',
  },
  web: {
    problem: 'To make one picture with an image model on the cluster, you had to log in, ask for a GPU, start a container, run a script and copy the file back.',
    decision: 'I put the model, SDXL Turbo, on the shared disk and a small web page in front of it. You type a sentence, and the GPU in the cloud does the rest.',
    result: 'One request took 76.5 seconds. In the terminal, the same model needed about a minute to load and about one second to draw. So the next step is to keep it loaded between two requests.',
  },
};

export const FACTS: Record<'elastic', Fact[]> = {
  elastic: [
    { label: 'CPU computers', before: '0', after: '20', note: 'Start when a job needs them' },
    { label: 'GPU computers', before: '0', after: '10', note: 'In a queue of their own' },
    { label: 'Shared disk', after: '1.2 TB', note: 'The same files on every computer' },
  ],
};

export const PLAN = makePlan(
  'slurm',
  [
    { id: 'laptop', t: ['Laptop'], s: 'SSH', kind: 'in', w: [0, 0], m: [0, 0], k: 'Who comes in', d: 'You log in with a key, without a password.' },
    { id: 'torch', t: ['Torch'], s: 'NYU’s cluster', kind: 'in', w: [0, 1], m: [2, 0], k: 'Who comes in', d: 'The cluster at NYU that everybody uses. From here you can reach the one in the cloud when the queue at home is long.' },
    { id: 'wall', t: ['Firewall'], s: 'two addresses', kind: 'ours', w: [1, 0], m: [1, 0], k: 'Set up by me', d: 'The security group of the cluster. It lets in my own address and the one of Torch. Everything else gets no answer.' },
    { id: 'plan', t: ['Template'], s: 'YAML', kind: 'ours', w: [2, 1], m: [0, 1], k: 'Set up by the team', d: 'One text file describes the whole cluster: which computers, how many, which disk. AWS ParallelCluster builds it from that. A dry run checks it before anything costs money.' },
    { id: 'head', t: ['Head', 'computer'], s: 'always on', kind: 'step', w: [2, 0], m: [1, 1], k: 'The only one that stays on', d: 'You log in here and hand in your jobs. It also shares the home folders with all the others.' },
    { id: 'slurm', t: ['Slurm'], s: 'the queue', kind: 'step', w: [3, 0], m: [1, 2], k: 'Ready-made', d: 'The same queue system as on Torch, so the same scripts work. It decides which job runs where, and calls new computers when it needs them.', big: { v: '10 min', l: 'Without work, then a computer is given back' } },
    { id: 'cpu', t: ['CPU', 'computers'], s: '0 to 20', kind: 'step', w: [4, 0], m: [0, 3], k: 'Only there when needed', d: 'For normal jobs. They start empty and disappear again.', big: { v: '0 to 20', l: 'Computers in this queue' } },
    { id: 'gpu', t: ['GPU', 'computers'], s: 'NVIDIA L4', kind: 'step', w: [4, 1], m: [2, 3], k: 'Only there when needed', d: 'For machine learning. My image model ran here.', big: { v: '0 to 10', l: 'Computers in this queue' } },
    { id: 'web', t: ['Web page'], s: 'Cloudflare tunnel', kind: 'ours', w: [4, 2], m: [1, 3], k: 'Made by me', d: 'Type a sentence, get a picture. The tunnel makes the page reachable without opening another door in the firewall.' },
    { id: 'disk', t: ['Shared', 'disk'], s: 'FSx for Lustre', kind: 'ours', w: [5, 1], m: [1, 4], k: 'Filled by me', d: 'A fast disk that every computer sees as /work. Apptainer, the containers, the model and the results are here, because everything on the computers themselves is gone when they are switched off.', big: { v: '1.2 TB', l: 'For everybody together' } },
  ],
  [
    ['laptop', 'wall'],
    ['torch', 'wall', 'hv'],
    ['wall', 'head'],
    ['plan', 'head'],
    ['head', 'slurm'],
    ['slurm', 'cpu', 'hv'],
    ['slurm', 'gpu', 'vh', 'hv'],
    ['web', 'gpu'],
    ['cpu', 'disk', 'hv', 'vh'],
    ['gpu', 'disk', 'hv', 'vh'],
  ],
);

export const METHODS = [
  { t: 'AWS ParallelCluster 3.11', d: 'Cluster as YAML, built through CloudFormation, with a dry run before it is created.' },
  { t: 'Slurm with dynamic nodes', d: '0 static nodes, up to 20 CPU and 10 GPU nodes on demand, 10 minutes of idle time before scale-down.' },
  { t: 'FSx for Lustre', d: '1.2 TB scratch file system, mounted at /work on the head node and on every compute node.' },
  { t: 'Security groups', d: 'SSH only from known addresses, a private subnet for the compute nodes.' },
  { t: 'Apptainer', d: 'Unprivileged install in /work. Docker images are converted to SIF files, with --nv for the GPU.' },
  { t: 'SDXL Turbo', d: 'diffusers in half precision, one inference step, model cache on the shared disk.' },
  { t: 'Cloudflare Tunnel', d: 'The web page is reachable without an open port.' },
];

export const PART_OF = [
  { t: 'What I did', d: 'I built my own clusters from the template of the team, connected Torch to the cloud, set up the containers, ran the image model on the GPU and put the web page in front of it. I also recorded how to do all this, step by step.' },
  { t: 'What we did together', d: 'A student team in NYU’s VIP program, together with NYU IT Research Technology Services. I was in it from the first day and worked on the design.' },
  { t: 'Where it stands', d: 'A working prototype with a demo. It was not in service yet when I graduated.' },
];

export const TOOLS: Tool[] = [
  { t: 'AWS ParallelCluster', icon: 'M7 19a5 5 0 0 1-.6-9.960A6.500 6.500 0 0 1 18.900 10.100 4.500 4.500 0 0 1 18 19zM7 17h11a2.500 2.500 0 0 0 .3-4.980l-1.200-.1-.2-1.200a4.500 4.500 0 0 0-8.700-.9l-.4 1.200H7a3 3 0 0 0 0 5.980z' },
  { t: 'Slurm', icon: 'M2 3h20v5H2zM2 10h20v5H2zM2 17h20v5H2zM5 5v1h2V5zM5 12v1h2v-1zM5 19v1h2v-1z' },
  { t: 'CloudFormation', icon: 'M3 3h8v5H3zM13 3h8v5h-8zM8 11h8v4H8zM3 18h8v4H3zM13 18h8v4h-8z' },
  { t: 'FSx for Lustre', icon: 'M12 2c5 0 9 1.500 9 3.500v13c0 2-4 3.500-9 3.500s-9-1.500-9-3.500v-13C3 3.500 7 2 12 2zM5 8.300v2.200c0 .7 2.800 1.700 7 1.700s7-1 7-1.700V8.300C17.300 9 14.800 9.300 12 9.300S6.700 9 5 8.300z' },
  { t: 'Apptainer', icon: 'M2 6h20v12H2zM4.200 8.200v7.600h15.600V8.200zM6.500 9.500h1.800v5H6.500zM10 9.500h1.800v5H10zM13.500 9.500h1.800v5h-1.800zM17 9.500h1.500v5H17z' },
  { t: 'NVIDIA L4', icon: TOOL.trt.icon },
  TOOL.hf,
  TOOL.torch,
  TOOL.python,
  { t: 'Cloudflare Tunnel', icon: 'M2 18a10 10 0 0 1 20 0h-3a7 7 0 0 0-14 0zM7 18a5 5 0 0 1 10 0z' },
  { t: 'Linux', icon: 'M2 3h20v18H2zM4.200 5.200v13.600h15.600V5.200zM6 8l1.500-1.400L12 11l-4.500 4.400L6 14l3-3zM12.500 14H18v2h-5.500z' },
];
