import { Link } from 'react-router-dom';
import '../css/skillsStyle.css';

export default function Skills() {
  return (
    <div className="page-wrapper skills-wrapper">
      <header className="header">
        <Link to="/home" className="home-icon" title="Back to Home">
          <img src="/assets/icons/door.png" alt="home" />
          <span className="label">Back to Home</span>
        </Link>
        <h1>My Skills</h1>
      </header>
      <div className="container">
        <div className="category-container">
          <div className="category">
            <h2>Languages</h2>
            <div>
              <span>Java</span>
              <span>C</span>
              <span>C++</span>
              <span>JavaScript</span>
              <span>Kotlin</span>
              <span>PHP</span>
            </div>
          </div>

          <div className="category">
            <h2>Frameworks & Libraries</h2>
            <div>
              <span>Springboot</span>
              <span>React.js</span>
              <span>Express.js</span>
              <span>JSP / Servlets</span>
              <span>Android SDK</span>
            </div>
          </div>

          <div className="category">
            <h2>Tools & Platforms</h2>
            <div>
              <span>GitHub</span>
              <span>Postman</span>
              <span>IntelliJ IDEA</span>
              <span>Eclipse</span>
              <span>VS Code</span>
              <span>Android Studio</span>
              <span>Figma</span>
              <span>Unity</span>
              <span>mySQL Workbench</span>
            </div>
          </div>

          <div className="category">
            <h2>Databases</h2>
            <div>
              <span>MySQL</span>
              <span>MongoDB</span>
            </div>
          </div>

          <div className="category">
            <h2>Web Technologies</h2>
            <div>
              <span>HTML5</span>
              <span>CSS3</span>
              <span>RESTful APIs</span>
              <span>JSON</span>
              <span>Tailwind CSS</span>
              <span>Bootstrap</span>
            </div>
          </div>

          <div className="category">
            <h2>Soft Skills</h2>
            <div>
              <span>Leadership</span>
              <span>Self-Learner</span>
              <span>Team Work</span>
              <span>Communication</span>
            </div>
          </div>
        </div>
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
