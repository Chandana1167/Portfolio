import "./Hero.css";
import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";

function Hero() {
  return (
    <section className="hero">

      <div className="hero-left">

        <p className="greeting">Hello, I'm</p>

        <h2>Chandana Koparde</h2>

        <h2>AI & Machine Learning Student</h2>

        <p className="description">
          Passionate about Artificial Intelligence, Machine Learning,
          and Web Development. I enjoy creating beautiful websites
          using React while continuously exploring AI technologies.
        </p>

        <div className="hero-buttons">
          <a href="#projects" className="btn">
            View Projects
          </a>

          <a href="#contact" className="btn-outline">
            Contact Me
          </a>
        </div>

        <div className="social-icons">

          <a href="#">
            <FaGithub />
          </a>

          <a href="#">
            <FaLinkedin />
          </a>

          <a href="#">
            <FaEnvelope />
          </a>

        </div>

      </div>

      <div className="hero-right">
  <div className="profile-placeholder">
    CK
  </div>
</div>
    </section>
  );
}

export default Hero;