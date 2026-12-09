import { useEffect, useRef } from "react";

export default function ParticlePortrait3D({ src = "/assets/img/profile1.png" }) {
  const canvasRef = useRef(null);
  const stateRef = useRef({
    particles: [],
    mouse: { x: -9999, y: -9999, nx: 0, ny: 0, inside: false },
    rotX: 0,
    rotY: 0,
    exploded: false,
    loaded: false,
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    let rafId = 0;

    const W = 400;
    const H = 470;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = W * dpr;
    canvas.height = H * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const img = new Image();
    img.src = src;
    img.onload = () => {
      const off = document.createElement("canvas");
      off.width = W;
      off.height = H;
      const octx = off.getContext("2d");

      const scale = Math.max(W / img.width, H / img.height) * 0.96;
      const dw = img.width * scale;
      const dh = img.height * scale;
      const dx = (W - dw) / 2;
      const dy = (H - dh) * 0.14;
      octx.drawImage(img, dx, dy, dw, dh);

      const data = octx.getImageData(0, 0, W, H).data;
      const step = 2; // High-density pixel sampling for sharp clarity
      const particles = [];

      for (let py = 0; py < H; py += step) {
        for (let px = 0; px < W; px += step) {
          const idx = (py * W + px) * 4;
          const r = data[idx];
          const g = data[idx + 1];
          const b = data[idx + 2];
          const a = data[idx + 3];
          if (a < 65) continue;

          const ox = px - W / 2;
          const oy = py - H / 2;
          const lum = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
          const radial = Math.max(0, 1 - Math.hypot(ox / (W * 0.5), oy / (H * 0.5)));
          const oz = lum * 52 + radial * 48 - 34;

          // Deepened contrast so portrait pops crisply against Warm Ivory Cream (#FFF0DC)
          const cr = Math.max(18, Math.round(r * 0.78));
          const cg = Math.max(8, Math.round(g * 0.7));
          const cb = Math.max(10, Math.round(b * 0.7));

          particles.push({
            ox,
            oy,
            oz,
            x: ox + (Math.random() - 0.5) * 240,
            y: oy + (Math.random() - 0.5) * 240,
            z: oz + (Math.random() - 0.5) * 200,
            vx: 0,
            vy: 0,
            vz: 0,
            color: `rgb(${cr},${cg},${cb})`,
            size: lum < 0.35 ? 2.5 : 2.1,
          });
        }
      }

      stateRef.current.particles = particles;
      stateRef.current.loaded = true;
    };

    const fov = 370;
    const render = () => {
      ctx.clearRect(0, 0, W, H);
      const st = stateRef.current;

      if (st.loaded) {
        const t = Date.now() * 0.001;
        const targetRotY = st.mouse.inside ? st.mouse.nx * 0.48 : Math.sin(t * 0.85) * 0.16;
        const targetRotX = st.mouse.inside ? -st.mouse.ny * 0.3 : Math.cos(t * 0.65) * 0.07;
        st.rotY += (targetRotY - st.rotY) * 0.1;
        st.rotX += (targetRotX - st.rotX) * 0.1;

        const cosY = Math.cos(st.rotY);
        const sinY = Math.sin(st.rotY);
        const cosX = Math.cos(st.rotX);
        const sinX = Math.sin(st.rotX);

        for (let i = 0; i < st.particles.length; i++) {
          const p = st.particles[i];

          if (!st.exploded) {
            p.vx += (p.ox - p.x) * 0.11;
            p.vy += (p.oy - p.y) * 0.11;
            p.vz += (p.oz - p.z) * 0.11;
          }

          const rx1 = p.x * cosY - p.z * sinY;
          const rz1 = p.x * sinY + p.z * cosY;
          const ry2 = p.y * cosX - rz1 * sinX;
          const rz2 = p.y * sinX + rz1 * cosX;

          const scale = fov / (fov + rz2 + 70);
          const sx = W / 2 + rx1 * scale;
          const sy = H / 2 + ry2 * scale;

          if (st.mouse.inside && !st.exploded) {
            const dx = sx - st.mouse.x;
            const dy = sy - st.mouse.y;
            const dist = Math.hypot(dx, dy);
            if (dist < 62 && dist > 0.1) {
              const force = ((62 - dist) / 62) * 5.8;
              p.vx += (dx / dist) * force;
              p.vy += (dy / dist) * force;
              p.vz += (Math.random() - 0.3) * force * 2.8;
            }
          }

          p.vx *= 0.82;
          p.vy *= 0.82;
          p.vz *= 0.82;
          p.x += p.vx;
          p.y += p.vy;
          p.z += p.vz;

          if (scale > 0.1) {
            ctx.fillStyle = p.color;
            const sz = p.size * scale;
            ctx.fillRect(sx - sz / 2, sy - sz / 2, sz, sz);
          }
        }
      }

      rafId = requestAnimationFrame(render);
    };

    rafId = requestAnimationFrame(render);
    return () => cancelAnimationFrame(rafId);
  }, [src]);

  const updatePointer = (clientX, clientY, target) => {
    const rect = target.getBoundingClientRect();
    const x = ((clientX - rect.left) / rect.width) * 400;
    const y = ((clientY - rect.top) / rect.height) * 470;
    stateRef.current.mouse = {
      x,
      y,
      nx: ((clientX - rect.left) / rect.width - 0.5) * 2,
      ny: ((clientY - rect.top) / rect.height - 0.5) * 2,
      inside: true,
    };
  };

  const handlePointerMove = (e) => updatePointer(e.clientX, e.clientY, e.currentTarget);

  const handleTouchMove = (e) => {
    if (e.touches[0]) {
      updatePointer(e.touches[0].clientX, e.touches[0].clientY, e.currentTarget);
    }
  };

  const triggerExplosion = () => {
    const st = stateRef.current;
    if (!st.loaded || st.exploded) return;
    st.exploded = true;

    st.particles.forEach((p) => {
      const angle = Math.random() * Math.PI * 2;
      const power = 7 + Math.random() * 20;
      p.vx = Math.cos(angle) * power;
      p.vy = Math.sin(angle) * power;
      p.vz = (Math.random() - 0.5) * 28;
    });

    setTimeout(() => {
      st.exploded = false;
    }, 650);
  };

  return (
    <div className="hero__portrait-stage">
      <div
        className="hero__particle-frame hero__particle-frame--nobox"
        onMouseMove={handlePointerMove}
        onMouseLeave={() => {
          stateRef.current.mouse.inside = false;
        }}
        onTouchStart={handleTouchMove}
        onTouchMove={handleTouchMove}
        onTouchEnd={() => {
          stateRef.current.mouse.inside = false;
        }}
        onClick={triggerExplosion}
      >
        <canvas ref={canvasRef} className="hero__particle-canvas" />
      </div>
    </div>
  );
}
