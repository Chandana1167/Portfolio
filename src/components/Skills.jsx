import "./Skills.css";
import {
  FaHtml5,
  FaCss3Alt,
  FaJsSquare,
  FaReact,
  FaPython,
} from "react-icons/fa";

import { SiCplusplus, SiVite } from "react-icons/si";

function Skills() {
  return (
    <section className="skills">

      <h2 className="section-title">My Skills</h2>

      <p className="skills-text">
        These are the technologies I am currently learning and using
        to build responsive websites and explore Artificial Intelligence.
      </p>

      <div className="skills-container">

        <div className="skill-card">
          <FaHtml5 className="skill-icon" />
          <h3>HTML</h3>
        </div>

        <div className="skill-card">
          <FaCss3Alt className="skill-icon" />
          <h3>CSS</h3>
        </div>

        <div className="skill-card">
          <FaJsSquare className="skill-icon" />
          <h3>JavaScript</h3>
        </div>

        <div className="skill-card">
          <FaReact className="skill-icon" />
          <h3>React</h3>
        </div>

        <div className="skill-card">
          <FaPython className="skill-icon" />
          <h3>Python</h3>
        </div>

        <div className="skill-card">
          <SiCplusplus className="skill-icon" />
          <h3>C++</h3>
        </div>

      </div>

    </section>
  );
}

export default Skills;