import type { Plan } from '@/components/case/tech';

type Cell = [number, number];
type Src = Omit<Plan['blocks'][number], 'w' | 'm'> & { w: Cell; m: Cell };
/** hv: sideways first, then up or down. vh: up or down first, then sideways. */
type Bend = 'hv' | 'vh';
type Line = [string, string, Bend?, Bend?];
type Box = [number, number, number, number];

const wide = ([c, r]: Cell): Box => [30 + c * 195, 60 + r * 105, 155, 76];
const phone = ([c, r]: Cell): Box => [14 + c * 126, 14 + r * 96, 110, 54];

function route(a: Box, b: Box, bend?: Bend) {
  const mx = (q: Box) => q[0] + q[2] / 2;
  const my = (q: Box) => q[1] + q[3] / 2;
  const right = mx(b) > mx(a);
  const down = my(b) > my(a);
  const ax = right ? a[0] + a[2] : a[0];
  const bx = right ? b[0] : b[0] + b[2];
  const ay = down ? a[1] + a[3] : a[1];
  const by = down ? b[1] : b[1] + b[3];
  if (my(a) === my(b)) return `M${ax} ${my(a)}H${bx}`;
  if (mx(a) === mx(b)) return `M${mx(a)} ${ay}V${by}`;
  return bend === 'vh' ? `M${mx(a)} ${ay}V${my(b)}H${bx}` : `M${ax} ${my(a)}H${mx(b)}V${by}`;
}

/** Block diagram from grid cells, so that the wide and the phone version need no hand-drawn lines. */
export function makePlan(start: string, src: Src[], lines: Line[]): Plan {
  const blocks = src.map((b) => ({ ...b, w: wide(b.w), m: phone(b.m) }));
  const at = (id: string) => blocks.find((b) => b.id === id)!;
  const rows = (k: 'w' | 'm') => Math.max(...src.map((b) => b[k][1])) + 1;
  return {
    start,
    blocks,
    edges: lines.map(([a, b, w, m]) => [a, b, route(at(a).w, at(b).w, w), route(at(a).m, at(b).m, m ?? w)]),
    view: { w: `0 40 1190 ${rows('w') * 105 + 10}`, m: `0 0 390 ${rows('m') * 96 - 14}` },
    lanes: { w: [], m: [] },
  };
}
