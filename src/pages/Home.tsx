import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div className="flex-1 flex flex-col items-center pt-16">
      <header className="text-center mb-16 px-4">
        <h1 className="text-4xl md:text-5xl font-bold mb-4 text-transparent bg-clip-text bg-linear-to-r from-orange-400 to-yellow-300 drop-shadow-[0_2px_2px_rgba(0,0,0,0.8)]">
          Welcome to My Magical Realm
        </h1>
        <p className="text-xl text-gray-300 italic">Coding is my magic spell</p>
      </header>

      <main className="flex-1 w-full max-w-4xl px-4 pb-16">
        <div className="grid grid-cols-2 md:grid-cols-3 gap-8 md:gap-12 justify-items-center">
          {/* Icons to be ported */}
          <Link
            to="/projects"
            className="group flex flex-col items-center hover:-translate-y-2 transition-transform duration-300"
          >
            <div className="w-24 h-24 mb-4 rounded-full bg-gray-800/50 p-4 border border-orange-500/30 group-hover:border-orange-500 group-hover:shadow-[0_0_20px_rgba(255,119,0,0.4)] transition-all">
              <img
                src="/assets/icons/book.png"
                alt="Projects"
                className="w-full h-full object-contain"
              />
            </div>
            <span className="text-lg font-bold text-gray-300 group-hover:text-orange-400">
              Projects
            </span>
          </Link>

          <Link
            to="/about"
            className="group flex flex-col items-center hover:-translate-y-2 transition-transform duration-300"
          >
            <div className="w-24 h-24 mb-4 rounded-full bg-gray-800/50 p-4 border border-orange-500/30 group-hover:border-orange-500 group-hover:shadow-[0_0_20px_rgba(255,119,0,0.4)] transition-all">
              <img
                src="/assets/icons/wizard.png"
                alt="About Me"
                className="w-full h-full object-contain"
              />
            </div>
            <span className="text-lg font-bold text-gray-300 group-hover:text-orange-400">
              About me
            </span>
          </Link>

          <a
            href="/assets/cv/Nirmana-Herath-CV.pdf"
            download
            className="group flex flex-col items-center hover:-translate-y-2 transition-transform duration-300"
          >
            <div className="w-24 h-24 mb-4 rounded-full bg-gray-800/50 p-4 border border-orange-500/30 group-hover:border-orange-500 group-hover:shadow-[0_0_20px_rgba(255,119,0,0.4)] transition-all">
              <img
                src="/assets/icons/letter.png"
                alt="Resume"
                className="w-full h-full object-contain"
              />
            </div>
            <span className="text-lg font-bold text-gray-300 group-hover:text-orange-400">
              My Resume
            </span>
          </a>

          <Link
            to="/skills"
            className="group flex flex-col items-center hover:-translate-y-2 transition-transform duration-300"
          >
            <div className="w-24 h-24 mb-4 rounded-full bg-gray-800/50 p-4 border border-orange-500/30 group-hover:border-orange-500 group-hover:shadow-[0_0_20px_rgba(255,119,0,0.4)] transition-all">
              <img
                src="/assets/icons/potion.png"
                alt="Skills"
                className="w-full h-full object-contain"
              />
            </div>
            <span className="text-lg font-bold text-gray-300 group-hover:text-orange-400">
              Skills
            </span>
          </Link>

          <Link
            to="/contact"
            className="group flex flex-col items-center hover:-translate-y-2 transition-transform duration-300"
          >
            <div className="w-24 h-24 mb-4 rounded-full bg-gray-800/50 p-4 border border-orange-500/30 group-hover:border-orange-500 group-hover:shadow-[0_0_20px_rgba(255,119,0,0.4)] transition-all">
              <img
                src="/assets/icons/magic-ball.png"
                alt="Contact"
                className="w-full h-full object-contain"
              />
            </div>
            <span className="text-lg font-bold text-gray-300 group-hover:text-orange-400">
              Contact Me
            </span>
          </Link>

          <Link
            to="/cloud"
            className="group flex flex-col items-center hover:-translate-y-2 transition-transform duration-300"
          >
            <div className="w-24 h-24 mb-4 rounded-full bg-gray-800/50 p-4 border border-orange-500/30 group-hover:border-orange-500 group-hover:shadow-[0_0_20px_rgba(255,119,0,0.4)] transition-all">
              <img
                src="/assets/icons/easter-egg.png"
                alt="Cloud"
                className="w-full h-full object-contain"
              />
            </div>
            <span className="font-bold text-gray-300 group-hover:text-orange-400 opacity-50 text-sm">
              (Easter Egg)
            </span>
          </Link>
        </div>
      </main>
    </div>
  );
}
