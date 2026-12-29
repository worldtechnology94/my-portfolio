import { useEffect, useRef } from 'react';

/**
 * A grid of image patches with moving "attention", as in a vision transformer.
 * Focus points drift on their own; the visitor's pointer adds the strongest one.
 */
const RAMP: [number, number[]][] = [
  [0, [29, 53, 214]],
  [0.4, [48, 92, 240]],
  [0.65, [38, 178, 232]],
  [0.85, [255, 208, 46]],
  [1, [255, 138, 43]],
];

const colour = (v: number) => {
  for (let i = 1; i < RAMP.length; i++) {
    const [b, to] = RAMP[i];
    if (v <= b) {
      const [a, from] = RAMP[i - 1];
      const t = (v - a) / (b - a);
      return `rgb(${from.map((c, k) => Math.round(c + (to[k] - c) * t)).join()})`;
    }
  }
  return 'rgb(255,138,43)';
};

const PatchField = ({ quiet = false }: { quiet?: boolean }) => {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const host = canvas?.parentElement;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !host || !ctx) return;

    const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    let w = 0, h = 0, size = 0, cols = 0, rows = 0, frame = 0, last = 0, visible = true;
    let heat = new Float32Array(0);
    const pointer = { x: 0, y: 0, on: 0, target: 0 };

    const draw = (time: number, settle: boolean) => {
      const t = time / 1000;
      const narrow = w < 860;
      // Drifting focus points, placed around the portrait.
      const focus = narrow
        ? [[0.16 + 0.05 * Math.sin(t * 0.4), 0.72, 1], [0.88, 0.8 + 0.05 * Math.cos(t * 0.5), 0.95]]
        : [
            [0.56 + 0.03 * Math.sin(t * 0.35), 0.3 + 0.08 * Math.cos(t * 0.45), 0.85],
            [0.95 + 0.02 * Math.cos(t * 0.3), 0.36 + 0.1 * Math.sin(t * 0.4), 1],
            [0.76 + 0.09 * Math.sin(t * 0.25), 0.1, 0.8],
          ];
      pointer.on += (pointer.target - pointer.on) * 0.08;
      const reach = Math.min(w, 1500) * (narrow ? 0.2 : 0.11);
      ctx.clearRect(0, 0, w, h);
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const x = (c + 0.5) * size, y = (r + 0.5) * size, i = r * cols + c;
          const grain = Math.abs(Math.sin(c * 12.9898 + r * 78.233) * 43758.5453) % 1;
          let v = 0;
          for (const [fx, fy, s] of focus) {
            const d = ((x - fx * w) ** 2 + (y - fy * h) ** 2) / (2 * reach * reach);
            v += s * Math.exp(-d);
          }
          const pd = ((x - pointer.x) ** 2 + (y - pointer.y) ** 2) / (2 * (reach * 0.85) ** 2);
          v = Math.max(v, pointer.on * 1.1 * Math.exp(-pd));
          v *= 0.62 + 0.45 * grain;
          v += 0.12 * grain;
          // Keep patches dark behind the text so it always stays readable.
          const calm = quiet ? 0.3 : narrow ? (y / h < 0.56 ? 0.25 : 1) : Math.min(1, Math.max(0.3, (x / w - 0.44) * 7));
          // The top rows sit behind the menu, so they stay dark too.
          v = Math.min(1, v, calm, y < 90 ? 0.35 : 1);
          heat[i] += (v - heat[i]) * (settle ? 1 : 0.09);
          ctx.fillStyle = colour(heat[i]);
          ctx.fillRect(c * size, r * size, size - 1, size - 1);
        }
      }
    };

    const loop = (time: number) => {
      frame = visible ? requestAnimationFrame(loop) : 0;
      if (time - last < 32) return;
      last = time;
      draw(time, false);
    };

    const resize = () => {
      const box = host.getBoundingClientRect();
      const dpr = Math.min(devicePixelRatio || 1, 2);
      w = box.width; h = box.height;
      canvas.width = w * dpr; canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      size = w / Math.max(9, Math.round(w / 58));
      cols = Math.ceil(w / size); rows = Math.ceil(h / size);
      heat = new Float32Array(cols * rows);
      draw(performance.now(), true);
    };

    const move = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return;
      const box = canvas.getBoundingClientRect();
      pointer.x = e.clientX - box.left; pointer.y = e.clientY - box.top; pointer.target = 1;
    };
    const leave = () => { pointer.target = 0; };

    const sizes = new ResizeObserver(resize);
    sizes.observe(host);
    const seen = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible && !frame && !still) frame = requestAnimationFrame(loop);
    });
    seen.observe(host);
    if (!still) {
      host.addEventListener('pointermove', move);
      host.addEventListener('pointerleave', leave);
    }
    return () => {
      cancelAnimationFrame(frame);
      visible = false;
      sizes.disconnect(); seen.disconnect();
      host.removeEventListener('pointermove', move);
      host.removeEventListener('pointerleave', leave);
    };
  }, [quiet]);

  return <canvas ref={ref} className="patches" aria-hidden="true" />;
};

export default PatchField;
