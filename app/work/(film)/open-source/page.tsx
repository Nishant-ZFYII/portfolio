import type { Metadata } from 'next';
import { BigLinks } from '@/components/hudson/parts';
import { Minis, Plain } from '@/components/home/page';
import { GLASS, GO2, NAV, NCHSB, RIVER, SWARM, TERRA } from '@/components/home/data';
import { siteConfig } from '@/lib/shared';

export const metadata: Metadata = {
  title: 'Open source · Nishant Pushparaju',
  description: 'Contributions to Autoware, ROS 2 and Intel OpenVINO, and open code, models and datasets in robotics.',
};

export default function OpenSourcePage() {
  return (
    <Plain k="Open source" h="Code, models and data" lede="Contributions to Autoware, ROS 2 and Intel’s OpenVINO, and the repositories and datasets behind my projects.">
      <BigLinks
        items={[
          { k: 'Autoware', t: 'LiDAR filter crash fix', d: 'One bad point could crash the node. Fixed and merged.', href: 'https://github.com/autowarefoundation/autoware_universe/pull/13569' },
          { k: 'ROS 2', t: 'Faster messages in Python', d: 'A redundant check could cost 180 ms on a 6 MB point cloud. Merged.', href: 'https://github.com/ros2/rosidl_python/pull/273' },
          { k: 'Intel OpenVINO', t: 'Node.js model loading', d: 'Compiled models can be loaded from a tensor. Merged.', href: 'https://github.com/openvinotoolkit/openvino/pull/33401' },
          { k: 'GitHub', t: 'My repositories', d: 'Perception, planning, reinforcement learning and firmware.', href: siteConfig.github },
          { k: 'GitHub', t: 'ASAS Labs', d: 'Depth fusion, river mapping and Gaussian splatting.', href: 'https://github.com/ASAS-Labs' },
          { k: 'Hugging Face', t: 'Datasets', d: 'Point clouds, splats and training logs from the Hudson River.', href: siteConfig.huggingface },
        ]}
      />
      <section className="hm-block">
        <h2>Projects with open code</h2>
        <Minis
          items={[
            { href: GLASS, t: 'Depth perception' },
            { href: RIVER, t: 'Hudson River map' },
            { href: TERRA, t: 'Off-road perception' },
            { href: NCHSB, t: 'Ackermann vehicle' },
            { href: GO2, t: 'Quadruped locomotion' },
            { href: SWARM, t: 'Swarm robotics' },
            { href: NAV, t: 'Vision-only navigation' },
          ]}
        />
      </section>
    </Plain>
  );
}
