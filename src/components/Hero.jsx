import { useEffect, useRef } from "react";
import ParticlePortrait3D from "./ParticlePortrait3D";
import { triggerDisintegration } from "./DisintegrationCanvas";

const FIRST_NAME = Array.from("Pranvi");
const LAST_NAME = Array.from("Srivastava");

export default function Hero() {
  const sectionRef = useRef(null);
  const dataTiltRef = useRef(null);
  const letterRefs = useRef([]);

  useEffect(() => {
    const sec = sectionRef.current;
    if (!sec) return;
    let tx = 0;
    let ty = 0;
    let cx = 0;
    let cy = 0;
    let rafId = 0;

    const onMove = (e) => {
      const r = sec.getBoundingClientRect();
      tx = ((e.clientX - r.left) / r.width - 0.5) * 2;
      ty = ((e.clientY - r.top) / r.height - 0.5) * 2;
    };

    const onTouchMove = (e) => {
      if (!e.touches[0]) return;
      const r = sec.getBoundingClientRect();
      tx = ((e.touches[0].clientX - r.left) / r.width - 0.5) * 2;
      ty = ((e.touches[0].clientY - r.top) / r.height - 0.5) * 2;
    };

    const onLeave = () => {
      tx = 0;
      ty = 0;
    };

    const tick = () => {
      cx += (tx - cx) * 0.14;
      cy += (ty - cy) * 0.14;

      // Tilt the entire Hero text block toward the cursor (up when cursor is up, side when cursor is side)
      if (dataTiltRef.current) {
        const rx = -cy * 15; // positive when cursor is up -> tilts upward
        const ry = cx * 18;  // turns toward left/right side with cursor
        dataTiltRef.current.style.transform = `perspective(950px) rotateX(${rx}deg) rotateY(${ry}deg) translate3d(${cx * 14}px, ${cy * 10}px, 0)`;
      }

      // Dynamic 3D block extrusion shadow opposite to cursor angle
      const sx = (-cx * 1.4 - 1.1).toFixed(2);
      const sy = (-cy * 1.2 + 1.1).toFixed(2);
      const depthShadow = [
        `${sx * 1}px ${sy * 1}px 0 #790B13`,
        `${sx * 2}px ${sy * 2}px 0 #700911`,
        `${sx * 3}px ${sy * 3}px 0 #66080F`,
        `${sx * 4}px ${sy * 4}px 0 #5D070D`,
        `${sx * 5}px ${sy * 5}px 0 #53060B`,
        `${sx * 6}px ${sy * 6}px 0 #4A050A`,
        `${sx * 7}px ${sy * 7}px 0 #410408`,
        `${sx * 8}px ${sy * 8}px 0 #380307`,
        `${sx * 9}px ${sy * 9}px 0 #2F0205`,
        `${sx * 11}px ${sy * 12}px 22px rgba(42, 2, 5, 0.35)`,
      ].join(", ");

      letterRefs.current.forEach((el) => {
        if (!el) return;
        el.style.textShadow = depthShadow;
      });

      rafId = requestAnimationFrame(tick);
    };

    sec.addEventListener("mousemove", onMove);
    sec.addEventListener("mouseleave", onLeave);
    sec.addEventListener("touchstart", onTouchMove, { passive: true });
    sec.addEventListener("touchmove", onTouchMove, { passive: true });
    sec.addEventListener("touchend", onLeave, { passive: true });
    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      sec.removeEventListener("mousemove", onMove);
      sec.removeEventListener("mouseleave", onLeave);
      sec.removeEventListener("touchstart", onTouchMove);
      sec.removeEventListener("touchmove", onTouchMove);
      sec.removeEventListener("touchend", onLeave);
    };
  }, []);

  let letterCursor = 0;

  return (
    <section className="home section" id="home" ref={sectionRef}>
      <div className="home__container container">
        <div className="home__split">
          <div className="home__data hero-tilt-stage" ref={dataTiltRef}>
            <span className="home__greeting">FULL-STACK BUILDER</span>

            <h1 className="home__name hero-block3d-title" aria-label="Pranvi Srivastava">
              <span className="hero-3d-word">
                {FIRST_NAME.map((ch, i) => {
                  const idx = letterCursor++;
                  return (
                    <span
                      key={`f-${i}`}
                      ref={(el) => {
                        letterRefs.current[idx] = el;
                      }}
                      className="hero-block3d-letter"
                    >
                      {ch}
                    </span>
                  );
                })}
              </span>{" "}
              <span className="hero-3d-word editorial-italic">
                {LAST_NAME.map((ch, i) => {
                  const idx = letterCursor++;
                  return (
                    <span
                      key={`l-${i}`}
                      ref={(el) => {
                        letterRefs.current[idx] = el;
                      }}
                      className="hero-block3d-letter hero-block3d-letter--italic"
                    >
                      {ch}
                    </span>
                  );
                })}
              </span>
            </h1>

            <h3 className="home__education">
              I turn bold ideas into fast, memorable web products.
            </h3>
            <p className="home__tagline">
              From the buttons people tap to the engines running behind them, I build complete web apps that feel effortless and work reliably.
            </p>

            <div className="home__button">
              <a
                href="#work"
                className="button"
                onClick={(e) => triggerDisintegration(e.currentTarget.getBoundingClientRect(), 26)}
              >
                See My Work <i className="bx bx-right-arrow-alt" />
              </a>
              <a href="#contact" className="button button--ghost">
                Say Hello
              </a>
            </div>

            <div className="home__social-row">
              <a
                href="https://linkedin.com/in/pranvisrivastava"
                target="_blank"
                rel="noopener noreferrer"
                className="home__social-link"
                title="LinkedIn"
              >
                <i className="bx bxl-linkedin" />
              </a>
              <a
                href="https://github.com/pranvi-200218"
                target="_blank"
                rel="noopener noreferrer"
                className="home__social-link"
                title="GitHub"
              >
                <i className="bx bxl-github" />
              </a>
              <a href="mailto:pranvi651work@gmail.com" className="home__social-link" title="Email">
                <i className="bx bx-envelope" />
              </a>
              <a href="#about" className="home__scroll-inline">
                <i className="bx bx-mouse" /> Scroll Down
              </a>
            </div>
          </div>

          {/* Subtle Center Divider Line + Floating Stack Icons (Desktop) */}
          <div className="hero__divider" aria-hidden="true">
            <span className="hero__divider-line" />
            <div className="hero__divider-icons">
              <span className="hero__divider-icon"><i className="bx bxl-react" /></span>
              <span className="hero__divider-icon"><i className="bx bx-code-curly" /></span>
              <span className="hero__divider-icon"><i className="bx bx-server" /></span>
              <span className="hero__divider-icon"><i className="bx bx-data" /></span>
            </div>
          </div>

          <div className="home__visual">
            <ParticlePortrait3D src="/assets/img/profile1.png" />
          </div>
        </div>
      </div>
    </section>
  );
}
