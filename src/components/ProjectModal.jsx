import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, Github, Sparkles, X } from "lucide-react";

export default function ProjectModal({ project, initialSlide = 0, onClose }) {
  const [slide, setSlide] = useState(initialSlide);

  useEffect(() => {
    setSlide(initialSlide);
  }, [project, initialSlide]);

  useEffect(() => {
    if (!project) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const total = project.images.length;
    const handleKey = (e) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight" && total > 1) {
        setSlide((s) => (s + 1) % total);
      }
      if (e.key === "ArrowLeft" && total > 1) {
        setSlide((s) => (s - 1 + total) % total);
      }
    };

    window.addEventListener("keydown", handleKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKey);
    };
  }, [project, onClose]);

  if (!project) return null;

  const total = project.images.length;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#060312]/88 p-4 backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      onClick={onClose}
    >
      <div
        className="rpg-panel relative max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-3xl border-violet-400/35 p-5 sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute top-4 right-4 z-10 flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-[#0a0618]/85 text-slate-200 transition hover:border-amber-300 hover:text-amber-200 cursor-pointer"
          aria-label="Close project details"
        >
          <X className="h-5 w-5" />
        </button>

        {/* Gallery */}
        <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#080416]">
          <img
            src={project.images[slide]}
            alt={`${project.title} view ${slide + 1} of ${total}`}
            width="1280"
            height="800"
            decoding="async"
            className="max-h-[440px] w-full object-contain"
          />

          {total > 1 && (
            <>
              <button
                type="button"
                onClick={() => setSlide((s) => (s - 1 + total) % total)}
                aria-label="Previous image"
                className="absolute top-1/2 left-3 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-[#0a0618]/85 text-white transition hover:border-amber-300 hover:text-amber-200 cursor-pointer"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={() => setSlide((s) => (s + 1) % total)}
                aria-label="Next image"
                className="absolute top-1/2 right-3 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-[#0a0618]/85 text-white transition hover:border-amber-300 hover:text-amber-200 cursor-pointer"
              >
                <ChevronRight className="h-5 w-5" />
              </button>

              {/* Thumbnail dots */}
              <div className="flex items-center justify-center gap-1.5 bg-[#0a0618]/90 py-2.5">
                {project.images.map((_, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setSlide(idx)}
                    aria-label={`Go to screenshot ${idx + 1}`}
                    className={`h-2 rounded-full transition-all cursor-pointer ${
                      idx === slide
                        ? "w-6 bg-amber-300"
                        : "w-2 bg-slate-600 hover:bg-slate-400"
                    }`}
                  />
                ))}
              </div>
            </>
          )}
        </div>

        {/* Details */}
        <div className="mt-6">
          <span className="font-mono-code rounded-full border border-cyan-400/30 bg-cyan-950/50 px-3 py-1 text-xs text-cyan-200">
            {project.questRank}
          </span>
          <h2
            id="project-modal-title"
            className="font-display mt-3 text-2xl font-bold text-amber-200 sm:text-3xl"
          >
            {project.title}
          </h2>
          <p className="mt-2.5 text-sm leading-relaxed text-slate-200 sm:text-base">
            {project.description}
          </p>

          {/* Feature Groups */}
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            {project.features.map((feat) => (
              <div
                key={feat.group}
                className="rounded-2xl border border-white/10 bg-white/[0.03] p-4"
              >
                <h3 className="font-display text-sm font-bold text-amber-300">
                  {feat.group}
                </h3>
                <ul className="mt-2.5 space-y-2 text-sm text-slate-300">
                  {feat.items.map((item, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <Sparkles className="mt-1 h-3.5 w-3.5 shrink-0 text-violet-300" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Tech Stack */}
          <div className="mt-6">
            <h3 className="font-mono-code mb-2.5 text-xs uppercase tracking-wider text-slate-400">
              Tech Stack
            </h3>
            <div className="flex flex-wrap gap-2">
              {project.tech.map((t) => (
                <span
                  key={t}
                  className="font-mono-code rounded-lg border border-violet-400/25 bg-violet-950/60 px-3 py-1 text-xs text-violet-100"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>

          {/* Action */}
          <div className="mt-7 flex flex-wrap justify-end gap-3 border-t border-white/10 pt-5">
            <button
              type="button"
              onClick={onClose}
              className="rounded-xl border border-white/15 px-4 py-2.5 text-xs font-semibold text-slate-300 transition hover:bg-white/5 cursor-pointer"
            >
              Close
            </button>
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-amber-400 to-amber-500 px-5 py-2.5 text-xs font-bold text-[#120b29] transition hover:brightness-110"
            >
              <Github className="h-4 w-4" />
              View Repository on GitHub
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
