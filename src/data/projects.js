export const PROJECT_CATEGORIES = ["All", "AI & Python", "Full-Stack", "Mobile"];

export const projects = [
  {
    id: "weratework",
    title: "WeRateWork: Employee Satisfaction Web App",
    category: "Full-Stack",
    questRank: "Full-Stack Quest",
    shortDescription:
      "Full-stack platform built to collect, manage, and visualize anonymous employee feedback across roles and work categories with interactive analytics.",
    description:
      "WeRateWork is a full-stack employee satisfaction web application built to collect, manage, and analyze anonymous employee feedback across different job roles and work categories.",
    features: [
      {
        group: "Employee Experience",
        items: [
          "Rate job-related categories on a 1–5 scale with emoji-based rating UX.",
          "Submit optional feedback comments and perform inline rating edits.",
          "Manage user profiles with secure login authentication.",
        ],
      },
      {
        group: "Admin Analytics Dashboard",
        items: [
          "Interactive Bar, Pie, and Line charts powered by Chart.js.",
          "Filter feedback by job role, category, and date; add or remove categories dynamically.",
        ],
      },
    ],
    tech: ["Java 22", "Spring Boot", "MySQL", "JPA/Hibernate", "JavaScript (ES6)", "Chart.js", "HTML5", "CSS3"],
    github: "https://github.com/niRmana11/WeRateWork-Java-Web-Application",
    images: [
      "./assets/projects/weratework/1.webp",
      "./assets/projects/weratework/2.webp",
      "./assets/projects/weratework/3.webp",
      "./assets/projects/weratework/4.webp",
      "./assets/projects/weratework/5.webp",
      "./assets/projects/weratework/6.webp",
      "./assets/projects/weratework/7.webp",
      "./assets/projects/weratework/8.webp",
    ],
  },
  {
    id: "bookus",
    title: "BookUs: Appointment Booking & Management System",
    category: "Full-Stack",
    questRank: "Full-Stack Quest",
    shortDescription:
      "Dual role-based appointment booking platform connecting service providers and customers with automated time-slot generation and live status tracking.",
    description:
      "BookUs is a full-stack appointment booking and management platform designed to streamline service scheduling between providers and customers using a clean DTO-based Spring Boot REST API and React frontend.",
    features: [
      {
        group: "Customer Portal",
        items: [
          "Browse services by category and book available time slots with notes.",
          "Edit, reschedule, or cancel pending appointments and review booking history.",
          "Update customer profile and credentials.",
        ],
      },
      {
        group: "Service Provider Dashboard",
        items: [
          "Create, edit, and manage services with custom pricing, duration, and category.",
          "Auto-generate time slots dynamically based on service duration.",
          "Confirm, complete, or manage bookings with live status badges.",
        ],
      },
    ],
    tech: ["Java 22", "Spring Boot", "React.js", "MySQL", "REST API", "Axios", "Bootstrap 5"],
    github: "https://github.com/niRmana11/BookUs-Java-Web-Application",
    images: [
      "./assets/projects/bookus/1.webp",
      "./assets/projects/bookus/2.webp",
      "./assets/projects/bookus/3.webp",
      "./assets/projects/bookus/4.webp",
      "./assets/projects/bookus/5.webp",
      "./assets/projects/bookus/6.webp",
      "./assets/projects/bookus/7.webp",
      "./assets/projects/bookus/8.webp",
      "./assets/projects/bookus/9.webp",
      "./assets/projects/bookus/10.webp",
    ],
  },
  {
    id: "spicesense",
    title: "SpiceSense: Inventory Management System",
    category: "Full-Stack",
    questRank: "MERN Group Quest",
    shortDescription:
      "Real-time MERN stack inventory & expiry-tracking system built for spice companies with automated alerts, visual stock graphs, and PDF reports.",
    description:
      "SpiceSense is a MERN stack inventory management system developed by a 5-member team at SLIIT to help spice businesses manage stock levels, track expiry dates, and generate downloadable reports.",
    features: [
      {
        group: "My Core Contributions",
        items: [
          "Inventory Overview dashboard with automated low-stock & expiry alerts, charts, and PDF report downloads.",
          "Stock In / Stock Out live quantity tracking and filterable Stock Transactions history.",
          "Expiry Alerts categorization (Expired, Nearing Expiry, Safe) plus full Search, Filter, and CRUD workflows.",
        ],
      },
    ],
    tech: ["MongoDB", "Express.js", "React.js", "Node.js", "Chart Libraries", "PDF Reports", "Bootstrap 5"],
    github: "https://github.com/niRmana11/SpiceSense-MERN",
    images: [
      "./assets/projects/spicesense/1.webp",
      "./assets/projects/spicesense/2.webp",
      "./assets/projects/spicesense/3.webp",
      "./assets/projects/spicesense/4.webp",
      "./assets/projects/spicesense/5.webp",
      "./assets/projects/spicesense/6.webp",
      "./assets/projects/spicesense/7.webp",
    ],
  },
  {
    id: "budgetbuddy",
    title: "BudgetBuddy: Personal Finance Tracker App",
    category: "Mobile",
    questRank: "Android Quest",
    shortDescription:
      "Native Kotlin Android finance tracker with category spending analytics, 80%/100% budget alerts, daily reminders, and local backup/restore.",
    description:
      "A native Android application built with Kotlin to help users track income, expenses, and monthly budgets with proactive threshold alerts and local data backup.",
    features: [
      {
        group: "Core & Smart Alerts",
        items: [
          "Full income/expense transaction CRUD with category-wise spending analysis.",
          "Monthly budget setup with visual progress tracking and push alerts at 80% and 100% thresholds.",
          "Scheduled 8 PM daily expense reminder via AlarmManager & NotificationManager, plus internal storage backup/restore.",
        ],
      },
    ],
    tech: ["Kotlin", "Android SDK", "XML", "Gson", "AlarmManager", "NotificationManager", "SharedPreferences"],
    github: "https://github.com/niRmana11/BudgetBuddy_mobile_app",
    images: [
      "./assets/projects/budgetbuddy/1.webp",
      "./assets/projects/budgetbuddy/2.webp",
    ],
  },
];
