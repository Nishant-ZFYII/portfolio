import type { Metadata } from 'next';
import { ClipFrame } from '@/components/gokart/film';
import { BigLinks } from '@/components/hudson/parts';
import { Plain } from '@/components/home/page';
import { GLASS, QUANT, RIVER } from '@/components/home/data';
import { PAPER_URL } from '@/components/hudson/data';
import { siteConfig } from '@/lib/shared';

export const metadata: Metadata = {
  title: 'Publications · Nishant Pushparaju',
  description: 'IEEE CASE 2026 paper on depth perception, a Gaussian splatting study and open LiDAR map of the Hudson River, and a survey on price forecasting.',
};

export default function PapersPage() {
  return (
    <Plain k="Publications" h="Papers, datasets and research">
      <section className="hm-block">
        <div className="hm-paper">
          <ClipFrame clip={{ stem: '/videos/case/live', ratio: '16 / 9', caption: 'One drive along the glass corridor: camera, raw depth camera, and the picture after our method.' }} />
          <div>
            <small>IEEE CASE 2026 · First author</small>
            <h2>Self-Calibrating Depth Fusion Under Time-of-Flight Failure for Indoor Mobile Robots</h2>
            <p>
              A depth camera goes blind on glass, exactly where an indoor robot needs it. The paper uses the pixels that still work to calibrate a small learned depth network on the fly, so the robot gets a full depth
              picture in real units on its own computer.
            </p>
            <dl>
              <div>
                <dt>218 FPS</dt>
                <dd>On a Jetson Orin Nano</dd>
              </div>
              <div>
                <dt>5.31 M</dt>
                <dd>Parameters in the network</dd>
              </div>
              <div>
                <dt>2.7 GB</dt>
                <dd>Of memory on the robot</dd>
              </div>
            </dl>
          </div>
        </div>
        <BigLinks
          items={[
            { k: 'IEEE Xplore', t: 'Read the paper', d: 'The published version.', href: siteConfig.ieee },
            { k: 'Project', t: 'See how it works', d: 'The story, with clips from the corridor.', href: GLASS },
            { k: 'GitHub', t: 'Code', d: 'Training, export and ROS 2 nodes.', href: 'https://github.com/ASAS-Labs/tof-depth-fusion' },
            { k: 'Hugging Face', t: 'Models', d: 'The trained networks.', href: 'https://huggingface.co/collections/NishantPushparaju/bootstrap-perception-monocular-depth-models' },
          ]}
        />
      </section>

      <section className="hm-block">
        <div className="hm-paper">
          <ClipFrame clip={{ stem: '/videos/hudson/deep/final', ratio: '16 / 9', caption: 'The final splat of the esplanade, from one pass with the go-kart.' }} />
          <div>
            <small>ASAS Labs, NYU · Draft, December 2026</small>
            <h2>What Bounds a Single-Pass Gaussian Splat Map?</h2>
            <p>
              One drive past a scene is the cheapest way to capture it, and the hardest to turn into a good 3D model. The paper builds the whole pipeline, from the robot to the browser, and measures what limits the result: the
              camera, the training, or the way it is scored.
            </p>
            <dl>
              <div>
                <dt>0.7 mi</dt>
                <dd>Captured in one pass</dd>
              </div>
              <div>
                <dt>19</dt>
                <dd>Sections, joined into one 3D scene</dd>
              </div>
              <div>
                <dt>47</dt>
                <dd>Training runs with public logs</dd>
              </div>
            </dl>
          </div>
        </div>
        <BigLinks
          items={[
            { k: 'PDF', t: 'Read the draft', d: 'With a supplement of 13 pages.', href: PAPER_URL },
            { k: 'Project', t: 'See how it works', d: 'Five versions, and what each one fixed.', href: `${RIVER}/training-the-splat` },
            { k: 'Browser', t: 'Open the 3D model', d: 'Walk along the river yourself.', href: 'https://huggingface.co/spaces/ASASLab/hudson-esplanade' },
            { k: 'GitHub', t: 'Code', d: 'Training, evaluation, viewer and app.', href: 'https://github.com/ASAS-Labs/Gaussian-Splatting' },
          ]}
        />
      </section>

      <section className="hm-block">
        <div className="hm-paper">
          <ClipFrame clip={{ stem: '/videos/hudson/colour', ratio: '16 / 9', caption: 'The LiDAR map, with every point colored from the camera.' }} />
          <div>
            <small>ASAS Labs, NYU · Open dataset, December 2026</small>
            <h2>Hudson River Esplanade: a georeferenced, colored LiDAR map</h2>
            <p>
              LiDAR, inertial and GPS data joined into one map that stays in place over the whole route. The people who walked past were taken out, every point got its color from the camera, and the result is free to use.
            </p>
            <dl>
              <div>
                <dt>72.7 M</dt>
                <dd>Colored LiDAR points</dd>
              </div>
              <div>
                <dt>12 ft</dt>
                <dd>From GPS at the end of the path</dd>
              </div>
              <div>
                <dt>5,095 ft</dt>
                <dd>Away from it before my fix</dd>
              </div>
            </dl>
          </div>
        </div>
        <BigLinks
          items={[
            { k: 'Browser', t: 'Open the map', d: 'The full route as a point cloud.', href: 'https://asas-labs.github.io/Hudson-River-Mapping/' },
            { k: 'Project', t: 'See how it works', d: 'The drive, the map and the colors.', href: RIVER },
            { k: 'Hugging Face', t: 'Dataset', d: 'The colored point cloud to download.', href: 'https://huggingface.co/datasets/ASASLab/hudson-esplanade-pointcloud' },
            { k: 'GitHub', t: 'Code', d: 'Calibration, coloring and the viewer.', href: 'https://github.com/ASAS-Labs/Hudson-River-Mapping' },
          ]}
        />
      </section>

      <section className="hm-block">
        <div className="hm-paper">
          <ClipFrame clip={{ stem: '/videos/quant/survey', ratio: '16 / 9', caption: 'Pages from the survey.' }} />
          <div>
            <small>NYU Quantum Geometric Intelligence Lab · January 2026</small>
            <h2>Survey of Commodity Price Forecasting</h2>
            <p>
              A 73-page survey of the lab by five people, with me as first author: where the data comes from, which models are used, from classical time series to attention networks, and how to score a forecast. The next
              group in the lab started with it.
            </p>
          </div>
        </div>
        <BigLinks
          items={[
            { k: 'PDF', t: 'Read the survey', d: 'The current draft, on GitHub.', href: 'https://github.com/Nishant-ZFYII/AI_ML_Quants_VIP/blob/main/Survey_of_Commodity_Price_Forecasting%20(2).pdf' },
            { k: 'Project', t: 'See the experiments', d: 'Four models on 17 years of wheat prices.', href: QUANT },
          ]}
        />
      </section>
    </Plain>
  );
}
