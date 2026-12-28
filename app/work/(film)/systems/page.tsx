import type { Metadata } from 'next';
import { Plain } from '@/components/home/page';
import { Projects } from '@/components/home/parts';
import { PROJECTS } from '@/components/home/data';

export const metadata: Metadata = {
  title: 'Robotics systems · Nishant Pushparaju',
  description: 'Planning, off-road perception, reinforcement learning, swarm robotics, visual navigation, machine learning and cloud computing.',
};

export default function Page() {
  return (
    <Plain k="Projects" h="Robotics and machine learning systems" lede="Planning, perception, learning and infrastructure, from course projects to personal work.">
      <Projects lead={false} items={PROJECTS.filter((p) => p.group === 'systems')} />
    </Plain>
  );
}
