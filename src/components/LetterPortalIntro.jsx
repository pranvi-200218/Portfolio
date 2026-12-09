import { useEffect, useState } from "react";

const LETTERS = ["P", "R", "A", "N", "V", "I"];
const PORTAL_INDEX = 2;

export default function LetterPortalIntro() {
  const [opening, setOpening] = useState(false);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const openTimer = setTimeout(() => setOpening(true), 700);
    const doneTimer = setTimeout(() => setDone(true), 1450);
    return () => {
      clearTimeout(openTimer);
      clearTimeout(doneTimer);
    };
  }, []);

  const handleSkip = () => {
    if (opening) return;
    setOpening(true);
    setTimeout(() => setDone(true), 680);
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
      <div className="letter-portal__stage">
        <div className="letter-portal__word" aria-label="PRANVI">
          {LETTERS.map((ch, idx) => (
            <span
              key={idx}
              className={
                idx === PORTAL_INDEX
                  ? "letter-portal__char letter-portal__char--portal"
                  : `letter-portal__char ${idx < PORTAL_INDEX ? "is-left" : "is-right"}`
              }
            >
              {ch}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
