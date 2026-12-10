import PortalText from "./PortalText";

const OPEN_TO = [
  { icon: "bx-code-alt", title: "Full-Stack MERN Roles", sub: "End-to-end web products" },
  { icon: "bx-layout", title: "Frontend Internships", sub: "React, UI & interactive motion" },
  { icon: "bx-group", title: "Product Collaborations", sub: "Hackathons & ambitious builds" },
];

export default function Contact() {
  return (
    <section className="contact section" id="contact">
      <span className="section__subtitle">Get In Touch</span>
      <PortalText as="h2" className="section__title" prefix="Let's Build " italic="Together" />

      <div className="contact__studio container">
        {/* Left: Editorial Pitch + Direct Channels */}
        <div className="contact__pitch">
          <h3 className="contact__headline">
            Have an <span className="editorial-italic">idea</span> worth building, or a team that needs a builder?
          </h3>
          <p className="contact__subcopy">
            Whether you&apos;re hiring, launching something new, or just want to connect, reach out directly through any channel below.
          </p>

          <div className="contact__channels">
            <a
              href="mailto:pranvi651work@gmail.com"
              target="_blank"
              rel="noopener noreferrer"
              className="contact__channel-tile"
            >
              <i className="bx bx-mail-send" />
              <div>
                <strong>Email</strong>
                <span>pranvi651work@gmail.com</span>
              </div>
              <i className="bx bx-up-arrow-alt contact__tile-arrow" />
            </a>

            <a
              href="https://linkedin.com/in/pranvisrivastava"
              target="_blank"
              rel="noopener noreferrer"
              className="contact__channel-tile"
            >
              <i className="bx bxl-linkedin" />
              <div>
                <strong>LinkedIn</strong>
                <span>linkedin.com/in/pranvisrivastava</span>
              </div>
              <i className="bx bx-up-arrow-alt contact__tile-arrow" />
            </a>

            <a
              href="https://github.com/pranvi-200218"
              target="_blank"
              rel="noopener noreferrer"
              className="contact__channel-tile"
            >
              <i className="bx bxl-github" />
              <div>
                <strong>GitHub</strong>
                <span>github.com/pranvi-200218</span>
              </div>
              <i className="bx bx-up-arrow-alt contact__tile-arrow" />
            </a>
          </div>
        </div>

        {/* Right: Matching Editorial Collaboration & Resume Card */}
        <div className="contact__collab-card">
          <span className="contact__collab-kicker">OPEN FOR OPPORTUNITIES</span>
          <h4 className="contact__collab-title">
            What we can <span className="editorial-italic">ship</span> together
          </h4>

          <div className="contact__collab-list">
            {OPEN_TO.map((item) => (
              <div className="contact__collab-item" key={item.title}>
                <div className="contact__collab-icon">
                  <i className={`bx ${item.icon}`} />
                </div>
                <div>
                  <strong>{item.title}</strong>
                  <span>{item.sub}</span>
                </div>
              </div>
            ))}
          </div>

          <div className="contact__collab-footer">
            <div className="contact__collab-meta">
              <i className="bx bx-map" />
              <span>Ghaziabad, India · Replies within 24h</span>
            </div>
            <a
              href="/assets/pdf/Pranvi-Srivastava-Resume.pdf"
              download="Pranvi-Srivastava-Resume.pdf"
              className="button contact__resume-cta"
            >
              <i className="bx bx-download" /> Download Resume
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
