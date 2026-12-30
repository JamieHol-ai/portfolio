"use client";

import { useEffect, useRef, useState } from "react";
import { FiPause, FiPlay } from "react-icons/fi";

// Illustrative course inspired by the project plot. All distances are display units.
const course =
  "M 164 332 C 54 340 58 208 133 207 L 208 207 C 267 207 259 136 207 136 L 157 136 C 69 136 79 50 152 50 L 211 50 C 299 50 262 164 384 164 L 503 164 Q 578 164 578 241 L 578 263 C 578 354 501 412 428 352 C 376 310 329 294 270 329 C 229 354 202 329 164 332 Z";

function initialise(canvas: HTMLCanvasElement) {
  const ctx = canvas.getContext("2d")!;
  const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
  path.setAttribute("d", course);
  const length = path.getTotalLength();
  const count = 1440;
  const samples = Array.from({ length: count }, (_, i) => {
    const p = path.getPointAtLength((length * i) / count);
    const q = path.getPointAtLength((length * ((i + 1) % count)) / count);
    return { x: p.x, y: p.y, angle: Math.atan2(q.y - p.y, q.x - p.x) };
  });
  const cones = samples.flatMap(({ x, y, angle }, i) =>
    i % 18
      ? []
      : [-1, 1].map((side) => ({
          x: x - side * 22 * Math.sin(angle),
          y: y + side * 22 * Math.cos(angle),
          colour: side === 1 ? "#ffc768" : "#52d9ff",
        })),
  );
  const base = document.createElement("canvas");
  const scale = Math.min(2, window.devicePixelRatio || 1);
  base.width = canvas.width = 660 * scale;
  base.height = canvas.height = 460 * scale;
  const bg = base.getContext("2d")!;
  for (const c of [bg, ctx]) {
    c.scale(scale, scale);
    c.translate(330, 230);
    c.rotate(-0.3);
    c.translate(-330, -215);
  }
  const route = new Path2D(course);
  bg.strokeStyle = "rgba(139,111,245,.12)";
  bg.lineWidth = 44;
  bg.stroke(route);
  bg.lineWidth = 1.3;
  bg.setLineDash([5, 5]);
  bg.strokeStyle = "#8575b8";
  bg.stroke(route);
  // Cache a deterministic scatter of returns around each landmark.
  let seed = 12345;
  const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  for (const { x, y, colour } of cones) {
    bg.fillStyle = colour;
    for (let j = 0; j < 55; j++) {
      const radius = random() ** 2 * 19;
      const theta = random() * Math.PI * 2;
      bg.globalAlpha = random() * 0.55;
      bg.fillRect(
        x + radius * Math.cos(theta),
        y + radius * Math.sin(theta),
        1.2,
        1.2,
      );
    }
    bg.globalAlpha = 1;
    bg.beginPath();
    bg.arc(x, y, 2.9, 0, Math.PI * 2);
    bg.fill();
  }

  return (progress: number) => {
    ctx.save();
    ctx.resetTransform();
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(base, 0, 0);
    ctx.restore();
    const index = Math.floor(progress * count);
    const { x, y, angle } = samples[index];
    ctx.save();
    ctx.shadowColor = "#a768ff";
    ctx.shadowBlur = 12 * scale;
    ctx.strokeStyle = "#bb94ff";
    ctx.lineWidth = 3;
    ctx.lineCap = "round";
    for (let i = 30; i > 0; i--) {
      ctx.globalAlpha = (31 - i) / 30;
      ctx.beginPath();
      for (let k = 0; k <= 12; k++) {
        const p = samples[(count + index - i * 12 + k) % count];
        ctx.lineTo(p.x, p.y);
      }
      ctx.stroke();
    }
    ctx.restore();
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(angle);
    const beam = ctx.createRadialGradient(0, 0, 0, 0, 0, 148);
    beam.addColorStop(0, "#bc9aff99");
    beam.addColorStop(1, "#9762ff00");
    ctx.fillStyle = beam;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.arc(0, 0, 148, -1.02, 1.02);
    ctx.fill();
    ctx.restore();
    for (const cone of cones) {
      const dx = cone.x - x,
        dy = cone.y - y;
      if (
        dx * Math.cos(angle) + dy * Math.sin(angle) <
          0.52 * Math.hypot(dx, dy) ||
        Math.hypot(dx, dy) > 145
      )
        continue;
      ctx.strokeStyle = "#ceb4ff99";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(cone.x, cone.y);
      ctx.stroke();
      ctx.strokeStyle = cone.colour;
      ctx.beginPath();
      ctx.arc(cone.x, cone.y, 6, 0, Math.PI * 2);
      ctx.stroke();
    }
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(angle);
    ctx.fillStyle = "#100c24";
    ctx.strokeStyle = "#dad0ff";
    for (const axle of [-13, 8])
      for (const side of [-12, 6]) {
        ctx.fillRect(axle, side, 8, 6);
        ctx.strokeRect(axle, side, 8, 6);
      }
    ctx.fillStyle = "#fff";
    ctx.fill(
      new Path2D(
        "M-19 -11h4v7l8 -3h10l5 4 8 1v-8h3v20h-3v-8l-8 1 -5 4h-10l-8 -3v7h-4Z",
      ),
    );
    ctx.fillStyle = "#7540df";
    ctx.fillRect(-6, -3, 9, 6);
    ctx.restore();
  };
}

export default function Circuit() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const [playing, setPlaying] = useState(false);
  const progress = useRef(0.56);
  const render = useRef<(p: number) => void>();
  useEffect(() => {
    const draw = initialise(canvas.current!);
    render.current = draw;
    draw(progress.current);
    const preference = matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setPlaying(!preference.matches);
    sync();
    preference.addEventListener("change", sync);
    return () => preference.removeEventListener("change", sync);
  }, []);
  useEffect(() => {
    if (!playing) return;
    let frame: number,
      last = 0;
    function tick(now: number) {
      if (last)
        progress.current =
          (progress.current + Math.min(now - last, 64) / 22000) % 1;
      last = now;
      render.current?.(progress.current);
      frame = requestAnimationFrame(tick);
    }
    const observer = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame);
      last = 0;
      if (entry.isIntersecting) frame = requestAnimationFrame(tick);
    });
    observer.observe(canvas.current!);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [playing]);
  return (
    <figure className="circuit">
      <canvas
        ref={canvas}
        width="660"
        height="460"
        role="img"
        aria-label="Simulated Formula Student car tracking a circuit of blue and yellow cones. Purple rays show detected cones and the trail shows estimated position."
      />
      <figcaption>
        <span>Formula Student · Localisation simulation</span>
        <button
          aria-label={playing ? "Pause simulation" : "Play simulation"}
          onClick={() => setPlaying(!playing)}
        >
          {playing ? <FiPause /> : <FiPlay />}
        </button>
      </figcaption>
    </figure>
  );
}
