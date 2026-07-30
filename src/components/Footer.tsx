import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="w-full mt-auto py-6 text-center text-gray-300">
      <div className="flex justify-center gap-6 mb-4">
        <a
          href="https://github.com/niRmana11"
          target="_blank"
          rel="noreferrer"
          className="flex items-center gap-2 text-white hover:text-orange-500 transition-colors"
        >
          <i className="fab fa-github text-[#ff7700]"></i> GitHub
        </a>
        <a
          href="https://www.linkedin.com/in/nirmana-herath-459248292/"
          target="_blank"
          rel="noreferrer"
          className="flex items-center gap-2 text-white hover:text-orange-500 transition-colors"
        >
          <i className="fab fa-linkedin-in text-[#ff7700]"></i> LinkedIn
        </a>
      </div>
      <p className="text-sm">🌙 Crafted under the moonlight © 2025</p>
    </footer>
  );
}
