import "./Footer.css";
import { FaGithub, FaLinkedin, FaHeart } from "react-icons/fa";

function Footer() {
  return (
    <footer className="footer">

      <h2 className="footer-logo">Chandana Koparde</h2>

      <p className="footer-text">
        AI & Machine Learning Student | React Learner
      </p>

      <div className="footer-icons">

        <a
          href="https://github.com/Chandana1167"
          target="_blank"
          rel="noreferrer"
        >
          <FaGithub />
        </a>

        <a
          href="https://www.linkedin.com/in/chandana-koparde-2a69733b6/"
          target="_blank"
          rel="noreferrer"
        >
          <FaLinkedin />
        </a>

      </div>

      <p className="copyright">
        Made with <FaHeart className="heart" /> using React
      </p>

      <p className="copyright">
        © 2026 Chandana Koparde. All Rights Reserved.
      </p>

    </footer>
  );
}

export default Footer;