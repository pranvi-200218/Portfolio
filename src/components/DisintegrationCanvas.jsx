import { useEffect, useRef } from "react";

export function triggerDisintegration(rect, count = 130) {
  window.dispatchEvent(
    new CustomEvent("portfolio:disintegrate", { detail: { rect, count } })
  );
}

export default function DisintegrationCanvas() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    let W = 0, H = 0, rafId = 0;
    const sparks = [];
    const palette = ["#FFF0DC", "#F2DEC2", "#790B13", "#9E1620"];

    const resize = () => {
      W = canvas.width = window.innerWidth;
      H = canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    const onTrigger = (e) => {
      const { rect, count } = e.detail;
      for (let i = 0; i < count; i++) {
        const angle = Math.random() * Math.PI * 2;
        const speed = 1 + Math.random() * 4.5;
        sparks.push({
          x: rect.left + Math.random() * rect.width,
          y: rect.top + Math.random() * rect.height,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 1.2,
          size: 2 + Math.random() * 4,
          alpha: 1,
          decay: 0.014 + Math.random() * 0.02,
          color: palette[i % palette.length],
        });
      }
    };

    window.addEventListener("portfolio:disintegrate", onTrigger);

    const loop = () => {
      ctx.clearRect(0, 0, W, H);
      for (let i = sparks.length - 1; i >= 0; i--) {
        const s = sparks[i];
        s.x += s.vx;
        s.y += s.vy;
        s.vy += 0.04;
        s.alpha -= s.decay;
        if (s.alpha <= 0) {
          sparks.splice(i, 1);
          continue;
        }
        ctx.globalAlpha = s.alpha;
        ctx.fillStyle = s.color;
        ctx.fillRect(s.x, s.y, s.size, s.size);
      }
      ctx.globalAlpha = 1;
      rafId = requestAnimationFrame(loop);
    };
    rafId = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("portfolio:disintegrate", onTrigger);
    };
  }, []);

  return <canvas id="disintegration-canvas" ref={canvasRef} />;
}
