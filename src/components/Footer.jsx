export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer__container footer__container--balanced container">
        <h2 className="footer__brand">
          Pranvi <span className="editorial-italic">Srivastava</span>
        </h2>

        <ul className="footer__list">
          <li className="footer__item"><a href="#home" className="footer__link">Home</a></li>
          <li className="footer__item"><a href="#about" className="footer__link">About</a></li>
          <li className="footer__item"><a href="#skills" className="footer__link">Stack</a></li>
          <li className="footer__item"><a href="#resume" className="footer__link">Resume</a></li>
          <li className="footer__item"><a href="#work" className="footer__link">Builds</a></li>
          <li className="footer__item"><a href="#contact" className="footer__link">Contact</a></li>
        </ul>

        <ul className="footer__social">
          <li className="footer__social-item">
            <a href="https://linkedin.com/in/pranvisrivastava" target="_blank" rel="noopener noreferrer" className="footer__social-link">
              <i className="bx bxl-linkedin footer__social-icon" />
            </a>
          </li>
          <li className="footer__social-item">
            <a href="https://github.com/pranvi-200218" target="_blank" rel="noopener noreferrer" className="footer__social-link">
              <i className="bx bxl-github footer__social-icon" />
            </a>
          </li>
          <li className="footer__social-item">
            <a href="mailto:pranvi651work@gmail.com" className="footer__social-link">
              <i className="bx bx-envelope footer__social-icon" />
            </a>
          </li>
          <li className="footer__social-item">
            <a href="https://api.whatsapp.com/send?phone=+917510085481" target="_blank" rel="noopener noreferrer" className="footer__social-link">
              <i className="bx bxl-whatsapp footer__social-icon" />
            </a>
          </li>
        </ul>

        <span className="footer__copy">
          &#169; 2026 Pranvi Srivastava · MERN Stack · Engineered with React &amp; Vite
        </span>
      </div>
    </footer>
  );
}
