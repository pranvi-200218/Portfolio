import { useEffect, useRef, useState } from "react";
import PortalText from "./PortalText";
import { BACKEND_SKILLS, FRONTEND_SKILLS } from "../data/portfolioData";

const CUBOID_PALETTE = [
  { front: "#790B13", right: "#56070D", top: "#9A1520", text: "#FFF0DC" },
  { front: "#A4242E", right: "#76151D", top: "#C23843", text: "#FFF0DC" },
  { front: "#C44536", right: "#912D21", top: "#DC5E4F", text: "#FFF0DC" },
  { front: "#5C162E", right: "#3C0C1C", top: "#7B2241", text: "#FFF0DC" },
  { front: "#B85D3B", right: "#873F24", top: "#D17653", text: "#FFF0DC" },
  { front: "#8E1D26", right: "#621117", top: "#AE2E38", text: "#FFF0DC" },
  { front: "#4E060C", right: "#310307", top: "#6D0D15", text: "#FFF0DC" },
  { front: "#9C3D28", right: "#6E2818", top: "#B8523B", text: "#FFF0DC" },
  { front: "#D46A4E", right: "#A34830", top: "#E4856B", text: "#FFF0DC" },
  { front: "#6F1D45", right: "#4A102C", top: "#8D2B5B", text: "#FFF0DC" },
  { front: "#852B2B", right: "#5A1A1A", top: "#A33D3D", text: "#FFF0DC" },
  { front: "#B03A2E", right: "#7E251C", top: "#CA5145", text: "#FFF0DC" },
  { front: "#681018", right: "#42080D", top: "#871B25", text: "#FFF0DC" },
  { front: "#942F3B", right: "#631B24", top: "#B44553", text: "#FFF0DC" },
  { front: "#7F3B26", right: "#522314", top: "#9E4F36", text: "#FFF0DC" },
];

// 15 3D cubes clustered organically on the left side
const CLUSTER_LAYOUT = [
  { left: "4%", top: "3%", rot: -6 },
  { left: "28%", top: "1%", rot: 5 },
  { left: "52%", top: "4%", rot: -4 },
  { left: "74%", top: "2%", rot: 7 },
  { left: "10%", top: "27%", rot: 6 },
  { left: "34%", top: "25%", rot: -7 },
  { left: "58%", top: "28%", rot: 4 },
  { left: "78%", top: "26%", rot: -5 },
  { left: "4%", top: "52%", rot: -5 },
  { left: "29%", top: "50%", rot: 7 },
  { left: "53%", top: "53%", rot: -6 },
  { left: "75%", top: "51%", rot: 5 },
  { left: "14%", top: "76%", rot: 4 },
  { left: "42%", top: "75%", rot: -5 },
  { left: "68%", top: "76%", rot: 6 },
];

const ALL_SKILLS = [...FRONTEND_SKILLS, ...BACKEND_SKILLS].map((s, idx) => ({
  ...s,
  palette: CUBOID_PALETTE[idx % CUBOID_PALETTE.length],
  layout: CLUSTER_LAYOUT[idx % CLUSTER_LAYOUT.length],
}));

export default function Skills() {
  const arenaRef = useRef(null);
  const itemRefs = useRef([]);
  const bodiesRef = useRef({});
  const draggedRef = useRef(null);
  const dragMetaRef = useRef({ ox: 0, oy: 0, lx: 0, ly: 0 });
  const [anyDropped, setAnyDropped] = useState(false);

  useEffect(() => {
    const arena = arenaRef.current;
    if (!arena) return;
    let rafId = 0;

    const step = () => {
      const W = arena.clientWidth;
      const H = arena.clientHeight;
      const list = Object.values(bodiesRef.current);

      list.forEach((b) => {
        if (draggedRef.current === b) return;
        b.vy += 0.56;
        b.vx *= 0.99;
        b.x += b.vx;
        b.y += b.vy;
        b.angle += b.va;
        b.va *= 0.985;

        if (b.y + b.h >= H - 6) {
          b.y = H - 6 - b.h;
          b.vy *= -0.6;
          b.vx *= 0.92;
          if (Math.abs(b.vy) < 0.7) b.vy = 0;
        } else if (b.y < 6) {
          b.y = 6;
          b.vy *= -0.6;
        }

        if (b.x + b.w >= W - 6) {
          b.x = W - 6 - b.w;
          b.vx *= -0.7;
        } else if (b.x < 6) {
          b.x = 6;
          b.vx *= -0.7;
        }

        b.el.style.transform = `translate3d(${b.x}px, ${b.y}px, 0) rotate(${b.angle}deg)`;
      });

      rafId = requestAnimationFrame(step);
    };
    rafId = requestAnimationFrame(step);

    const onDown = (e) => {
      const list = Object.values(bodiesRef.current);
      const body = list.find((b) => b.el.contains(e.target));
      if (!body) return;
      draggedRef.current = body;
      const rect = arena.getBoundingClientRect();
      dragMetaRef.current = {
        ox: e.clientX - rect.left - body.x,
        oy: e.clientY - rect.top - body.y,
        lx: e.clientX,
        ly: e.clientY,
      };
    };

    const onMove = (e) => {
      const d = draggedRef.current;
      if (!d) return;
      const rect = arena.getBoundingClientRect();
      d.vx = (e.clientX - dragMetaRef.current.lx) * 0.65;
      d.vy = (e.clientY - dragMetaRef.current.ly) * 0.65;
      d.x = e.clientX - rect.left - dragMetaRef.current.ox;
      d.y = e.clientY - rect.top - dragMetaRef.current.oy;
      d.el.style.transform = `translate3d(${d.x}px, ${d.y}px, 0) rotate(${d.angle}deg)`;
      dragMetaRef.current.lx = e.clientX;
      dragMetaRef.current.ly = e.clientY;
    };

    const onUp = () => {
      draggedRef.current = null;
    };

    arena.addEventListener("pointerdown", onDown);
    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);

    return () => {
      cancelAnimationFrame(rafId);
      arena.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
    };
  }, []);

  const dropAllCubes = () => {
    const arena = arenaRef.current;
    if (!arena) return;
    const arenaRect = arena.getBoundingClientRect();

    ALL_SKILLS.forEach((_, idx) => {
      if (bodiesRef.current[idx]) return;
      const el = itemRefs.current[idx];
      if (!el) return;

      const r = el.getBoundingClientRect();
      const x = r.left - arenaRect.left;
      const y = r.top - arenaRect.top;

      el.style.left = "0px";
      el.style.top = "0px";
      el.style.width = `${r.width}px`;
      el.style.animation = "none";
      el.style.zIndex = "30";

      bodiesRef.current[idx] = {
        el,
        x,
        y,
        w: r.width,
        h: r.height,
        vx: (Math.random() - 0.5) * 7,
        vy: -1 - Math.random() * 3,
        angle: ALL_SKILLS[idx].layout.rot,
        va: (Math.random() - 0.5) * 4.5,
      };
    });
    setAnyDropped(true);
  };

  const resetAll = () => {
    bodiesRef.current = {};
    draggedRef.current = null;
    setAnyDropped(false);
    itemRefs.current.forEach((el, idx) => {
      if (!el) return;
      const skill = ALL_SKILLS[idx];
      el.style.left = skill.layout.left;
      el.style.top = skill.layout.top;
      el.style.width = "";
      el.style.transform = "";
      el.style.animation = "";
      el.style.zIndex = "";
    });
  };

  return (
    <section className="skills section" id="skills">
      <span className="section__subtitle">The Arsenal</span>
      <PortalText as="h2" className="section__title" prefix="MERN & " italic="Beyond" />

      <div className="skills__split container">
        {/* Left: Boxless Clustered 3D Cubes (One side logo, other side name) */}
        <div ref={arenaRef} className="skills__cluster-stage">
          {ALL_SKILLS.map((skill, idx) => (
            <div
              key={skill.name}
              ref={(el) => {
                itemRefs.current[idx] = el;
              }}
              className="cube3d-wrap"
              style={{
                left: skill.layout.left,
                top: skill.layout.top,
                "--cuboid-rot": `${skill.layout.rot}deg`,
                "--c-front": skill.palette.front,
                "--c-right": skill.palette.right,
                "--c-top": skill.palette.top,
                "--c-text": skill.palette.text,
                animationDelay: `${(idx % 5) * 0.4}s`,
              }}
              onPointerEnter={dropAllCubes}
              onPointerDown={dropAllCubes}
            >
              <div className="cube3d">
                <div className="cube3d__face cube3d__face--top" />
                <div className="cube3d__face cube3d__face--front">
                  <i className={`bx ${skill.icon} cube3d__icon`} />
                </div>
                <div className="cube3d__face cube3d__face--right">
                  <span className="cube3d__name">{skill.name}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Right: Clean Editorial Content */}
        <div className="skills__editorial">
          <h3 className="skills__ed-heading">
            Tools that ship <span className="editorial-italic">real products</span>.
          </h3>
          <p className="skills__ed-lead">
            Great products need two things: a screen people love using, and a rock-solid engine behind it. Here is how my stack comes together:
          </p>

          <div className="skills__ed-points">
            <div className="skills__ed-point">
              <i className="bx bx-layout" />
              <div>
                <h4>What Users See &amp; Touch</h4>
                <p>Fast, responsive interfaces built with React, JavaScript, Tailwind, and smooth motion.</p>
              </div>
            </div>

            <div className="skills__ed-point">
              <i className="bx bx-server" />
              <div>
                <h4>What Runs Under the Hood</h4>
                <p>Node.js, Express, and MongoDB powering real-time data, user accounts, and clean APIs.</p>
              </div>
            </div>

            <div className="skills__ed-point">
              <i className="bx bx-shield-quarter" />
              <div>
                <h4>Built to Stay Safe &amp; Reliable</h4>
                <p>Core Java problem-solving, Git workflows, and IBM-trained security habits from day one.</p>
              </div>
            </div>
          </div>

          {anyDropped && (
            <button type="button" className="skills__reset-btn" onClick={resetAll}>
              <i className="bx bx-reset" /> Reset Stack
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
