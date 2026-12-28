'use client';

import { useState } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { ClipFrame } from '@/components/gokart/film';
import { CASES, MIXUPS } from './data';

/** The six braking situations: a clip with both rules, and one sentence about each. */
export function Situations() {
  const [i, setI] = useState(0);
  const c = CASES[i];
  const go = (n: number) => setI((i + n + CASES.length) % CASES.length);
  return (
    <div className="cs-res">
      <div className="cs-res-tabs" role="group" aria-label="Which situation">
        {CASES.map((x, n) => (
          <button type="button" key={x.id} aria-pressed={n === i} onClick={() => setI(n)}>
            {x.tab}
          </button>
        ))}
      </div>
      <ClipFrame key={c.id} clip={{ stem: c.stem, ratio: '16 / 9', caption: c.t }} />
      <div className="tp-two" aria-live="polite">
        <div>
          <small>The first rule</small>
          <p>{c.was}</p>
        </div>
        <div>
          <small>The new rule</small>
          <p>{c.now}</p>
        </div>
      </div>
      <div className="cs-dia-go tp-go">
        <button type="button" onClick={() => go(-1)} aria-label="Previous situation">
          <ArrowLeft size={18} />
        </button>
        <button type="button" onClick={() => go(1)}>
          Next situation
          <ArrowRight size={18} />
        </button>
      </div>
    </div>
  );
}

/** Far mix-ups for three versions of the tracker. */
export function MixUps() {
  const max = Math.max(...MIXUPS.map((x) => x.v));
  return (
    <div className="cs-res">
      <h3>One number on two objects far apart</h3>
      <p className="cs-res-unit">How often it happened in the whole drive, for three versions in a row.</p>
      <table>
        <caption className="cs-hide">Far mix-ups for three versions of the tracker</caption>
        <tbody>
          {MIXUPS.map((x) => (
            <tr key={x.l} data-ours={x.ours}>
              <th scope="row">{x.l}</th>
              <td className="cs-res-bar">
                <i style={{ width: `${(x.v / max) * 100}%` }} />
              </td>
              <td className="cs-res-v">{x.v}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p className="cs-res-d tp-d">
        These three versions used {MIXUPS.map((x) => x.more).join(', then ').replace(/, then (\d+)$/, ' and finally $1')} numbers. The fewest numbers came with the most mistakes, so I stopped using that count as my score.
      </p>
    </div>
  );
}
