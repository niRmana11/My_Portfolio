import { Link } from "react-router-dom";

export default function Cloud() {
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
          My Cloud Computing Journey
        </h1>
      </header>

      <div className="flex flex-wrap justify-center gap-8 mt-8">
        <a
          href="https://www.credly.com/badges/ebd59845-f487-4506-85a0-a559bfa860f3/public_url"
          target="_blank"
          rel="noreferrer"
          className="group"
        >
          <div className="bg-white/5 p-4 rounded-xl border border-gray-800 hover:border-orange-500/50 hover:bg-white/10 transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_10px_20px_rgba(255,119,0,0.2)]">
            <img
              src="/assets/badges/aws-intro.png"
              alt="AWS Educate Introduction to Cloud 101"
              className="w-48 h-48 object-contain drop-shadow-xl"
            />
          </div>
        </a>

        <a
          href="https://www.credly.com/badges/0c02bafa-a5a3-4fff-bfd2-faca05a9c524/public_url"
          target="_blank"
          rel="noreferrer"
          className="group"
        >
          <div className="bg-white/5 p-4 rounded-xl border border-gray-800 hover:border-orange-500/50 hover:bg-white/10 transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_10px_20px_rgba(255,119,0,0.2)]">
            <img
              src="/assets/badges/aws-storage.png"
              alt="AWS Educate Getting Started with Storage"
              className="w-48 h-48 object-contain drop-shadow-xl"
            />
          </div>
        </a>

        <a
          href="https://www.credly.com/badges/20a3d8b3-e62b-4edc-a245-d6898b66588d/public_url"
          target="_blank"
          rel="noreferrer"
          className="group"
        >
          <div className="bg-white/5 p-4 rounded-xl border border-gray-800 hover:border-orange-500/50 hover:bg-white/10 transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_10px_20px_rgba(255,119,0,0.2)]">
            <img
              src="/assets/badges/aws-compute.png"
              alt="AWS Educate Getting Started with Compute"
              className="w-48 h-48 object-contain drop-shadow-xl"
            />
          </div>
        </a>
      </div>
    </div>
  );
}
