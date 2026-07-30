import { Link } from 'react-router-dom';
import '../css/homeStyle.css';

export default function Home() {
  return (
    <div className="page-wrapper home-wrapper">
      <header className="header">
        <h1>Welcome to My Magical Realm</h1>
        <p className="tagline">Coding is my magic spell</p>
      </header>

      <main className="hero">
        <div className="icon-container">
          <Link to="/projects" className="icon-link floating icon-project">
            <img src="/assets/icons/book.png" alt="Projects" />
            <span className="label">Projects</span>
          </Link>

          <Link to="/about" className="icon-link floating icon-about">
            <img src="/assets/icons/wizard.png" alt="About Me" />
            <span className="label">About me</span>
          </Link>

          <a
            href="/assets/cv/Nirmana-Herath-CV.pdf"
            download
            className="icon-link floating icon-resume"
          >
            <img src="/assets/icons/letter.png" alt="Resume" />
            <span className="label">My Resume</span>
          </a>

          <Link to="/skills" className="icon-link floating icon-skills">
            <img src="/assets/icons/potion.png" alt="Skills" />
            <span className="label">Skills</span>
          </Link>

          <Link to="/contact" className="icon-link floating icon-contact">
            <img src="/assets/icons/magic-ball.png" alt="Contact" />
            <span className="label">Contact Me</span>
          </Link>

          <Link to="/cloud" className="icon-link floating icon-cloud easter-egg">
            <img src="/assets/icons/easter-egg.png" alt="Cloud" />
          </Link>
        </div>
      </main>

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
