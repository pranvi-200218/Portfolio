import { useState } from "react";
import PortalText from "./PortalText";
import { triggerDisintegration } from "./DisintegrationCanvas";

const TOPICS = ["Full-Time Role", "Project Build", "Collaboration", "Just Saying Hi"];

export default function Contact() {
  const [topic, setTopic] = useState(TOPICS[0]);
  const [copied, setCopied] = useState(false);
  const [sent, setSent] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText("pranvi651work@gmail.com");
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard fallback
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    const btn = form.querySelector('button[type="submit"]');
    if (btn) triggerDisintegration(btn.getBoundingClientRect(), 48);
    setSent(true);
    setTimeout(() => {
      setSent(false);
      form.reset();
    }, 2800);
  };

  return (
    <section className="contact section" id="contact">
      <span className="section__subtitle">Get In Touch</span>
      <PortalText as="h2" className="section__title" prefix="Let's Build " italic="Together" />

      <div className="contact__studio container">
        <div className="contact__pitch">
          <h3 className="contact__headline">
            Have an <span className="editorial-italic">idea</span> worth building, or a team that needs a builder?
          </h3>
          <p className="contact__subcopy">
            Whether you&apos;re hiring, launching something new, or just want to connect, send a quick note or reach me directly below.
          </p>

          <button type="button" className="contact__copy-box" onClick={handleCopyEmail}>
            <span className="contact__copy-addr">pranvi651work@gmail.com</span>
            <span className="contact__copy-action">
              <i className={`bx ${copied ? "bx-check" : "bx-copy"}`} />
              {copied ? "Copied" : "Copy Email"}
            </span>
          </button>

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
                <span>Direct Inbox</span>
              </div>
              <i className="bx bx-up-arrow-alt contact__tile-arrow" />
            </a>

            <a
              href="https://api.whatsapp.com/send?phone=+917510085481&text=Hey Pranvi!"
              target="_blank"
              rel="noopener noreferrer"
              className="contact__channel-tile"
            >
              <i className="bx bxl-whatsapp" />
              <div>
                <strong>WhatsApp</strong>
                <span>+91 7510085481</span>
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
                <span>pranvisrivastava</span>
              </div>
              <i className="bx bx-up-arrow-alt contact__tile-arrow" />
            </a>
          </div>
        </div>

        <form className="contact__composer" id="contact-form" onSubmit={handleSubmit}>
          <div className="contact__topics">
            <span className="contact__field-label">Topic</span>
            <div className="contact__topic-row">
              {TOPICS.map((t) => (
                <button
                  type="button"
                  key={t}
                  className={`contact__topic-tab ${topic === t ? "is-selected" : ""}`}
                  onClick={() => setTopic(t)}
                >
                  {t}
                </button>
              ))}
            </div>
          </div>

          <div className="contact__field">
            <label htmlFor="contact-name" className="contact__field-label">Your Name</label>
            <input
              id="contact-name"
              type="text"
              placeholder="e.g. Aarav Mehta"
              className="contact__input"
              required
            />
          </div>

          <div className="contact__field">
            <label htmlFor="contact-mail" className="contact__field-label">Email Address</label>
            <input
              id="contact-mail"
              type="email"
              placeholder="you@example.com"
              className="contact__input"
              required
            />
          </div>

          <div className="contact__field">
            <label htmlFor="contact-msg" className="contact__field-label">Message</label>
            <textarea
              id="contact-msg"
              rows="4"
              placeholder={`About ${topic}: tell me what you have in mind...`}
              className="contact__input contact__textarea"
              required
            />
          </div>

          <button type="submit" className="button contact__submit">
            {sent ? (
              <>
                <i className="bx bx-check-double" /> Message Sent
              </>
            ) : (
              <>
                Send Message <i className="bx bx-send" />
              </>
            )}
          </button>
        </form>
      </div>
    </section>
  );
}
