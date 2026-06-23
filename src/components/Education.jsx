import "./Education.css";
import { FaGraduationCap, FaSchool, FaBookOpen } from "react-icons/fa";

function Education() {
  return (
    <section className="education" id="education">
      <h2 className="education-title">Education</h2>

      <div className="education-container">

        <div className="education-card">
          <div className="education-icon">
            <FaGraduationCap />
          </div>

          <div className="education-content">
            <h3>Diploma in Artificial Intelligence & Machine Learning</h3>

            <h4>Bahusaheb Vartak Polytechnic</h4>

            <p>
              Took <strong>Direct Second Year Admission</strong> after
              completing Higher Secondary Education.
            </p>

            <p>
              <strong>Current Year:</strong> Third Year
            </p>

            <p>
              <strong>Expected Graduation:</strong> 2027
            </p>
          </div>
        </div>

        <div className="education-card">
          <div className="education-icon">
            <FaSchool />
          </div>

          <div className="education-content">
            <h3>Higher Secondary (12th)</h3>

            <p>
              Successfully completed Higher Secondary Education with
              <strong> 60%</strong>.
            </p>
          </div>
        </div>

        <div className="education-card">
          <div className="education-icon">
            <FaBookOpen />
          </div>

          <div className="education-content">
            <h3>Secondary School (10th)</h3>

            <p>
              Successfully completed Secondary School with
              <strong> 87%</strong>, building a strong academic
              foundation.
            </p>
          </div>
        </div>

      </div>
    </section>
  );
}

export default Education;