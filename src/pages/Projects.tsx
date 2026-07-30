import { Link } from 'react-router-dom';
import { useState } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Autoplay } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import '../css/projectsStyle.css';

const projectData = [
  {
    id: 1,
    title: "WeRateWork - Employee Satisfaction Web App",
    shortDescription: "WeRateWork is a full-stack employee satisfaction web application built to collect, manage, and analyze employee feedback across different job roles and work categories.",
    description: "A full-stack web app for employees to rate and manage workplace feedback.",
    features: [
      {
        category: "Employee",
        items: [
          "Rate Job Categories: Rate various work-related categories on a scale of 1–5.",
          "Add Comments: Submit optional feedback comments.",
          "Smart Form UX: Emoji-based rating selection."
        ]
      },
      {
        category: "Admin",
        items: [
          "Admin Dashboard: Bar Chart, Pie Chart, Line Chart",
          "Filters & Management: Filter ratings, add/delete categories/roles"
        ]
      },
      {
        category: "Technical",
        items: [
          "Authentication: Secure login system",
          "Modern UI/UX: Mobile-friendly layout, gradient buttons, dark theme"
        ]
      }
    ],
    tech: ["Java 22", "Spring Boot", "HTML5", "CSS3", "MySQL", "JavaScript", "Chart.js", "IntelliJ IDEA"],
    github: "https://github.com/niRmana11/WeRateWork-Java-Web-Application.git",
    images: Array.from({ length: 8 }, (_, i) => `/assets/projects/weratework/${i + 1}.png`)
  },
  {
    id: 2,
    title: "BookUs – Appointment Booking & Management System",
    shortDescription: "BookUs is a full-stack appointment booking and management platform designed to streamline the process of scheduling services between providers and customers.",
    description: "BookUs is a full-stack appointment booking and management platform designed to streamline the process of scheduling services between providers and customers.",
    features: [
      {
        category: "Customer",
        items: [
          "Browse Services by Category: Easily explore services grouped under relevant categories.",
          "Book Appointments: Select preferred date and time from available slots.",
          "Edit or Cancel Pending Appointments: Modify notes or reschedule with a few clicks.",
          "View Appointment History: Stay updated with current, past, and pending bookings.",
          "Profile Management: Update name, email, and password securely."
        ]
      },
      {
        category: "Provider",
        items: [
          "Create & Manage Services: Add services with price, duration, and category.",
          "Generate Time Slots: Automatically generate time slots based on service duration.",
          "Edit & Delete Services: Update service details or remove services completely.",
          "Manage Appointments: Confirm or complete bookings with status updates.",
          "Profile Management: Update personal and login details."
        ]
      }
    ],
    tech: ["Java 22", "Spring Boot", "MySQL", "React.js", "Bootstrap 5", "VS Code", "Postman", "Spring DevTools", "GitHub"],
    github: "https://github.com/niRmana11/BookUs-Java-Web-Application.git",
    images: Array.from({ length: 10 }, (_, i) => `/assets/projects/bookus/${i + 1}.png`)
  },
  {
    id: 3,
    title: "BudgetBuddy – Personal Finance Tracker App",
    shortDescription: "A simple and intuitive Android app developed in Kotlin that helps users track income, expenses, and savings.",
    description: "A simple and intuitive Android app developed in Kotlin that helps users track income, expenses, and savings. Built for the Mobile Application Development – CA Component 3 assignment.",
    features: [
      {
        category: "Core",
        items: [
          "Add/Edit/Delete Transactions (Income or Expenses)",
          "Transaction Details: Title, Amount, Category, Date",
          "Category-wise Spending Analysis",
          "Monthly Budget Setup with progress tracking",
          "Budget Warnings when spending nears/exceeds the limit"
        ]
      },
      {
        category: "Bonus",
        items: [
          "Data Backup & Restore (Internal Storage)",
          "Push Notifications: [Budget alerts (80% & 100% thresholds)] & [Daily reminder to record expenses at 8 PM]"
        ]
      }
    ],
    tech: ["Kotlin", "XML", "SharedPreferences", "Gson", "AlarmManager", "NotificationManager", "Android Studio"],
    github: "https://github.com/niRmana11/BudgetBuddy_mobile_app.git",
    images: Array.from({ length: 2 }, (_, i) => `/assets/projects/budgetbuddy/${i + 1}.png`)
  },
  {
    id: 4,
    title: "SpiceSense - Inventory Management System",
    shortDescription: "SpiceSense is a full-featured inventory management system developed as the group project for the IT Project module in the 2nd year.",
    description: "SpiceSense is a full-featured inventory management system developed as the group project for the IT Project module in the 2nd year, 2nd semester at SLIIT. The system is specifically designed to help spice companies efficiently manage their stock.",
    features: [
      {
        category: "Inventory Overview Page",
        items: ["Displays automated alerts for low stock and nearing/expired products", "Shows a stock graph", "Includes report generation"]
      },
      {
        category: "Stock Levels Page",
        items: ["Add new stock entries", "Record outgoing stocks", "Live update of current stock quantities"]
      },
      {
        category: "Expiry Alerts Page",
        items: ["Sorts products into: Expired, Nearing Expiry, Safe", "Helps with timely disposal"]
      }
    ],
    tech: ["MongoDB", "Express.js", "React.js", "Node.js", "Bootstrap 5", "VS Code", "GitHub"],
    github: "https://github.com/niRmana11/SpiceSense-MERN.git",
    images: Array.from({ length: 7 }, (_, i) => `/assets/projects/spicesense/${i + 1}.png`)
  }
];

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState<typeof projectData[0] | null>(null);

  return (
    <div className="page-wrapper projects-wrapper">
      <header className="header">
        <Link to="/home" className="home-icon" title="Back to Home">
          <img src="/assets/icons/door.png" alt="home" />
          <span className="label">Back to Home</span>
        </Link>
        <h1>My Projects</h1>
      </header>

      <main className="projects-container">
        {projectData.map((project) => (
          <div key={project.id} className="project-card">
            <Swiper
              modules={[Navigation, Pagination, Autoplay]}
              navigation
              pagination={{ clickable: true }}
              autoplay={{ delay: 3000, disableOnInteraction: false }}
              loop
              className="project-swiper all-swiper"
            >
              {project.images.map((img, idx) => (
                <SwiperSlide key={idx}>
                  <img src={img} alt={project.title} />
                </SwiperSlide>
              ))}
            </Swiper>
            <div className="project-info">
              <h3>{project.title}</h3>
              <p>{project.shortDescription}</p>
              <button 
                className="read-more-btn"
                onClick={() => setSelectedProject(project)}
              >
                Read More
              </button>
            </div>
          </div>
        ))}
      </main>

      {/* Popup Modal */}
      {selectedProject && (
        <div className="modal" style={{ display: 'flex' }} onClick={() => setSelectedProject(null)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <span className="close-btn" onClick={() => setSelectedProject(null)}>&times;</span>
            <Swiper
              modules={[Navigation, Pagination, Autoplay]}
              navigation
              pagination={{ clickable: true }}
              autoplay={{ delay: 3000, disableOnInteraction: false }}
              loop
              className="modal-swiper all-swiper"
            >
              {selectedProject.images.map((img, idx) => (
                <SwiperSlide key={idx}>
                  <img src={img} alt={selectedProject.title} />
                </SwiperSlide>
              ))}
            </Swiper>
            
            <div className="modal-description">
              <h2>{selectedProject.title}</h2>
              <p>{selectedProject.description}</p>
              <ul>
                {selectedProject.features.map((feature, idx) => (
                  <li key={idx} className="feature-category">
                    {feature.category}
                    <ul>
                      {feature.items.map((item, iIdx) => (
                        <li key={iIdx}>{item}</li>
                      ))}
                    </ul>
                  </li>
                ))}
              </ul>
              <div id="modal-tech-stack">
                {selectedProject.tech.map((t, idx) => (
                  <span key={idx}>{t}</span>
                ))}
              </div>
              <button id="modal-github-btn" onClick={() => window.open(selectedProject.github, '_blank')}>
                <i className="fab fa-github" style={{ color: '#ff7700' }}></i> GitHub
              </button>
            </div>
          </div>
        </div>
      )}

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
