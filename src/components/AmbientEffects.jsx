import { useEffect, useRef } from "react";

export default function AmbientEffects() {
  const progressRef = useRef(null);
  const canvasRef = useRef(null);
  const auraRef = useRef(null);
  const dotRef = useRef(null);
  const ringRef = useRef(null);

  // Scroll progress bar
  useEffect(() => {
    const onScroll = () => {
      if (!progressRef.current) return;
      const scrolled = window.scrollY;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      progressRef.current.style.width = max > 0 ? `${((scrolled / max) * 100).toFixed(2)}%` : "0%";
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Ambient particles + cursor ink trail
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    let W = 0;
    let H = 0;
    let rafId = 0;
    const COUNT = window.innerWidth < 768 ? 22 : 42;
    const rand = (min, max) => Math.random() * (max - min) + min;

    const resize = () => {
      W = canvas.width = window.innerWidth;
      H = canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    const particles = Array.from({ length: COUNT }, () => ({
      x: rand(0, W),
      y: rand(0, H),
      r: rand(0.9, 2.2),
      vx: rand(-0.16, 0.16),
      vy: rand(-0.32, -0.06),
      opacity: rand(0.1, 0.3),
      life: rand(0, 200),
      maxLife: rand(220, 520),
    }));

    const trail = [];
    let lastMouse = { x: -999, y: -999 };
    let cursorPos = { x: -999, y: -999 };
    const onMoveTrail = (e) => {
      cursorPos.x = e.clientX;
      cursorPos.y = e.clientY;
      const dist = Math.hypot(e.clientX - lastMouse.x, e.clientY - lastMouse.y);
      if (dist > 6) {
        trail.push({
          x: e.clientX,
          y: e.clientY,
          r: Math.min(5.5, 2 + dist * 0.08),
          alpha: 0.42,
        });
        if (trail.length > 26) trail.shift();
        lastMouse = { x: e.clientX, y: e.clientY };
      }
    };
    const onTouchTrail = (e) => {
      if (!e.touches[0]) return;
      cursorPos.x = e.touches[0].clientX;
      cursorPos.y = e.touches[0].clientY;
      const dist = Math.hypot(cursorPos.x - lastMouse.x, cursorPos.y - lastMouse.y);
      if (dist > 6) {
        trail.push({
          x: cursorPos.x,
          y: cursorPos.y,
          r: Math.min(5.5, 2 + dist * 0.08),
          alpha: 0.42,
        });
        if (trail.length > 26) trail.shift();
        lastMouse = { x: cursorPos.x, y: cursorPos.y };
      }
    };
    window.addEventListener("mousemove", onMoveTrail, { passive: true });
    window.addEventListener("touchmove", onTouchTrail, { passive: true });

    const animate = () => {
      ctx.clearRect(0, 0, W, H);

      // Subtle architectural dot matrix that softly warps & glows near the cursor
      const gap = 46;
      for (let gx = gap / 2; gx < W; gx += gap) {
        for (let gy = gap / 2; gy < H; gy += gap) {
          const dx = gx - cursorPos.x;
          const dy = gy - cursorPos.y;
          const d = Math.hypot(dx, dy);
          let px = gx;
          let py = gy;
          let dotR = 1.1;
          let dotA = 0.09;

          if (d < 150 && d > 0.1) {
            const pull = (1 - d / 150);
            px += (dx / d) * pull * 10;
            py += (dy / d) * pull * 10;
            dotR += pull * 1.4;
            dotA += pull * 0.28;
          }

          ctx.beginPath();
          ctx.arc(px, py, dotR, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(121, 11, 19, ${dotA.toFixed(2)})`;
          ctx.fill();
        }
      }

      particles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        p.life++;
        if (p.life > p.maxLife || p.y < -10) {
          p.x = rand(0, W);
          p.y = H + 10;
          p.life = 0;
        }
        const alpha = p.opacity * (1 - p.life / p.maxLife);
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(121, 11, 19, ${alpha})`;
        ctx.fill();
      });

      for (let i = trail.length - 1; i >= 0; i--) {
        const t = trail[i];
        t.alpha -= 0.02;
        t.r *= 0.96;
        if (t.alpha <= 0) {
          trail.splice(i, 1);
          continue;
        }
        ctx.beginPath();
        ctx.arc(t.x, t.y, t.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(121, 11, 19, ${t.alpha})`;
        ctx.fill();
      }

      rafId = requestAnimationFrame(animate);
    };
    rafId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", onMoveTrail);
      window.removeEventListener("touchmove", onTouchTrail);
    };
  }, []);

  // Velocity-aware liquid cursor + spotlight aura
  useEffect(() => {
    if (window.innerWidth < 992) return;
    const aura = auraRef.current;
    const dot = dotRef.current;
    const ring = ringRef.current;
    if (!dot || !ring || !aura) return;

    let mx = window.innerWidth / 2;
    let my = window.innerHeight / 2;
    let rx = mx;
    let ry = my;
    let ax = mx;
    let ay = my;
    let rafId = 0;

    const onMove = (e) => {
      mx = e.clientX;
      my = e.clientY;
    };

    const onOver = (e) => {
      if (
        e.target.closest(
          "a, button, .work__item, .flip-card, .work__card, .skill-cuboid, .contact__channel-tile"
        )
      ) {
        ring.classList.add("hovered");
        dot.classList.add("hovered");
      } else {
        ring.classList.remove("hovered");
        dot.classList.remove("hovered");
      }
    };

    const onDown = () => ring.classList.add("clicking");
    const onUp = () => ring.classList.remove("clicking");

    document.addEventListener("mousemove", onMove, { passive: true });
    document.addEventListener("mouseover", onOver);
    document.addEventListener("mousedown", onDown);
    document.addEventListener("mouseup", onUp);

    const tick = () => {
      const dx = mx - rx;
      const dy = my - ry;
      rx += dx * 0.18;
      ry += dy * 0.18;
      ax += (mx - ax) * 0.08;
      ay += (my - ay) * 0.08;

      const speed = Math.min(28, Math.hypot(dx, dy));
      const angle = Math.atan2(dy, dx);
      const stretch = 1 + speed * 0.014;
      const squeeze = 1 / Math.sqrt(stretch);

      dot.style.transform = `translate3d(${mx}px, ${my}px, 0) translate(-50%, -50%)`;
      ring.style.transform = `translate3d(${rx}px, ${ry}px, 0) translate(-50%, -50%) rotate(${angle}rad) scale(${stretch}, ${squeeze})`;
      aura.style.transform = `translate3d(${ax}px, ${ay}px, 0) translate(-50%, -50%)`;

      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      document.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseover", onOver);
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("mouseup", onUp);
    };
  }, []);

  return (
    <>
      <div id="scroll-progress" ref={progressRef} />
      <canvas id="particle-canvas" ref={canvasRef} />
      <div className="cursor-aura" ref={auraRef} />
      <div className="cursor-dot" ref={dotRef} />
      <div className="cursor-ring" ref={ringRef} />
    </>
  );
}
