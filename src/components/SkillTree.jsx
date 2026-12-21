import { ShieldCheck, Sparkles } from "lucide-react";
import { certifications } from "../data/certificates";
import { skillCategories } from "../data/skills";

const CARD_ACCENTS = {
  cyan: "border-cyan-400/35 hover:border-cyan-300/60",
  violet: "border-violet-400/25 hover:border-violet-300/50",
  gold: "border-amber-400/25 hover:border-amber-300/50",
  emerald: "border-emerald-400/25 hover:border-emerald-300/50",
  amber: "border-orange-400/25 hover:border-orange-300/50",
};

const PILL_ACCENTS = {
  cyan: "border-cyan-400/30 bg-cyan-950/50 text-cyan-100",
  violet: "border-violet-400/25 bg-violet-950/55 text-violet-100",
  gold: "border-amber-400/25 bg-amber-950/40 text-amber-100",
  emerald: "border-emerald-400/25 bg-emerald-950/40 text-emerald-100",
  amber: "border-orange-400/25 bg-orange-950/40 text-orange-100",
};

export default function SkillTree({ onOpenVault }) {
  return (
    <section id="skills" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Header */}
        <div className="mb-12 text-center">
          <p className="font-mono-code text-xs uppercase tracking-[0.22em] text-cyan-300">
            Arcane Skill Tree
          </p>
          <h2 className="font-display mt-2 text-3xl font-bold text-amber-100 sm:text-4xl">
            Technical Arsenal &amp; Certifications
          </h2>
        </div>

        {/* Skill Cards */}
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {skillCategories.map((cat) => (
            <article
              key={cat.id}
              className={`rpg-panel rpg-panel-hover rounded-2xl p-6 ${
                CARD_ACCENTS[cat.accent]
              } ${cat.featured ? "sm:col-span-2 lg:col-span-2" : ""}`}
            >
              <div className="mb-4 flex items-center justify-between gap-2">
                <div>
                  <span className="font-mono-code text-[11px] uppercase tracking-wider text-slate-400">
                    {cat.subtitle}
                  </span>
                  <h3 className="font-display mt-0.5 text-lg font-bold text-amber-200">
                    {cat.title}
                  </h3>
                </div>
                {cat.featured && (
                  <span className="font-mono-code inline-flex items-center gap-1 rounded-full border border-cyan-300/40 bg-cyan-500/15 px-2.5 py-1 text-[11px] font-semibold text-cyan-200">
                    <Sparkles className="h-3 w-3" />
                    Core Direction
                  </span>
                )}
              </div>

              <div className="flex flex-wrap gap-2">
                {cat.skills.map((skill) => (
                  <span
                    key={skill}
                    className={`font-mono-code rounded-lg border px-3 py-1.5 text-xs font-medium transition-transform duration-200 hover:scale-105 ${
                      PILL_ACCENTS[cat.accent]
                    }`}
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>

        {/* Certifications Strip + Cloud Vault Button */}
        <div className="rpg-panel mt-8 rounded-2xl border-amber-300/30 p-6">
          <div className="flex flex-col justify-between gap-5 md:flex-row md:items-center">
            <div>
              <div className="flex items-center gap-2">
                <ShieldCheck className="h-5 w-5 text-amber-300" />
                <h3 className="font-display text-lg font-bold text-amber-200">
                  Certifications &amp; Cloud Badges
                </h3>
              </div>
              <div className="mt-3 flex flex-wrap gap-2">
                {certifications.map((cert) => (
                  <span
                    key={cert.id}
                    className="rounded-lg border border-white/10 bg-white/[0.04] px-3 py-1.5 text-xs text-slate-200"
                  >
                    <strong className="text-amber-200">{cert.year}</strong>:{" "}
                    {cert.title}{" "}
                    <span className="text-slate-400">({cert.issuer})</span>
                  </span>
                ))}
              </div>
            </div>

            <button
              type="button"
              onClick={onOpenVault}
              className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl border border-amber-300/50 bg-amber-400/15 px-4 py-3 text-xs font-bold text-amber-200 transition hover:bg-amber-400/25 cursor-pointer"
            >
              <img
                src="./assets/icons/easter-egg.webp"
                alt=""
                width="22"
                height="22"
                loading="lazy"
                className="h-5 w-5 object-contain"
              />
              Open AWS Badge Vault
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
