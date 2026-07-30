import { Link } from "react-router-dom";

const skillCategories = [
  {
    title: "Languages",
    skills: ["Java", "C", "C++", "JavaScript", "Kotlin", "PHP"],
  },
  {
    title: "Frameworks & Libraries",
    skills: [
      "Springboot",
      "React.js",
      "Express.js",
      "JSP / Servlets",
      "Android SDK",
    ],
  },
  {
    title: "Tools & Platforms",
    skills: [
      "GitHub",
      "Postman",
      "IntelliJ IDEA",
      "Eclipse",
      "VS Code",
      "Android Studio",
      "Figma",
      "Unity",
      "mySQL Workbench",
    ],
  },
  {
    title: "Databases",
    skills: ["MySQL", "MongoDB"],
  },
  {
    title: "Web Technologies",
    skills: [
      "HTML5",
      "CSS3",
      "RESTful APIs",
      "JSON",
      "Tailwind CSS",
      "Bootstrap",
    ],
  },
  {
    title: "Soft Skills",
    skills: ["Leadership", "Self-Learner", "Team Work", "Communication"],
  },
];

export default function Skills() {
  return (
    <div className="flex-1 flex flex-col px-4 py-8 max-w-6xl mx-auto w-full">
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
          My Skills
        </h1>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {skillCategories.map((category, idx) => (
          <div
            key={idx}
            className="bg-gray-900/60 p-6 rounded-2xl border border-gray-800 shadow-xl backdrop-blur-sm hover:border-orange-500/50 transition-colors duration-300"
          >
            <h2 className="text-xl font-bold mb-4 text-orange-400 border-b border-gray-700 pb-2">
              {category.title}
            </h2>
            <div className="flex flex-wrap gap-2">
              {category.skills.map((skill, sIdx) => (
                <span
                  key={sIdx}
                  className="bg-gray-800 text-gray-300 px-3 py-1 rounded-full text-sm border border-gray-700 hover:text-white hover:border-orange-500 hover:bg-gray-700 transition-colors"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
