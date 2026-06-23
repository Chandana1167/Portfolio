import "./Contact.css";
import {
  FaEnvelope,
  FaPhoneAlt,
  FaMapMarkerAlt,
  FaGithub,
  FaLinkedin,
} from "react-icons/fa";

function Contact() {
  return (
    <section className="contact" id="contact">
      <h2 className="contact-title">Contact Me</h2>

      <p className="contact-subtitle">
        I'm always open to learning opportunities, internships, and connecting
        with people who share an interest in AI, Machine Learning, and Web
        Development.
      </p>

      <div className="contact-container">
        {/* Left Side */}
        <div className="contact-info">
          <div className="info-box">
            <FaEnvelope className="info-icon" />
            <div>
              <h4>Email</h4>
              <p>chandanakoparde752@gmail.com</p>
            </div>
          </div>

          <div className="info-box">
            <FaPhoneAlt className="info-icon" />
            <div>
              <h4>Phone</h4>
              <p>+91 9158371029</p>
            </div>
          </div>

          <div className="info-box">
            <FaMapMarkerAlt className="info-icon" />
            <div>
              <h4>Location</h4>
              <p>Maharashtra, India</p>
            </div>
          </div>

          <div className="social-links">
            <a href="https://github.com/Chandana1167" target="_blank" rel="noreferrer">
              <FaGithub />
            </a>

            <a href="https://www.linkedin.com/in/chandana-koparde-2a69733b6/" target="_blank" rel="noreferrer">
              <FaLinkedin />
            </a>
          </div>
        </div>

        {/* Right Side */}
        <form className="contact-form">
          <input type="text" placeholder="Chandana Koparde" />

          <input type="email" placeholder="chandanakoparde752@gmail.com" />

          <textarea
            rows="6"
            placeholder="Write your message..."
          ></textarea>

          <button type="submit">Send Message</button>
        </form>
      </div>
    </section>
  );
}

export default Contact;