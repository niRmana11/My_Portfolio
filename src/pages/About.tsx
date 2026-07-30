import { Link } from 'react-router-dom';
import '../css/aboutmeStyle.css';

export default function About() {
  return (
    <div className="page-wrapper about-wrapper">
      <header className="header">
        <Link to="/home" className="home-icon" title="Back to Home">
          <img src="/assets/icons/door.png" alt="home" />
          <span className="label">Back to Home</span>
        </Link>
        <h1>About Me</h1>
      </header>

      <div className="container">
        <section className="about-section">
          <h2>🧙‍♂️ Who Am I?</h2>
          <p>
            Iʼm an enthusiastic and hardworking IT undergraduate at SLIIT with a
            passion for full-stack development, Java programming, mobile
            development, and building real-world applications. Iʼm currently
            seeking an internship opportunity to apply my technical knowledge,
            gain industry exposure, and contribute meaningfully to a dynamic
            development team.
          </p>
        </section>

        <section className="education-section">
          <h2>📚 Education</h2>
          <ul>
            <li>
              <strong>Sri Lanka Institute of Information Technology (SLIIT)</strong><br />
              BSc (Hons) in Information Technology Specialising in Software
              Engineering<br />
              <em>Current GPA: 3.37</em>
            </li>
            <li>
              <strong>St. Thomasʼ College - Matale, Sri Lanka</strong><br />
              G.C.E. O/L and A/L Examination (2012 – 2020)<br />
              Physical Science Stream - Result: CCS
            </li>
          </ul>
        </section>
      </div>

      <footer className="footer">
        <div className="social-links">
          <a href="https://github.com/niRmana11" target="_blank" rel="noreferrer" className="social-btn github">
            <i className="fab fa-github" style={{ color: '#ff7700' }}></i> GitHub
          </a>
          <a href="https://www.linkedin.com/in/nirmana-herath-459248292/" target="_blank" rel="noreferrer" className="social-btn linkedin">
            <i className="fab fa-linkedin-in" style={{ color: '#ff7700' }}></i> LinkedIn
          </a>
        </div>
        <p>🌙 Crafted under the moonlight © 2025</p>
      </footer>
    </div>
  );
}
