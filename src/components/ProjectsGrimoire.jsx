import { useState } from "react";
import {
  ChevronLeft,
  ChevronRight,
  Cpu,
  ExternalLink,
  Eye,
  Github,
  Sparkles,
} from "lucide-react";
import { PROJECT_CATEGORIES, projects } from "../data/projects";
import { profile } from "../data/profile";

function ProjectCard({ project, onInspect }) {
  const [slide, setSlide] = useState(0);
  const total = project.images.length;

  const prev = (e) => {
    e.stopPropagation();
    setSlide((s) => (s - 1 + total) % total);
  };

  const next = (e) => {
    e.stopPropagation();
    setSlide((s) => (s + 1) % total);
  };

  return (
    <article className="rpg-panel rpg-panel-hover flex flex-col overflow-hidden rounded-2xl">
      {/* Lightweight Lazy Carousel (No heavy Swiper bundle, zero CLS) */}
      <div className="group relative aspect-[16/10] w-full overflow-hidden bg-[#0c0720]">
        <img
          src={project.images[slide]}
          alt={`${project.title} screenshot ${slide + 1} of ${total}`}
          width="1280"
          height="800"
          loading="lazy"
          decoding="async"
          onClick={() => onInspect(project, slide)}
          className="h-full w-full cursor-pointer object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]"
        />

        {/* Quest Category Pill */}
        <span className="font-mono-code absolute top-3 left-3 rounded-full border border-violet-300/35 bg-[#0a0618]/85 px-2.5 py-1 text-[11px] font-medium text-amber-200 backdrop-blur-sm">
          {project.questRank}
        </span>

        {/* Slide Counter */}
        {total > 1 && (
          <>
            <span className="font-mono-code absolute top-3 right-3 rounded-full bg-[#0a0618]/80 px-2 py-0.5 text-[11px] text-slate-200">
              {slide + 1} / {total}
            </span>

            <button
              type="button"
              onClick={prev}
              aria-label={`Previous screenshot for ${project.title}`}
              className="absolute top-1/2 left-2.5 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-[#0a0618]/75 text-white opacity-90 transition hover:border-amber-300 hover:text-amber-300 cursor-pointer"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={next}
              aria-label={`Next screenshot for ${project.title}`}
              className="absolute top-1/2 right-2.5 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-[#0a0618]/75 text-white opacity-90 transition hover:border-amber-300 hover:text-amber-300 cursor-pointer"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </>
        )}
      </div>

      {/* Card Body */}
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <h3 className="font-display text-lg font-bold text-amber-200">
          {project.title}
        </h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-300">
          {project.shortDescription}
        </p>

        {/* Tech Pills */}
        <div className="mt-4 flex flex-wrap gap-1.5">
          {project.tech.slice(0, 5).map((t) => (
            <span
              key={t}
              className="font-mono-code rounded-md border border-violet-400/20 bg-violet-950/60 px-2 py-0.5 text-[11px] text-violet-200"
            >
              {t}
            </span>
          ))}
          {project.tech.length > 5 && (
            <span className="font-mono-code rounded-md bg-white/5 px-2 py-0.5 text-[11px] text-slate-400">
              +{project.tech.length - 5}
            </span>
          )}
        </div>

        {/* Actions */}
        <div className="mt-5 flex items-center gap-2.5 border-t border-white/10 pt-4">
          <button
            type="button"
            onClick={() => onInspect(project, slide)}
            className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-violet-600 to-fuchsia-600 px-4 py-2.5 text-xs font-semibold text-white shadow-[0_0_16px_rgba(155,107,255,0.3)] transition hover:brightness-110 cursor-pointer"
          >
            <Eye className="h-3.5 w-3.5" />
            Inspect Project
          </button>
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-amber-300/35 bg-[#120b29] px-3.5 py-2.5 text-xs font-semibold text-amber-200 transition hover:border-amber-300 hover:bg-amber-400/10"
            aria-label={`View ${project.title} on GitHub`}
          >
            <Github className="h-3.5 w-3.5" />
            Code
          </a>
        </div>
      </div>
    </article>
  );
}

export default function ProjectsGrimoire({ onSelectProject }) {
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredProjects =
    activeCategory === "All"
      ? projects
      : projects.filter((p) => p.category === activeCategory);

  const showAiSpotlight =
    activeCategory === "All" || activeCategory === "AI & Python";

  return (
    <section id="projects" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Header */}
        <div className="mb-10 flex flex-col items-center justify-between gap-5 text-center md:flex-row md:text-left">
          <div>
            <p className="font-mono-code text-xs uppercase tracking-[0.22em] text-cyan-300">
              Grimoire of Creations
            </p>
            <h2 className="font-display mt-2 text-3xl font-bold text-amber-100 sm:text-4xl">
              Featured Projects
            </h2>
          </div>

          {/* Filter Pills */}
          <div
            className="flex flex-wrap justify-center gap-2"
            role="tablist"
            aria-label="Filter projects by category"
          >
            {PROJECT_CATEGORIES.map((cat) => {
              const selected = activeCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActiveCategory(cat)}
                  className={`rounded-xl px-3.5 py-2 text-xs font-semibold transition cursor-pointer ${
                    selected
                      ? "bg-amber-400 text-[#120b29] shadow-[0_0_16px_rgba(246,196,83,0.35)]"
                      : "border border-violet-400/25 bg-violet-950/50 text-slate-300 hover:border-amber-300/40 hover:text-white"
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* Active Quest Banner: Python & AI Engineering */}
        {showAiSpotlight && (
          <div className="rpg-panel mb-8 rounded-2xl border-cyan-400/35 bg-gradient-to-r from-cyan-950/45 via-[#181036]/90 to-violet-950/45 p-6">
            <div className="flex flex-col justify-between gap-5 md:flex-row md:items-center">
              <div className="flex items-start gap-4">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-cyan-400/40 bg-cyan-500/15 text-cyan-300">
                  <Cpu className="h-6 w-6" />
                </span>
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono-code inline-flex items-center gap-1 rounded-full bg-cyan-400/15 px-2.5 py-0.5 text-[11px] font-semibold text-cyan-200">
                      <Sparkles className="h-3 w-3" />
                      Active Quest Line
                    </span>
                    <span className="font-mono-code text-xs text-amber-200/80">
                      Python • AI Engineering
                    </span>
                  </div>
                  <h3 className="font-display mt-1.5 text-lg font-bold text-white sm:text-xl">
                    Python AI Projects Showcase
                  </h3>
                  <p className="mt-1 max-w-2xl text-sm text-slate-300">
                    Currently forging new Python AI engineering projects. Ready to feature full project write-ups, live demos, and architecture diagrams right here as soon as details are added to{" "}
                    <code className="font-mono-code rounded bg-white/10 px-1.5 py-0.5 text-xs text-cyan-200">
                      Portfolio_Context
                    </code>
                    .
                  </p>
                </div>
              </div>

              <a
                href={profile.social.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl border border-cyan-300/45 bg-cyan-500/15 px-4 py-2.5 text-xs font-semibold text-cyan-100 transition hover:bg-cyan-400/25"
              >
                Follow AI Repos on GitHub
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        )}

        {/* Project Grid */}
        {filteredProjects.length > 0 ? (
          <div className="grid gap-6 md:grid-cols-2">
            {filteredProjects.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                onInspect={onSelectProject}
              />
            ))}
          </div>
        ) : (
          <div className="rpg-panel rounded-2xl p-8 text-center text-sm text-slate-300">
            Python AI project cards will appear right here as soon as you drop their details into{" "}
            <code className="font-mono-code rounded bg-white/10 px-1.5 py-0.5 text-cyan-200">
              Portfolio_Context
            </code>
            .
          </div>
        )}
      </div>
    </section>
  );
}
