import { Link } from "react-router-dom";
import { useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

const projectData = [
  {
    id: 1,
    title: "WeRateWork - Employee Satisfaction Web App",
    shortDescription:
      "WeRateWork is a full-stack employee satisfaction web application built to collect, manage, and analyze employee feedback across different job roles and work categories.",
    description:
      "A full-stack web app for employees to rate and manage workplace feedback.",
    features: [
      {
        category: "Employee",
        items: [
          "Rate Job Categories: Rate various work-related categories on a scale of 1–5.",
          "Add Comments: Submit optional feedback comments.",
          "Smart Form UX: Emoji-based rating selection.",
        ],
      },
      {
        category: "Admin",
        items: [
          "Admin Dashboard: Bar Chart, Pie Chart, Line Chart",
          "Filters & Management: Filter ratings, add/delete categories/roles",
        ],
      },
      {
        category: "Technical",
        items: [
          "Authentication: Secure login system",
          "Modern UI/UX: Mobile-friendly layout, gradient buttons, dark theme",
        ],
      },
    ],
    tech: [
      "Java 22",
      "Spring Boot",
      "HTML5",
      "CSS3",
      "MySQL",
      "JavaScript",
      "Chart.js",
      "IntelliJ IDEA",
    ],
    github: "https://github.com/niRmana11/WeRateWork-Java-Web-Application.git",
    images: Array.from(
      { length: 8 },
      (_, i) => `/assets/projects/weratework/${i + 1}.png`,
    ),
  },
  {
    id: 2,
    title: "BookUs – Appointment Booking & Management System",
    shortDescription:
      "BookUs is a full-stack appointment booking and management platform designed to streamline the process of scheduling services between providers and customers.",
    description:
      "BookUs is a full-stack appointment booking and management platform designed to streamline the process of scheduling services between providers and customers.",
    features: [
      {
        category: "Customer",
        items: [
          "Browse Services by Category: Easily explore services grouped under relevant categories.",
          "Book Appointments: Select preferred date and time from available slots.",
          "Edit or Cancel Pending Appointments: Modify notes or reschedule with a few clicks.",
          "View Appointment History: Stay updated with current, past, and pending bookings.",
          "Profile Management: Update name, email, and password securely.",
        ],
      },
      {
        category: "Provider",
        items: [
          "Create & Manage Services: Add services with price, duration, and category.",
          "Generate Time Slots: Automatically generate time slots based on service duration.",
          "Edit & Delete Services: Update service details or remove services completely.",
          "Manage Appointments: Confirm or complete bookings with status updates.",
          "Profile Management: Update personal and login details.",
        ],
      },
    ],
    tech: [
      "Java 22",
      "Spring Boot",
      "MySQL",
      "React.js",
      "Bootstrap 5",
      "VS Code",
      "Postman",
      "Spring DevTools",
      "GitHub",
    ],
    github: "https://github.com/niRmana11/BookUs-Java-Web-Application.git",
    images: Array.from(
      { length: 10 },
      (_, i) => `/assets/projects/bookus/${i + 1}.png`,
    ),
  },
  {
    id: 3,
    title: "BudgetBuddy – Personal Finance Tracker App",
    shortDescription:
      "A simple and intuitive Android app developed in Kotlin that helps users track income, expenses, and savings.",
    description:
      "A simple and intuitive Android app developed in Kotlin that helps users track income, expenses, and savings. Built for the Mobile Application Development – CA Component 3 assignment.",
    features: [
      {
        category: "Core",
        items: [
          "Add/Edit/Delete Transactions (Income or Expenses)",
          "Transaction Details: Title, Amount, Category, Date",
          "Category-wise Spending Analysis",
          "Monthly Budget Setup with progress tracking",
          "Budget Warnings when spending nears/exceeds the limit",
        ],
      },
      {
        category: "Bonus",
        items: [
          "Data Backup & Restore (Internal Storage)",
          "Push Notifications: [Budget alerts (80% & 100% thresholds)] & [Daily reminder to record expenses at 8 PM]",
        ],
      },
    ],
    tech: [
      "Kotlin",
      "XML",
      "SharedPreferences",
      "Gson",
      "AlarmManager",
      "NotificationManager",
      "Android Studio",
    ],
    github: "https://github.com/niRmana11/BudgetBuddy_mobile_app.git",
    images: Array.from(
      { length: 2 },
      (_, i) => `/assets/projects/budgetbuddy/${i + 1}.png`,
    ),
  },
  {
    id: 4,
    title: "SpiceSense - Inventory Management System",
    shortDescription:
      "SpiceSense is a full-featured inventory management system developed as the group project for the IT Project module in the 2nd year.",
    description:
      "SpiceSense is a full-featured inventory management system developed as the group project for the IT Project module in the 2nd year, 2nd semester at SLIIT. The system is specifically designed to help spice companies efficiently manage their stock.",
    features: [
      {
        category: "Inventory Overview Page",
        items: [
          "Displays automated alerts for low stock and nearing/expired products",
          "Shows a stock graph",
          "Includes report generation",
        ],
      },
      {
        category: "Stock Levels Page",
        items: [
          "Add new stock entries",
          "Record outgoing stocks",
          "Live update of current stock quantities",
        ],
      },
      {
        category: "Expiry Alerts Page",
        items: [
          "Sorts products into: Expired, Nearing Expiry, Safe",
          "Helps with timely disposal",
        ],
      },
    ],
    tech: [
      "MongoDB",
      "Express.js",
      "React.js",
      "Node.js",
      "Bootstrap 5",
      "VS Code",
      "GitHub",
    ],
    github: "https://github.com/niRmana11/SpiceSense-MERN.git",
    images: Array.from(
      { length: 7 },
      (_, i) => `/assets/projects/spicesense/${i + 1}.png`,
    ),
  },
];

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState<
    (typeof projectData)[0] | null
  >(null);

  return (
    <div className="flex-1 flex flex-col px-4 py-8 max-w-7xl mx-auto w-full">
      <header className="flex items-center mb-12 relative">
        <Link
          to="/home"
          className="absolute left-0 top-0 flex flex-col items-center group hover:-translate-y-1 transition-transform"
        >
          <div className="w-12 h-12 bg-gray-800/50 rounded-full p-2 border border-gray-700 group-hover:border-orange-500 transition-colors">
            <img
              src="/assets/icons/door.png"
              alt="home"
              className="w-full h-full object-contain"
            />
          </div>
          <span className="text-xs mt-1 text-gray-400 group-hover:text-orange-400">
            Back
          </span>
        </Link>
        <h1 className="text-4xl font-bold w-full text-center text-transparent bg-clip-text bg-linear-to-r from-orange-400 to-yellow-300">
          My Projects
        </h1>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {projectData.map((project) => (
          <div
            key={project.id}
            className="bg-gray-900/60 rounded-2xl border border-gray-800 overflow-hidden shadow-xl backdrop-blur-sm group flex flex-col"
          >
            <div className="w-full h-64 bg-gray-950 relative">
              <Swiper
                modules={[Navigation, Pagination, Autoplay]}
                navigation
                pagination={{ clickable: true }}
                autoplay={{ delay: 3000, disableOnInteraction: false }}
                loop
                className="w-full h-full"
              >
                {project.images.map((img, idx) => (
                  <SwiperSlide
                    key={idx}
                    className="flex items-center justify-center"
                  >
                    <img
                      src={img}
                      alt={`${project.title} screenshot ${idx + 1}`}
                      className="max-w-full max-h-full object-contain p-2"
                    />
                  </SwiperSlide>
                ))}
              </Swiper>
            </div>

            <div className="p-6 flex flex-col flex-1">
              <h3 className="text-2xl font-bold text-orange-400 mb-3">
                {project.title}
              </h3>
              <p className="text-gray-300 mb-6 flex-1">
                {project.shortDescription}
              </p>
              <button
                onClick={() => setSelectedProject(project)}
                className="self-start px-6 py-2 bg-transparent border-2 border-orange-500 text-orange-500 rounded-lg hover:bg-orange-500 hover:text-white transition-colors font-bold shadow-[0_0_10px_rgba(255,119,0,0.2)] hover:shadow-[0_0_15px_rgba(255,119,0,0.5)]"
              >
                Read More
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Modal */}
      {selectedProject && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="bg-[#1a1a1a] w-full max-w-4xl max-h-[90vh] rounded-2xl border border-gray-700 shadow-2xl flex flex-col md:flex-row overflow-hidden relative"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setSelectedProject(null)}
              className="absolute top-4 right-4 z-10 w-8 h-8 flex items-center justify-center rounded-full bg-gray-800 text-gray-400 hover:text-white hover:bg-red-500 transition-colors"
            >
              &times;
            </button>

            <div className="w-full md:w-1/2 h-64 md:h-auto bg-black shrink-0">
              <Swiper
                modules={[Navigation, Pagination, Autoplay]}
                navigation
                pagination={{ clickable: true }}
                autoplay={{ delay: 3000, disableOnInteraction: false }}
                loop
                className="w-full h-full"
              >
                {selectedProject.images.map((img, idx) => (
                  <SwiperSlide
                    key={idx}
                    className="flex items-center justify-center"
                  >
                    <img
                      src={img}
                      alt={`${selectedProject.title} screenshot ${idx + 1}`}
                      className="max-w-full max-h-full object-contain p-4"
                    />
                  </SwiperSlide>
                ))}
              </Swiper>
            </div>

            <div className="w-full md:w-1/2 p-6 md:p-8 overflow-y-auto flex flex-col gap-6">
              <div>
                <h2 className="text-2xl font-bold text-orange-400 mb-2">
                  {selectedProject.title}
                </h2>
                <p className="text-gray-300 leading-relaxed">
                  {selectedProject.description}
                </p>
              </div>

              <div>
                <h3 className="text-lg font-bold text-gray-100 mb-3 border-b border-gray-700 pb-2">
                  Key Features
                </h3>
                <ul className="space-y-4">
                  {selectedProject.features.map((feature, idx) => (
                    <li key={idx}>
                      <strong className="text-orange-300 block mb-1">
                        {feature.category}
                      </strong>
                      <ul className="list-disc pl-5 text-gray-400 space-y-1 text-sm">
                        {feature.items.map((item, iIdx) => (
                          <li key={iIdx}>{item}</li>
                        ))}
                      </ul>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="text-lg font-bold text-gray-100 mb-3 border-b border-gray-700 pb-2">
                  Tech Stack
                </h3>
                <div className="flex flex-wrap gap-2">
                  {selectedProject.tech.map((t, idx) => (
                    <span
                      key={idx}
                      className="px-3 py-1 bg-gray-800 border border-gray-700 rounded-full text-xs text-gray-300"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              <a
                href={selectedProject.github}
                target="_blank"
                rel="noreferrer"
                className="mt-4 flex items-center justify-center gap-2 w-full py-3 bg-gray-800 hover:bg-gray-700 border border-gray-600 rounded-xl text-white font-bold transition-colors"
              >
                <i className="fab fa-github text-[#ff7700] text-xl"></i> View on
                GitHub
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
