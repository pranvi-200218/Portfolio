import { useEffect, useRef, useState } from "react";

function renderChars(text, startIndex) {
  let idx = startIndex;
  return Array.from(text).map((ch, i) => {
    if (ch === " ") return " ";
    const delay = `${Math.min(idx * 24, 480)}ms`;
    idx++;
    return (
      <span className="portal-char-wrap" key={`${i}-${ch}`}>
        <span className="portal-char" style={{ transitionDelay: delay }}>
          {ch}
        </span>
      </span>
    );
  });
}

export default function PortalText({ as: Tag = "h2", className = "", prefix = "", italic = "" }) {
  const ref = useRef(null);
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setRevealed(true);
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.2 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  const prefixCount = prefix.replace(/\s+/g, "").length;

  return (
    <Tag
      ref={ref}
      className={`${className} portal-text ${revealed ? "is-revealed" : ""}`.trim()}
    >
      {renderChars(prefix, 0)}
      {italic && (
        <span className="editorial-italic">
          {renderChars(italic, prefixCount)}
        </span>
      )}
    </Tag>
  );
}
