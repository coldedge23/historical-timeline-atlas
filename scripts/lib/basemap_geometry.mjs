// Planar geometry for the base map build scripts: clipping rings and lines to an axis-aligned box, Douglas-Peucker
// simplification and ring area. Works on [a, b] points in any planar frame (degrees or pixels). Pure, no data.
// Used by scripts/build_pacificwar_basemap.mjs (scripts/build_europewar_basemap.mjs keeps its own copy of the same
// ring functions so its output stays byte-identical).

// Sutherland-Hodgman: a closed ring (first point not repeated) against { minA, maxA, minB, maxB }.
export function clipRing(ring, box) {
  const sides = [
    [p => p[0] >= box.minA, (p, q) => cross(p, q, 0, box.minA)], [p => p[0] <= box.maxA, (p, q) => cross(p, q, 0, box.maxA)],
    [p => p[1] >= box.minB, (p, q) => cross(p, q, 1, box.minB)], [p => p[1] <= box.maxB, (p, q) => cross(p, q, 1, box.maxB)],
  ];
  let out = ring;
  for (const [inside, intersect] of sides) {
    const input = out; out = [];
    for (let i = 0; i < input.length; i++) {
      const cur = input[i], prev = input[(i + input.length - 1) % input.length];
      if (inside(cur)) { if (!inside(prev)) out.push(intersect(prev, cur)); out.push(cur); }
      else if (inside(prev)) out.push(intersect(prev, cur));
    }
    if (!out.length) return [];
  }
  return out;
}
function cross(p, q, axis, value) {
  const t = (value - p[axis]) / (q[axis] - p[axis]);
  return axis === 0 ? [value, p[1] + t * (q[1] - p[1])] : [p[0] + t * (q[0] - p[0]), value];
}

// Liang-Barsky: an open polyline against the box; returns the pieces inside, each a polyline of 2+ points.
export function clipLine(points, box) {
  const pieces = [];
  let current = null;
  const close = () => { if (current && current.length >= 2) pieces.push(current); current = null; };
  for (let i = 1; i < points.length; i++) {
    const segment = clipSegment(points[i - 1], points[i], box);
    if (!segment) { close(); continue; }
    const [a, b] = segment;
    const last = current?.[current.length - 1];
    if (!last || last[0] !== a[0] || last[1] !== a[1]) { close(); current = [a]; }
    current.push(b);
    // The segment left the box: the next inside part starts a new piece.
    if (b[0] !== points[i][0] || b[1] !== points[i][1]) close();
  }
  close();
  return pieces;
}
function clipSegment(p, q, box) {
  const dx = q[0] - p[0], dy = q[1] - p[1];
  let t0 = 0, t1 = 1;
  for (const [denom, num] of [[-dx, p[0] - box.minA], [dx, box.maxA - p[0]], [-dy, p[1] - box.minB], [dy, box.maxB - p[1]]]) {
    if (denom === 0) { if (num < 0) return null; continue; }
    const t = num / denom;
    if (denom < 0) { if (t > t1) return null; if (t > t0) t0 = t; }
    else { if (t < t0) return null; if (t < t1) t1 = t; }
  }
  const at = (t) => (t === 0 ? p : t === 1 ? q : [p[0] + t * dx, p[1] + t * dy]);
  return [at(t0), at(t1)];
}

// Douglas-Peucker on an open polyline; keeps both end points.
export function simplify(points, tolerance) {
  if (points.length < 3) return points;
  const keep = new Uint8Array(points.length); keep[0] = keep[points.length - 1] = 1;
  const stack = [[0, points.length - 1]];
  while (stack.length) {
    const [a, b] = stack.pop();
    let worst = -1, at = -1;
    const [ax, ay] = points[a], [bx, by] = points[b], len = Math.hypot(bx - ax, by - ay) || 1;
    for (let i = a + 1; i < b; i++) {
      const d = Math.abs((bx - ax) * (ay - points[i][1]) - (ax - points[i][0]) * (by - ay)) / len;
      if (d > worst) { worst = d; at = i; }
    }
    if (worst > tolerance) { keep[at] = 1; stack.push([a, at], [at, b]); }
  }
  return points.filter((_, i) => keep[i]);
}
// A closed ring: split at the point farthest from the first, so neither half has identical end points.
export function simplifyRing(ring, tolerance) {
  let far = 0, best = -1;
  ring.forEach((p, i) => { const d = Math.hypot(p[0] - ring[0][0], p[1] - ring[0][1]); if (d > best) { best = d; far = i; } });
  if (far === 0) return [];
  const first = simplify(ring.slice(0, far + 1), tolerance), second = simplify([...ring.slice(far), ring[0]], tolerance);
  return [...first, ...second.slice(1, -1)];
}
export const area = (ring) => ring.reduce((sum, p, i) => { const q = ring[(i + 1) % ring.length]; return sum + p[0] * q[1] - q[0] * p[1]; }, 0) / 2;
