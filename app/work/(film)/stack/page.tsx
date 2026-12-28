import type { Metadata } from 'next';
import { Plain } from '@/components/home/page';
import { GROUPS } from '@/components/home/tools';

export const metadata: Metadata = {
  title: 'Tools and platforms · Nishant Pushparaju',
  description: 'Languages, robotics software, machine learning tools, sensors and hardware that Nishant Pushparaju has worked with.',
};

export default function StackPage() {
  return (
    <Plain k="Skills" h="Tools and platforms" lede="What I have worked with, on robots, in simulation and in the cloud.">
      <div className="hm-groups">
        {GROUPS.map((g) => (
          <section className="hm-group" key={g.t}>
            <h2>{g.t}</h2>
            <ul className="hm-chips">
              {g.items.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </Plain>
  );
}
