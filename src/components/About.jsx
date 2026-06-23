import "./About.css";
import { FaUserGraduate, FaLaptopCode, FaBrain } from "react-icons/fa";

function About() {
  return (
    <section className="about">

      <h2 className="section-title">About Me</h2>

      <p className="about-text">
        Hello! I'm <span>Chandana Koparde</span>, an AI & Machine Learning
        student with a strong interest in technology and innovation.
        I enjoy learning new concepts, solving problems, and building
        responsive web applications using React. My goal is to combine
        AI and web development to create intelligent, user-friendly solutions.
      </p>

      <div className="about-cards">

        <div className="card">
          <FaUserGraduate className="icon" />
          <h3>Education</h3>
          <p>
            Pursuing a degree in Artificial Intelligence &
            Machine Learning.
          </p>
        </div>

        <div className="card">
          <FaLaptopCode className="icon" />
          <h3>Web Development</h3>
          <p>
            Learning HTML, CSS, JavaScript, React, Git and
            building responsive websites.
          </p>
        </div>

        <div className="card">
          <FaBrain className="icon" />
          <h3>AI Journey</h3>
          <p>
            Exploring Python, Machine Learning and Data Science
            to build intelligent applications.
          </p>
        </div>

      </div>

    </section>
  );
}

export default About;