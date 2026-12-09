import { useState } from "react";
import PortalText from "./PortalText";
import { SERVICES } from "../data/portfolioData";

export default function Services() {
  const [flippedMap, setFlippedMap] = useState({});

  const toggleFlip = (num) => {
    setFlippedMap((prev) => ({ ...prev, [num]: !prev[num] }));
  };

  return (
    <section className="services section">
      <span className="section__subtitle">Capabilities</span>
      <PortalText as="h2" className="section__title" prefix="What I " italic="Build" />

      <div className="services__container container grid">
        {SERVICES.map((svc) => {
          const isFlipped = !!flippedMap[svc.num];
          return (
            <div
              key={svc.num}
              className={`services__card flip-card ${isFlipped ? "is-flipped" : ""}`}
              tabIndex={0}
              onClick={() => toggleFlip(svc.num)}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  toggleFlip(svc.num);
                }
              }}
            >
              <div className="flip-card__inner">
                <div className="flip-card__front">
                  <span className="flip-card__num">{svc.num}</span>
                  <i className={`bx ${svc.icon} flip-card__icon`} />
                  <h3 className="services__title">
                    {svc.titleTop} <br />
                    <span className="editorial-italic">{svc.titleItalic}</span>
                  </h3>
                  <p className="services__desc">{svc.desc}</p>
                </div>

                <div className="flip-card__back">
                  <h4 className="flip-card__back-title">{svc.backTitle}</h4>
                  <ul className="services__modal-list">
                    {svc.items.map((item) => (
                      <li className="services__modal-item" key={item}>
                        <i className="bx bx-check-circle" />
                        <p className="services__modal-info">{item}</p>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
