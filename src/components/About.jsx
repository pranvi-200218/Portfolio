import PortalText from "./PortalText";
import { triggerDisintegration } from "./DisintegrationCanvas";

export default function About() {
  return (
    <section className="about section" id="about">
      <span className="section__subtitle">Origin Story</span>
      <PortalText as="h2" className="section__title" prefix="Code, Craft & " italic="Curiosity" />

      <div className="about__container container grid">
        <div className="about__img-wrap">
          <img src="/assets/img/about.jpeg" alt="Pranvi Srivastava" className="about__img" />
        </div>

        <div className="about__data">
          <div className="about__info">
            <div className="about__box">
              <i className="bx bx-layer about__icon" />
              <h3 className="about__title">End-to-End</h3>
              <span className="about__subtitle">MERN Stack Builder</span>
            </div>
            <div className="about__box">
              <i className="bx bx-rocket about__icon" />
              <h3 className="about__title">Shipped</h3>
              <span className="about__subtitle">Live Web Products</span>
            </div>
            <div className="about__box">
              <i className="bx bx-shield-quarter about__icon" />
              <h3 className="about__title">Experience</h3>
              <span className="about__subtitle">Neary &amp; IBM Intern</span>
            </div>
          </div>

          <p className="about__description">
            I&apos;m a Computer Science student at ABES Engineering College who builds digital products from the ground up. Whether it&apos;s a real-time team workspace, a smarter way to learn, or a tool that tames browser chaos, I care about software that feels simple, looks sharp, and stays dependable.
          </p>

          <a
            href="#contact"
            className="button about__button-contact"
            onClick={(e) => triggerDisintegration(e.currentTarget.getBoundingClientRect(), 26)}
          >
            Start a Conversation
          </a>
        </div>
      </div>
    </section>
  );
}
