// Each surface has the same topology. A strand always maps to one closed
// curve, even if the next shape has a different number of lobes or layers.
const { cos, sin, PI } = Math;
const turn = 2 * PI;

function knot(t) {
  return [
    52 * cos(t) + 87 * cos(2 * t),
    52 * sin(t) - 87 * sin(2 * t),
    58 * sin(3 * t),
  ];
}

// A local frame perpendicular to the trefoil keeps the threads the same
// thickness around tight corners. Twist the oval section along the path.
function braid(t, s) {
  const [x, y, z] = knot(t);
  const [x1, y1, z1] = knot(t + 0.001);
  const dx = x1 - x,
    dy = y1 - y,
    dz = z1 - z;
  const length = Math.hypot(dx, dy, dz);
  const plane = Math.hypot(dx, dy);
  const twist = 3 * t;
  const a = 33 * cos(s + t),
    b = 16 * sin(s + t);
  const u = a * cos(twist) - b * sin(twist);
  const v = a * sin(twist) + b * cos(twist);
  return [
    x + (-dy * u - ((dx * dz) / length) * v) / plane,
    y + (dx * u - ((dy * dz) / length) * v) / plane,
    z + (plane / length) * v,
  ];
}

function atom(t, s, group) {
  const angle = (group * PI) / 3;
  const x = (143 + 15 * cos(s)) * cos(t);
  const y = (49 + 14 * cos(s)) * sin(t);
  return [
    x * cos(angle) - y * sin(angle),
    x * sin(angle) + y * cos(angle),
    59 * sin(t) + 13 * sin(s),
  ];
}

function layers(t, s, group) {
  const r = (115 + cos(s) * 10) / (cos(t) ** 6 + sin(t) ** 6) ** (1 / 6);
  const angle = t + PI / 4;
  return [
    r * cos(angle),
    0.48 * r * sin(angle) + (group - 1) * 66 + 13 * sin(s),
    0.78 * r * sin(angle) - (group - 1) * 34,
  ];
}

function bloom(t, s) {
  const r = 97 + 40 * cos(6 * t + s * 0.58) + 22 * sin(s * 0.5);
  return [r * cos(t), r * sin(t), 66 * sin(6 * t + s * 0.58) + 24 * cos(s)];
}

function globe(t, s) {
  const r = 134 + 16 * sin(4 * t + 3 * s);
  return [r * cos(t) * cos(s / 2), r * sin(t), r * cos(t) * sin(s / 2)];
}

const shapes = { braid, atom, layers, bloom, globe };

export function makeSurface(name, strands, samples) {
  const points = new Float32Array(strands * samples * 3);
  const grouped = name === "atom" || name === "layers";
  const count = grouped ? strands / 3 : strands;
  let offset = 0;
  for (let i = 0; i < strands; i++) {
    const phase = (turn * (i % count)) / count;
    for (let j = 0; j < samples; j++) {
      points.set(
        shapes[name]((j * turn) / samples, phase, Math.floor(i / count)),
        offset,
      );
      offset += 3;
    }
  }
  return points;
}
