// The shape of one page of the blog hero's magazine, shared by the art (server) and its intro (client).
// `turn` runs from 0 (lying flat on the right) to 1 (flat on the left), lifting as it goes over.
export const SPINE = 306

export function leaf(turn: number) {
  const c = Math.cos(turn * Math.PI)
  const s = Math.sin(turn * Math.PI)
  const p = (out: number, y: number, lift: number) => `${(SPINE + out * c).toFixed(1)} ${(y - lift * s).toFixed(1)}`
  return `M${p(0, 170, 0)}C${p(54, 130, 64)} ${p(150, 124, 82)} ${p(222, 148, 78)}L${p(236, 378, 78)}C${p(160, 354, 82)} ${p(60, 360, 54)} ${p(0, 400, 0)}Z`
}

// Carries flat art printed on a page along with it. `side` is 1 for the page's front (drawn where the right page lies)
// and -1 for its back (drawn where the left page lies).
export function printed(turn: number, side: 1 | -1) {
  const c = Math.cos(turn * Math.PI) * side
  const tilt = -0.34 * side * Math.sin(turn * Math.PI)
  return `matrix(${c.toFixed(4)},${tilt.toFixed(4)},0,1,${(SPINE * (1 - c)).toFixed(2)},${(-SPINE * tilt).toFixed(2)})`
}
