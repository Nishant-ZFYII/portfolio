import type { Metadata } from 'next';
import { Plain } from '@/components/home/page';
import { Projects } from '@/components/home/parts';
import { PROJECTS } from '@/components/home/data';

export const metadata: Metadata = {
  title: 'ASAS Labs · Nishant Pushparaju',
  description: 'Projects at ASAS Labs, NYU: autonomous go-kart, depth perception, LiDAR mapping and automated park inspection.',
};

export default function Page() {
  return (
    <Plain k="ASAS Labs, NYU" h="Autonomy and 3D mapping" lede="Four projects from the lab: an autonomous go-kart, depth perception, and what we built with its sensors along the Hudson River.">
      <Projects items={PROJECTS.filter((p) => p.group === 'lab')} />
    </Plain>
  );
}
