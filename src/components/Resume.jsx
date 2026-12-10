import { useEffect, useRef, useState } from "react";
import PortalText from "./PortalText";
import { CERTIFICATES, EDUCATION, EXPERIENCE } from "../data/portfolioData";

export default function Resume() {
  const trackRef = useRef(null);
  const canvasRef = useRef(null);
  const botRef = useRef(null);
  const targetProgressRef = useRef(0);
  const smoothProgressRef = useRef(0);
  const [activeIdx, setActiveIdx] = useState(0);

  // 5 chronological stops + 6th horizon goal after Neary
  const milestones = [
    {
      num: "01",
      tag: `COLLEGE · ${EDUCATION.period}`,
      title: EDUCATION.degree,
      meta: `${EDUCATION.institution} · ${EDUCATION.status}`,
      bullets: [
        `${EDUCATION.location}: Building strong foundations in Computer Science, Java, DSA, and full-stack web engineering.`,
      ],
    },
    {
      num: "02",
      tag: `CERTIFICATION · ${CERTIFICATES[1].date}`,
      title: CERTIFICATES[1].title,
      meta: "Verified Credential · IBM",
      bullets: [
        "Verified completion covering cyber hygiene, threat analysis, security principles, and incident awareness.",
      ],
    },
    {
      num: "03",
      tag: `INTERNSHIP · ${EXPERIENCE[1].period}`,
      title: `${EXPERIENCE[1].role} · ${EXPERIENCE[1].company}`,
      meta: EXPERIENCE[1].mode,
      bullets: EXPERIENCE[1].highlights,
    },
    {
      num: "04",
      tag: `CERTIFICATION · ${CERTIFICATES[0].date}`,
      title: CERTIFICATES[0].title,
      meta: "freeCodeCamp · 300+ Hours",
      bullets: [
        "Completed 300+ hours of JavaScript algorithms, data structures, and modern functional programming coursework.",
      ],
    },
    {
      num: "05",
      tag: `LATEST EXPERIENCE · ${EXPERIENCE[0].period}`,
      title: `${EXPERIENCE[0].role} · ${EXPERIENCE[0].company}`,
      meta: `${EXPERIENCE[0].mode} · Current Stop`,
      bullets: EXPERIENCE[0].highlights,
    },
    {
      num: "06",
      tag: "BEYOND 2026 · THE ROAD AHEAD",
      title: "Still Building. Much More to Achieve.",
      meta: "Next Chapter · Full-Stack Systems & Impactful Products",
      bullets: [
        "Scaling real-world MERN products, mastering distributed systems, and shipping software that makes an unforgettable mark.",
      ],
    },
  ];

  // Update target scroll progress without triggering heavy React re-renders every frame
  useEffect(() => {
    const onScroll = () => {
      const track = trackRef.current;
      if (!track) return;
      const rect = track.getBoundingClientRect();
      const scrollable = Math.max(track.offsetHeight - window.innerHeight, 1);
      const scrolled = Math.max(0, Math.min(scrollable, -rect.top + 72));
      const p = scrolled / scrollable;
      targetProgressRef.current = p;
      const idx = Math.min(5, Math.floor(p * 5.99));
      setActiveIdx((prev) => (prev !== idx ? idx : prev));
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // 60fps silky-smooth 3D Highway + Street Lights + Bot Guide animation loop
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    let rafId = 0;

    const loop = () => {
      smoothProgressRef.current += (targetProgressRef.current - smoothProgressRef.current) * 0.12;
      const prog = smoothProgressRef.current;
      const velocity = Math.abs(targetProgressRef.current - prog);
      const isSprinting = velocity > 0.012;

      const W = canvas.clientWidth || 960;
      const H = canvas.clientHeight || 560;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      if (canvas.width !== W * dpr || canvas.height !== H * dpr) {
        canvas.width = W * dpr;
        canvas.height = H * dpr;
      }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, W, H);

      const horizonY = H * 0.22;
      const centerX = W / 2;
      const roadTopW = Math.min(W * 0.08, 72);
      const roadBotW = Math.min(W * 0.74, 650);

      // Warm horizon sky glow
      const skyGlow = ctx.createRadialGradient(centerX, horizonY, 6, centerX, horizonY, W * 0.5);
      skyGlow.addColorStop(0, "rgba(121, 11, 19, 0.28)");
      skyGlow.addColorStop(1, "rgba(121, 11, 19, 0)");
      ctx.fillStyle = skyGlow;
      ctx.fillRect(0, 0, W, H);

      // Highway asphalt trapezoid
      const roadGrad = ctx.createLinearGradient(0, horizonY, 0, H);
      roadGrad.addColorStop(0, "#6E0A12");
      roadGrad.addColorStop(0.45, "#54070D");
      roadGrad.addColorStop(1, "#3A0408");

      ctx.beginPath();
      ctx.moveTo(centerX - roadTopW / 2, horizonY);
      ctx.lineTo(centerX + roadTopW / 2, horizonY);
      ctx.lineTo(centerX + roadBotW / 2, H);
      ctx.lineTo(centerX - roadBotW / 2, H);
      ctx.closePath();
      ctx.fillStyle = roadGrad;
      ctx.fill();

      // Side curbs
      ctx.strokeStyle = "#9E1620";
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(centerX - roadTopW / 2, horizonY);
      ctx.lineTo(centerX - roadBotW / 2, H);
      ctx.moveTo(centerX + roadTopW / 2, horizonY);
      ctx.lineTo(centerX + roadBotW / 2, H);
      ctx.stroke();

      // Rushing 3D lane dashes & 3D Street Lights (faster when bot sprints between stops)
      const speedPhase = (prog * 24) % 1;
      const segments = 12;

      for (let i = 0; i < segments; i++) {
        const z1 = (i + speedPhase) / segments;
        const z2 = (i + 0.45 + speedPhase) / segments;
        if (z1 > 1) continue;

        const p1 = Math.pow(z1, 2.3);
        const p2 = Math.pow(Math.min(1, z2), 2.3);

        const y1 = horizonY + p1 * (H - horizonY);
        const y2 = horizonY + p2 * (H - horizonY);

        // Center dashed line
        ctx.strokeStyle = `rgba(255, 240, 220, ${0.24 + p1 * 0.76})`;
        ctx.lineWidth = 1.5 + p1 * 5.5;
        ctx.beginPath();
        ctx.moveTo(centerX, y1);
        ctx.lineTo(centerX, y2);
        ctx.stroke();

        // 3D Street Lights on every second segment
        if (i % 2 === 0 && p1 > 0.03) {
          const halfW = (roadTopW + p1 * (roadBotW - roadTopW)) / 2;
          const poleH = 18 + p1 * 115;
          const armW = 6 + p1 * 26;
          const alpha = Math.min(1, 0.25 + p1 * 0.85);

          [-1, 1].forEach((side) => {
            const baseX = centerX + side * (halfW + 8 + p1 * 18);
            const topY = y1 - poleH;
            const lampX = baseX - side * armW;

            // Pole + arm
            ctx.strokeStyle = `rgba(74, 5, 10, ${alpha})`;
            ctx.lineWidth = 1.5 + p1 * 3.5;
            ctx.beginPath();
            ctx.moveTo(baseX, y1);
            ctx.lineTo(baseX, topY);
            ctx.lineTo(lampX, topY + 2);
            ctx.stroke();

            // Glowing ivory street-light halo
            const haloR = 8 + p1 * 28;
            const halo = ctx.createRadialGradient(lampX, topY + 4, 1, lampX, topY + 4, haloR);
            halo.addColorStop(0, `rgba(255, 240, 220, ${alpha})`);
            halo.addColorStop(0.4, `rgba(255, 215, 165, ${alpha * 0.45})`);
            halo.addColorStop(1, "rgba(255, 240, 220, 0)");
            ctx.fillStyle = halo;
            ctx.beginPath();
            ctx.arc(lampX, topY + 4, haloR, 0, Math.PI * 2);
            ctx.fill();

            // Bulb core
            ctx.fillStyle = `rgba(255, 248, 232, ${alpha})`;
            ctx.beginPath();
            ctx.arc(lampX, topY + 4, 1.5 + p1 * 3.2, 0, Math.PI * 2);
            ctx.fill();
          });
        }
      }

      // Smooth Bot movement: sprints fast between stops, stands upright at milestone
      if (botRef.current) {
        const idx = Math.min(5, Math.floor(prog * 5.99));
        const isParked = prog >= 0.94;
        const isLeft = idx % 2 === 0;
        const steerX = isParked ? 0 : isLeft ? -48 : 48;
        const headTurnY = isParked ? 0 : isLeft ? -24 : 24;
        const sprintLeanX = isSprinting && !isParked ? 14 : 0;
        const sprintScale = isSprinting && !isParked ? 1.06 : 1;
        const strideBob = isParked ? 0 : Math.sin(prog * Math.PI * 34) * (isSprinting ? 12 : 7);
        const headTiltZ = isParked ? 0 : Math.cos(prog * Math.PI * 17) * (isSprinting ? 7 : 3);
        botRef.current.style.transform = `translate3d(calc(-50% + ${steerX}px), ${strideBob}px, 0) scale(${sprintScale}) perspective(600px) rotateX(${sprintLeanX}deg) rotateY(${headTurnY}deg) rotateZ(${headTiltZ}deg)`;
      }

      rafId = requestAnimationFrame(loop);
    };

    rafId = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(rafId);
  }, []);

  const activeStop = milestones[activeIdx];
  const isLeftSide = activeIdx % 2 === 0;

  return (
    <section className="resume section" id="resume">
      <span className="section__subtitle">Track Record</span>
      <PortalText as="h2" className="section__title" prefix="Resume & " italic="Experience" />

      <div className="highway-track container" ref={trackRef}>
        <div className="highway-sticky">
          <canvas ref={canvasRef} className="highway-canvas" />

          <div className={`highway-active-card ${isLeftSide ? "is-left" : "is-right"}`}>
            <article className="highway-stop__card" key={activeStop.num}>
              <div className="highway-stop__header">
                <span className="road-stop__tag">{activeStop.tag}</span>
                <span className="highway-stop__num">{activeStop.num} / 06</span>
              </div>
              <h3 className="road-stop__title">{activeStop.title}</h3>
              <span className="road-stop__meta">{activeStop.meta}</span>
              <ul className="resume__list">
                {activeStop.bullets.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
            </article>
          </div>

          <div className="highway-bot" ref={botRef}>
            <img src="/assets/img/road-bot.png" alt="Guide Bot" className="highway-bot__img" />
          </div>

          <div className="highway-stepper" aria-label="Journey progress">
            {milestones.map((m, i) => (
              <div
                key={m.num}
                className={`highway-step-dot ${i === activeIdx ? "is-current" : ""} ${
                  i < activeIdx ? "is-passed" : ""
                }`}
              >
                <span>{m.num}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
