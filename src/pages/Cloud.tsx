import { Link } from 'react-router-dom';
import '../css/cloudStyle.css';

export default function Cloud() {
  return (
    <div className="page-wrapper cloud-wrapper">
      <header className="header">
        <Link to="/home" className="home-icon" title="Back to Home">
          <img src="/assets/icons/door.png" alt="home" />
          <span className="label">Back to Home</span>
        </Link>
        <h1>My Cloud Computing Journey</h1>
      </header>

      {/* 🎖️ Badge Gallery */}
      <div className="badge-container">
        <a
          href="https://www.credly.com/badges/ebd59845-f487-4506-85a0-a559bfa860f3/public_url"
          className="badge"
          target="_blank"
          rel="noreferrer"
        >
          <img
            src="/assets/badges/aws-intro.png"
            alt="AWS Educate Introduction to Cloud 101"
          />
        </a>

        <a
          href="https://www.credly.com/badges/0c02bafa-a5a3-4fff-bfd2-faca05a9c524/public_url"
          className="badge"
          target="_blank"
          rel="noreferrer"
        >
          <img
            src="/assets/badges/aws-storage.png"
            alt="AWS Educate Getting Started with Storage"
          />
        </a>

        <a
          href="https://www.credly.com/badges/20a3d8b3-e62b-4edc-a245-d6898b66588d/public_url"
          className="badge"
          target="_blank"
          rel="noreferrer"
        >
          <img
            src="/assets/badges/aws-compute.png"
            alt="AWS Educate Getting Started with Compute"
          />
        </a>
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
