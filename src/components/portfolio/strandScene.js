import { makeSurface } from "./strandGeometry";

// Coordinates match the orbit illustration, independent of pixel density.
const palettes = {
  braid: ["#43a7ff", "#6e38ff", "#4f20c9", "#ce63ff"],
  atom: ["#6336de", "#bc42ee", "#6637ed", "#6191ff"],
  layers: ["#27d2e5", "#398aff", "#194cca", "#667eff"],
  bloom: ["#ffac27", "#ff7636", "#ec4165", "#be3893"],
  globe: ["#58d58e", "#0bb89b", "#00788f", "#42c5ff"],
};

export function createStrandScene(canvas, control, onPreview) {
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const compact = canvas.clientWidth < 420;
  const strands = compact ? 39 : 54;
  const samples = compact ? 120 : 168;
  const cache = new Map();
  function surface(name) {
    if (!cache.has(name)) cache.set(name, makeSurface(name, strands, samples));
    return cache.get(name);
  }

  let target = surface("braid");
  const current = target.slice(),
    source = target.slice();
  const spread = new Float32Array(strands);
  for (let i = 0; i < strands; i++) {
    spread[i] = (i * 0.618034) % 1;
    // Start as a loose vortex and wind the strands together on arrival.
    for (let j = 0; j < samples; j++) {
      const a = (2 * Math.PI * j) / samples + i * 0.12;
      const r = 55 + 156 * spread[i];
      const p = (i * samples + j) * 3;
      source[p] = r * Math.cos(a);
      source[p + 1] = r * Math.sin(a) * 0.55;
      source[p + 2] = r * Math.sin(a) * 0.8;
    }
  }

  let name = "braid",
    previous = name;
  let visible = false,
    paused = false,
    frame,
    last;
  let time = 0,
    progress = 0,
    spin = -0.48,
    velocity = 0;
  let tourStep = 0;
  let tiltX = 0,
    tiltY = 0,
    aimX = 0,
    aimY = 0;
  let drag, suppressClick;
  const gradients = {};
  const { cos, sin } = Math;

  function draw() {
    ctx.clearRect(-280, -225, 560, 480);
    const pitch = 0.16 * sin(time * 0.57) + tiltX;
    const yaw = 0.19 * cos(time * 0.45) + tiltY;
    const roll = spin + 0.06 * sin(time * 0.7);
    const cx = cos(pitch),
      sx = sin(pitch),
      cy = cos(yaw),
      sy = sin(yaw);
    const cr = cos(roll),
      sr = sin(roll);
    const stride = samples * 3;

    for (let i = 0; i < strands; i++) {
      const phase = (i * 2 * Math.PI) / strands;
      const t = Math.max(
        0,
        Math.min(1, progress * 1.28 - (i / strands) * 0.28),
      );
      const mix = t * t * (3 - 2 * t);
      const wave = 0.035 * sin(phase * 2 + time * 1.4);
      const radius = 1 + wave;
      const spark = ((spread[i] + time * 0.075) % 1) * samples;
      const head = Math.floor(spark);
      const fraction = spark - head;
      let px, py;
      ctx.beginPath();
      // Repeat the first point so a spark also glides across the closing edge.
      for (let j = 0; j <= samples; j++) {
        const p = i * stride + (j === samples ? 0 : j * 3);
        if (progress < 1) {
          for (let k = p; k < p + 3; k++) {
            current[k] = source[k] + (target[k] - source[k]) * mix;
          }
        }
        const x = current[p],
          y = current[p + 1],
          z = current[p + 2];
        const x1 = x * cy + z * sy;
        const z1 = z * cy - x * sy;
        const y1 = y * cx - z1 * sx;
        const scale = (radius * 900) / (900 - y * sx - z1 * cx);
        const u = (x1 * cr - y1 * sr) * scale;
        const v = (x1 * sr + y1 * cr) * scale;
        ctx.lineTo(u, v);
        if (j === head) {
          px = u;
          py = v;
        }
        if (j === head + 1) {
          px += (u - px) * fraction;
          py += (v - py) * fraction;
        }
      }
      ctx.closePath();
      ctx.strokeStyle = gradients[spread[i] < mix ? name : previous];
      ctx.globalAlpha = 0.55 + 0.2 * cos(phase * 3 - time * 1.8);
      ctx.stroke();
      if (i % 3 === 0) {
        ctx.globalAlpha = 0.95;
        ctx.beginPath();
        ctx.arc(px, py, 2.1, 0, 2 * Math.PI);
        ctx.fillStyle = ctx.strokeStyle;
        ctx.fill();
      }
    }
  }

  function tick(now) {
    const dt = last === undefined ? 0 : Math.min((now - last) / 1000, 0.05);
    last = now;
    time += dt;
    if (time > (tourStep + 1) * 4.5) {
      if (!onPreview(tourStep++)) tourStep = Infinity;
    }
    if (progress < 1) {
      progress = Math.min(1, progress + dt / 0.95);
      if (progress === 1) current.set(target);
    }
    const follow = 1 - Math.exp(-dt * 7);
    tiltX += (aimX - tiltX) * follow;
    tiltY += (aimY - tiltY) * follow;
    if (!drag) {
      spin += velocity * dt;
      velocity *= Math.exp(-4.5 * dt);
      if (name === "braid") spin += dt * 0.11;
      else if (progress < 1) spin *= Math.exp(-dt * 6);
    }
    draw();
    frame = requestAnimationFrame(tick);
  }

  function sync() {
    cancelAnimationFrame(frame);
    last = undefined;
    if (paused || reduced.matches) {
      progress = 1;
      current.set(target);
      velocity = 0;
      draw();
    } else if (visible && !document.hidden) {
      frame = requestAnimationFrame(tick);
    }
  }

  function resize() {
    const width = Math.round(
      canvas.clientWidth * Math.min(2, devicePixelRatio),
    );
    if (!width) return;
    canvas.width = width;
    canvas.height = Math.round((width * 480) / 560);
    ctx.setTransform(
      width / 560,
      0,
      0,
      width / 560,
      width / 2,
      (225 * width) / 560,
    );
    ctx.lineWidth = compact ? 1.18 : 0.85;
    ctx.lineJoin = "round";
    for (const [key, colors] of Object.entries(palettes)) {
      const gradient = ctx.createLinearGradient(-130, -120, 120, 145);
      colors.forEach((color, index) =>
        gradient.addColorStop(index / (colors.length - 1), color),
      );
      gradients[key] = gradient;
    }
    draw();
  }

  const sizing = new ResizeObserver(resize);
  const viewport = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    sync();
  });
  sizing.observe(canvas);
  viewport.observe(canvas);
  document.addEventListener("visibilitychange", sync);
  reduced.addEventListener("change", sync);

  function select(next) {
    if (next === name) return;
    previous = name;
    name = next;
    spin = Math.atan2(sin(spin), cos(spin));
    source.set(current);
    target = surface(name);
    progress = 0;
    sync();
  }

  // Keep pointer tracking outside React so a drag never re-renders the page.
  function start(event) {
    suppressClick = false;
    if (event.button !== 0 || !event.isPrimary || reduced.matches || paused)
      return;
    control.setPointerCapture(event.pointerId);
    drag = {
      x: event.clientX,
      last: event.timeStamp,
      id: event.pointerId,
      distance: 0,
    };
    velocity = 0;
  }
  function move(event) {
    if (reduced.matches || paused || !event.isPrimary) return;
    const rect = control.getBoundingClientRect();
    aimY = ((event.clientX - rect.left) / rect.width - 0.5) * 0.85;
    aimX = (0.5 - (event.clientY - rect.top) / rect.height) * 0.85;
    if (drag?.id === event.pointerId) {
      const delta = event.clientX - drag.x;
      const angle = (delta * Math.PI) / rect.width;
      spin += angle;
      velocity = Math.max(
        -7,
        Math.min(7, (angle * 1000) / Math.max(8, event.timeStamp - drag.last)),
      );
      drag.x = event.clientX;
      drag.distance += Math.abs(delta);
      drag.last = event.timeStamp;
    }
  }
  function leave() {
    aimX = aimY = 0;
  }
  function end(event) {
    if (!drag || drag.id !== event.pointerId) return;
    suppressClick = drag.distance > 5;
    if (event.timeStamp - drag.last > 85 || event.type === "pointercancel")
      velocity = 0;
    drag = null;
    leave();
  }
  function preventDragClick(event) {
    if (suppressClick && event.detail > 0) event.preventDefault();
  }

  control.addEventListener("click", preventDragClick);
  control.addEventListener("pointerdown", start);
  control.addEventListener("pointermove", move);
  control.addEventListener("pointerleave", leave);
  control.addEventListener("pointerup", end);
  control.addEventListener("pointercancel", end);

  return {
    select,
    stopTour() {
      tourStep = Infinity;
    },
    pause(value) {
      paused = value;
      sync();
    },
    destroy() {
      cancelAnimationFrame(frame);
      sizing.disconnect();
      viewport.disconnect();
      document.removeEventListener("visibilitychange", sync);
      reduced.removeEventListener("change", sync);
      control.removeEventListener("click", preventDragClick);
      control.removeEventListener("pointerdown", start);
      control.removeEventListener("pointermove", move);
      control.removeEventListener("pointerleave", leave);
      control.removeEventListener("pointerup", end);
      control.removeEventListener("pointercancel", end);
    },
  };
}
