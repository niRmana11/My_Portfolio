import { Link } from "react-router-dom";
import { useRef } from "react";
import emailjs from "@emailjs/browser";

export default function Contact() {
  const form = useRef<HTMLFormElement>(null);

  const sendEmail = (e: React.FormEvent) => {
    e.preventDefault();

    if (form.current) {
      emailjs
        .sendForm(
          "service_neeg1sa",
          "template_ncc3zfi",
          form.current,
          "20Dj1Jg37VpRTSTZR",
        )
        .then(
          () => {
            alert("✨ Your magical message has been sent successfully!");
            form.current?.reset();
          },
          (error) => {
            alert("⚠️ The spell fizzled... Please try again later.");
            console.error(error);
          },
        );
    }
  };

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
          Contact Me
        </h1>
      </header>

      <div className="flex flex-col md:flex-row gap-12">
        <section className="flex-1 bg-gray-900/60 p-8 rounded-2xl border border-gray-800 shadow-xl backdrop-blur-sm">
          <h2 className="text-2xl font-bold mb-6 text-orange-400">
            Send a Message
          </h2>
          <form ref={form} onSubmit={sendEmail} className="flex flex-col gap-4">
            <div>
              <label htmlFor="name" className="block text-gray-300 mb-2">
                Your Name
              </label>
              <input
                type="text"
                id="name"
                name="from_name"
                required
                className="w-full bg-gray-800 border border-gray-700 rounded-lg p-3 text-white focus:outline-none focus:border-orange-500 transition-colors"
              />
            </div>

            <div>
              <label htmlFor="email" className="block text-gray-300 mb-2">
                Your Email
              </label>
              <input
                type="email"
                id="email"
                name="reply_to"
                required
                className="w-full bg-gray-800 border border-gray-700 rounded-lg p-3 text-white focus:outline-none focus:border-orange-500 transition-colors"
              />
            </div>

            <div>
              <label htmlFor="subject" className="block text-gray-300 mb-2">
                Subject
              </label>
              <input
                type="text"
                id="subject"
                name="subject"
                className="w-full bg-gray-800 border border-gray-700 rounded-lg p-3 text-white focus:outline-none focus:border-orange-500 transition-colors"
              />
            </div>

            <div>
              <label htmlFor="message" className="block text-gray-300 mb-2">
                Message
              </label>
              <textarea
                id="message"
                name="message"
                rows={5}
                required
                className="w-full bg-gray-800 border border-gray-700 rounded-lg p-3 text-white focus:outline-none focus:border-orange-500 transition-colors"
              ></textarea>
            </div>

            <button
              type="submit"
              className="mt-4 bg-orange-600 hover:bg-orange-500 text-white font-bold py-3 px-8 rounded-lg transition-colors shadow-[0_0_15px_rgba(255,119,0,0.3)] hover:shadow-[0_0_20px_rgba(255,119,0,0.6)]"
            >
              Send
            </button>
          </form>
        </section>

        <section className="md:w-1/3 flex flex-col gap-8">
          <div className="bg-gray-900/60 p-8 rounded-2xl border border-gray-800 shadow-xl backdrop-blur-sm">
            <h2 className="text-2xl font-bold mb-6 text-orange-400">
              Reach Me
            </h2>
            <ul className="space-y-6">
              <li className="flex items-center gap-4 text-gray-300">
                <i className="fas fa-envelope text-xl text-orange-500 w-6 text-center"></i>
                <span>nirmanaherath123@gmail.com</span>
              </li>
              <li className="flex items-center gap-4 text-gray-300">
                <i className="fas fa-phone text-xl text-orange-500 w-6 text-center"></i>
                <span>+94 77 600 8932</span>
              </li>
              <li className="flex items-center gap-4 text-gray-300">
                <i className="fas fa-map-marker-alt text-xl text-orange-500 w-6 text-center"></i>
                <span>Colombo, Sri Lanka</span>
              </li>
            </ul>
          </div>

          <div className="bg-gray-900/60 p-8 rounded-2xl border border-gray-800 shadow-xl backdrop-blur-sm flex justify-center gap-6">
            <a
              href="https://github.com/niRmana11"
              target="_blank"
              rel="noreferrer"
              className="hover:-translate-y-2 transition-transform"
            >
              <img
                src="/assets/icons/github.png"
                alt="github"
                className="w-20"
              />
            </a>
            <a
              href="https://www.linkedin.com/in/nirmana-herath-459248292/"
              target="_blank"
              rel="noreferrer"
              className="hover:-translate-y-2 transition-transform"
            >
              <img
                src="/assets/icons/linkedin.png"
                alt="linkedin"
                className="w-20"
              />
            </a>
          </div>
        </section>
      </div>
    </div>
  );
}
