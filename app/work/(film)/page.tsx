import type { Metadata } from 'next';
import { Plain } from '@/components/home/page';
import { Projects } from '@/components/home/parts';
import { PROJECTS } from '@/components/home/data';

export const metadata: Metadata = {
  title: 'Projects · Nishant Pushparaju',
  description: 'All projects: autonomous driving, perception, mapping, planning, reinforcement learning, swarm robotics, machine learning and cloud computing.',
};

export default function Page() {
  return (
    <Plain k="Projects" h="All projects" lede="Autonomous vehicles, perception, mapping, planning, learning and the systems behind them.">
      <Projects items={PROJECTS} />
    </Plain>
  );
}
