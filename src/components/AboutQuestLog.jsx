import { Award, Briefcase, GraduationCap, ShieldCheck, Sparkles } from "lucide-react";
import { awardsList, educationList, experienceList } from "../data/experience";
import { profile } from "../data/profile";

const ACCENT_STYLES = {
  cyan: "border-cyan-400/30 bg-cyan-950/35 text-cyan-200",
  gold: "border-amber-400/35 bg-amber-950/30 text-amber-200",
  violet: "border-violet-400/30 bg-violet-950/40 text-violet-200",
  emerald: "border-emerald-400/30 bg-emerald-950/30 text-emerald-200",
};

export default function AboutQuestLog() {
  return (
    <section id="about" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Section Header */}
        <div className="mb-12 text-center">
          <p className="font-mono-code text-xs uppercase tracking-[0.22em] text-cyan-300">
            Character Sheet &amp; Quest Log
          </p>
          <h2 className="font-display mt-2 text-3xl font-bold text-amber-100 sm:text-4xl">
            About Me &amp; Journey
          </h2>
        </div>

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Left Column: Character Sheet */}
          <div className="space-y-6 lg:col-span-5">
            <article className="rpg-panel rounded-2xl p-6 sm:p-7">
              <div className="mb-4 flex items-center gap-3">
                <img
                  src="./assets/icons/wizard.webp"
                  alt=""
                  width="44"
                  height="44"
                  loading="lazy"
                  decoding="async"
                  className="h-11 w-11 rounded-xl border border-violet-400/30 bg-violet-950/60 p-1.5"
                />
                <div>
                  <h3 className="font-display text-lg font-bold text-amber-200">
                    Character Profile
                  </h3>
                  <p className="text-xs text-slate-400">{profile.location}</p>
                </div>
              </div>

              <div className="space-y-3.5 text-sm leading-relaxed text-slate-200/90">
                {profile.bio.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>

              {/* Character Stat Grid */}
              <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {profile.characterStats.map((stat) => (
                  <div
                    key={stat.label}
                    className={`rounded-xl border px-3.5 py-2.5 ${ACCENT_STYLES[stat.accent]}`}
                  >
                    <span className="font-mono-code block text-[10px] uppercase tracking-wider opacity-80">
                      {stat.label}
                    </span>
                    <span className="mt-0.5 block text-xs font-semibold text-white">
                      {stat.value}
                    </span>
                  </div>
                ))}
              </div>
            </article>

            {/* Honors & Awards */}
            <article className="rpg-panel rounded-2xl p-6">
              <div className="mb-4 flex items-center gap-2.5">
                <Award className="h-5 w-5 text-amber-300" />
                <h3 className="font-display text-base font-bold text-amber-200">
                  Achievements &amp; Honors
                </h3>
              </div>
              <ul className="space-y-3">
                {awardsList.map((award) => (
                  <li
                    key={award.id}
                    className="flex items-start justify-between gap-3 rounded-xl border border-white/10 bg-white/[0.03] px-3.5 py-2.5"
                  >
                    <div>
                      <p className="text-sm font-medium text-slate-100">
                        {award.title}
                      </p>
                      <p className="text-xs text-slate-400">{award.issuer}</p>
                    </div>
                    <span className="font-mono-code shrink-0 rounded-md bg-amber-400/15 px-2 py-0.5 text-xs text-amber-200">
                      {award.year}
                    </span>
                  </li>
                ))}
              </ul>
            </article>
          </div>

          {/* Right Column: Experience + Education Quest Log */}
          <div className="space-y-6 lg:col-span-7">
            {/* Industry Experience (SLT Internship Featured!) */}
            <article className="rpg-panel rounded-2xl border-amber-300/35 p-6 sm:p-7">
              <div className="mb-5 flex items-center justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <Briefcase className="h-5 w-5 text-amber-300" />
                  <h3 className="font-display text-lg font-bold text-amber-200">
                    Industry Experience
                  </h3>
                </div>
                <span className="font-mono-code inline-flex items-center gap-1 rounded-full border border-emerald-400/30 bg-emerald-500/10 px-2.5 py-0.5 text-[11px] text-emerald-300">
                  <ShieldCheck className="h-3.5 w-3.5" />
                  Verified Milestone
                </span>
              </div>

              <div className="space-y-5">
                {experienceList.map((exp) => (
                  <div
                    key={exp.id}
                    className="relative rounded-2xl border border-amber-400/25 bg-gradient-to-br from-amber-500/[0.07] via-violet-950/40 to-transparent p-5"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <div>
                        <h4 className="text-base font-bold text-white sm:text-lg">
                          {exp.role}
                        </h4>
                        <p className="text-sm font-semibold text-amber-300">
                          {exp.organization}
                        </p>
                      </div>
                      <span className="font-mono-code rounded-lg border border-amber-300/30 bg-amber-400/10 px-2.5 py-1 text-xs text-amber-200">
                        {exp.period}
                      </span>
                    </div>

                    <p className="mt-3 text-sm leading-relaxed text-slate-200/90">
                      {exp.summary}
                    </p>

                    <ul className="mt-3.5 space-y-2 text-sm text-slate-300">
                      {exp.highlights.map((item, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <Sparkles className="mt-1 h-3.5 w-3.5 shrink-0 text-cyan-300" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-4 flex flex-wrap gap-2">
                      {exp.tags.map((tag) => (
                        <span
                          key={tag}
                          className="font-mono-code rounded-md border border-violet-400/25 bg-violet-950/60 px-2.5 py-1 text-xs text-violet-200"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </article>

            {/* Education */}
            <article className="rpg-panel rounded-2xl p-6 sm:p-7">
              <div className="mb-5 flex items-center gap-2.5">
                <GraduationCap className="h-5 w-5 text-cyan-300" />
                <h3 className="font-display text-lg font-bold text-amber-200">
                  Education
                </h3>
              </div>

              <div className="space-y-4">
                {educationList.map((edu) => (
                  <div
                    key={edu.id}
                    className="rounded-xl border-l-4 border-violet-400 bg-white/[0.04] p-4"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <h4 className="text-sm font-bold text-white sm:text-base">
                        {edu.institution}
                      </h4>
                      <span className="font-mono-code text-xs text-cyan-300">
                        {edu.period}
                      </span>
                    </div>
                    <p className="mt-1 text-sm text-slate-200">{edu.degree}</p>
                    <p className="mt-1 text-xs font-medium text-amber-200/90">
                      {edu.meta}
                    </p>
                  </div>
                ))}
              </div>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
}
