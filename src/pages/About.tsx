import { Link } from "react-router-dom";

export default function About() {
  return (
    <div className="flex-1 flex flex-col px-4 py-8 max-w-4xl mx-auto w-full">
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
          About Me
        </h1>
      </header>

      <div className="space-y-12">
        <section className="bg-gray-900/60 p-8 rounded-2xl border border-gray-800 shadow-xl backdrop-blur-sm">
          <h2 className="text-2xl font-bold mb-4 text-orange-400 flex items-center gap-3">
            <span className="text-3xl">🧙‍♂️</span> Who Am I?
          </h2>
          <p className="text-gray-300 leading-relaxed text-lg">
            Iʼm an enthusiastic and hardworking IT undergraduate at SLIIT with a
            passion for full-stack development, Java programming, mobile
            development, and building real-world applications. Iʼm currently
            seeking an internship opportunity to apply my technical knowledge,
            gain industry exposure, and contribute meaningfully to a dynamic
            development team.
          </p>
        </section>

        <section className="bg-gray-900/60 p-8 rounded-2xl border border-gray-800 shadow-xl backdrop-blur-sm">
          <h2 className="text-2xl font-bold mb-6 text-orange-400 flex items-center gap-3">
            <span className="text-3xl">📚</span> Education
          </h2>
          <ul className="space-y-6">
            <li className="relative pl-6 border-l-2 border-orange-500/50">
              <div className="absolute w-3 h-3 bg-orange-500 rounded-full -left-1.75 top-2 shadow-[0_0_10px_#ff7700]"></div>
              <strong className="block text-xl text-gray-100 mb-1">
                Sri Lanka Institute of Information Technology (SLIIT)
              </strong>
              <span className="text-gray-400 block mb-2">
                BSc (Hons) in Information Technology Specialising in Software
                Engineering
              </span>
              <em className="text-orange-300 font-bold">Current GPA: 3.37</em>
            </li>
            <li className="relative pl-6 border-l-2 border-orange-500/50">
              <div className="absolute w-3 h-3 bg-gray-600 rounded-full -left-1.75 top-2"></div>
              <strong className="block text-xl text-gray-100 mb-1">
                St. Thomasʼ College - Matale, Sri Lanka
              </strong>
              <span className="text-gray-400 block mb-2">
                G.C.E. O/L and A/L Examination (2012 – 2020)
              </span>
              <span className="text-gray-500">
                Physical Science Stream - Result: CCS
              </span>
            </li>
          </ul>
        </section>
      </div>
    </div>
  );
}
