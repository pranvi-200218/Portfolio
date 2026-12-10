import { useEffect, useState } from "react";

export default function LetterPortalIntro() {
  const [opening, setOpening] = useState(false);
  const [done, setDone] = useState(false);

  useEffect(() => {
    let openTimer;
    let doneTimer;

    const startSequence = () => {
      openTimer = setTimeout(() => setOpening(true), 800);
      doneTimer = setTimeout(() => setDone(true), 1700);
    };

    if (document.readyState === "complete") {
      startSequence();
    } else {
      window.addEventListener("load", startSequence, { once: true });
    }

    return () => {
      window.removeEventListener("load", startSequence);
      clearTimeout(openTimer);
      clearTimeout(doneTimer);
    };
  }, []);

  const handleSkip = () => {
    if (opening) return;
    setOpening(true);
    setTimeout(() => setDone(true), 850);
  };

  if (done) return null;

  return (
    <div
      className={`letter-portal ${opening ? "is-opening" : ""}`}
      id="letter-portal"
      aria-hidden="true"
      onPointerDown={handleSkip}
      onClick={handleSkip}
    >
      <svg className="letter-portal__svg" viewBox="0 0 1200 600" preserveAspectRatio="xMidYMid meet">
        <defs>
          <mask id="a-portal-mask">
            <rect x="-2000" y="-2000" width="6000" height="5000" fill="white" />
            <g className="letter-portal__cutout-group">
              <text
                x="495"
                y="340"
                textAnchor="middle"
                fontFamily="Syne, sans-serif"
                fontWeight="800"
                fontSize="132"
                fill="black"
              >
                A
              </text>
            </g>
          </mask>
        </defs>

        <rect x="-2000" y="-2000" width="6000" height="5000" fill="#2B0205" mask="url(#a-portal-mask)" />

        <g className="letter-portal__svg-left" fontFamily="Syne, sans-serif" fontWeight="800" fontSize="132" fill="#FFF0DC" textAnchor="middle">
          <text x="150" y="340">P</text>
          <text x="320" y="340">R</text>
        </g>

        <text
          className="letter-portal__svg-a-outline"
          x="495"
          y="340"
          textAnchor="middle"
          fontFamily="Syne, sans-serif"
          fontWeight="800"
          fontSize="132"
          fill="#FFF0DC"
        >
          A
        </text>

        <g className="letter-portal__svg-right" fontFamily="Syne, sans-serif" fontWeight="800" fontSize="132" fill="#FFF0DC" textAnchor="middle">
          <text x="675" y="340">N</text>
          <text x="850" y="340">V</text>
          <text x="990" y="340">I</text>
          {/* Animated Blinking / Winking Icon beside PRANVI */}
          <g transform="translate(1075, 294)">
            <circle cx="0" cy="0" r="34" fill="none" stroke="#FFF0DC" strokeWidth="4.5" />
            <circle cx="-11" cy="-6" r="4.5" fill="#FFF0DC" />
            <ellipse className="letter-portal__wink-eye" cx="11" cy="-6" rx="4.5" ry="4.5" fill="#FFF0DC" />
            <path d="M -13 9 Q 0 21 13 9" fill="none" stroke="#FFF0DC" strokeWidth="4.2" strokeLinecap="round" />
          </g>
        </g>
      </svg>
    </div>
  );
}
