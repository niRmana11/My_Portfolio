import { Link } from 'react-router-dom';
import { useRef } from 'react';
import emailjs from '@emailjs/browser';
import '../css/contactStyle.css';

export default function Contact() {
  const formRef = useRef<HTMLFormElement>(null);

  const sendEmail = (e: React.FormEvent) => {
    e.preventDefault();

    if (formRef.current) {
      emailjs.sendForm('service_neeg1sa', 'template_ncc3zfi', formRef.current, '20Dj1Jg37VpRTSTZR')
        .then(() => {
          alert('✨ Your magical message has been sent successfully!');
          if (formRef.current) formRef.current.reset();
        })
        .catch((error) => {
          alert('⚠️ The spell fizzled... Please try again later.');
          console.error(error);
        });
    }
  };

  return (
    <div className="page-wrapper contact-wrapper">
      <header className="header">
        <Link to="/home" className="home-icon" title="Back to Home">
          <img src="/assets/icons/door.png" alt="home" />
          <span className="label">Back to Home</span>
        </Link>
        <h1>Contact Me</h1>
      </header>

      <div className="contact-container">
        {/* Left: Contact Form */}
        <section className="contact-form-section">
          <h2>Send a Message</h2>
          <form id="contact-form" ref={formRef} onSubmit={sendEmail}>
            <label htmlFor="name">Your Name</label>
            <input type="text" id="name" name="from_name" required />

            <label htmlFor="email">Your Email</label>
            <input type="email" id="email" name="reply_to" required />

            <label htmlFor="subject">Subject</label>
            <input type="text" id="subject" name="subject" />

            <label htmlFor="message">Message</label>
            <textarea id="message" name="message" rows={5} required></textarea>

            <button type="submit" className="submit-btn">Send</button>
          </form>
        </section>

        {/* Right: Other Contact Info */}
        <section className="contact-info-section">
          <h2>Reach Me</h2>
          <ul className="contact-list">
            <li><i className="fas fa-envelope"></i> nirmanaherath123@gmail.com</li>
            <li><i className="fas fa-phone"></i> +94 77 600 8932</li>
            <li><i className="fas fa-map-marker-alt"></i> Colombo, Sri Lanka</li>
          </ul>

          <div className="social-links">
            <a href="https://github.com/niRmana11">
              <img src="/assets/icons/github.png" alt="github" width="100px" />
            </a>
            <a href="https://www.linkedin.com/in/nirmana-herath-459248292/">
              <img src="/assets/icons/linkedin.png" alt="linkedin" width="100px" />
            </a>
          </div>
        </section>
      </div>

      <footer className="footer">
        <p>🌙 Crafted under the moonlight © 2025</p>
      </footer>
    </div>
  );
}
