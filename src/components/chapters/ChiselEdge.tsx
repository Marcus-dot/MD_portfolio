/*
 * Where a dark room breaks into a paper one: an edge like stone split under
 * a chisel, angular and uneven, with a few chips knocked loose above it.
 * Deterministic (seeded), so server and client draw the same break.
 *
 * from  the colour above the break
 * to    the colour below it
 */
function rand(seed: number) {
  let s = seed;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

export default function ChiselEdge({
  from,
  to,
  seed = 7,
  flip = false,
}: {
  from: string;
  to: string;
  seed?: number;
  flip?: boolean;
}) {
  const r = rand(seed);
  const W = 1440, H = 120;
  const pts: [number, number][] = [];
  for (let x = 0; x <= W; ) {
    pts.push([x, 40 + r() * 54]);
    x += 18 + r() * 64;
  }
  pts.push([W, 40 + r() * 54]);
  const edge = pts.map(([x, y]) => `${x.toFixed(0)},${y.toFixed(0)}`).join(" ");
  // chips: small squares above the break, the colour of what lies below
  const chips = Array.from({ length: 9 }, () => {
    const x = r() * W, y = 6 + r() * 30, s = 4 + r() * 7;
    return { x, y, s, rot: r() * 40 - 20 };
  });
  return (
    <div aria-hidden className="relative -my-px" style={{ background: from, transform: flip ? "scaleY(-1)" : undefined }}>
      <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" className="block h-[clamp(56px,8vw,120px)] w-full">
        <polygon points={`0,${H} ${edge} ${W},${H}`} fill={to} />
        {chips.map((c, i) => (
          <rect key={i} x={c.x} y={c.y} width={c.s} height={c.s} fill={to} transform={`rotate(${c.rot.toFixed(0)} ${c.x.toFixed(0)} ${c.y.toFixed(0)})`} />
        ))}
      </svg>
    </div>
  );
}
