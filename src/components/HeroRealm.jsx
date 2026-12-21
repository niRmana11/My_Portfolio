import { useState } from "react";
import {
  ArrowDown,
  Download,
  ExternalLink,
  Mail,
  Moon,
  Sparkles,
  Sunrise,
} from "lucide-react";
import { profile } from "../data/profile";

const REALM_PORTALS = [
  {
    id: "about",
    label: "About & SLT",
    href: "#about",
    icon: "./assets/icons/wizard.webp",
    position: "top-[8%] right-[6%]",
    floatClass: "animate-float-soft",
  },
  {
    id: "projects",
    label: "Projects",
    href: "#projects",
    icon: "./assets/icons/book.webp",
    position: "top-[16%] left-[6%]",
    floatClass: "animate-float-delayed",
  },
  {
    id: "resume",
    label: "My Resume",
    href: profile.cvPath,
    download: profile.cvFilename,
    icon: "./assets/icons/letter.webp",
    position: "top-[42%] left-1/2 -translate-x-1/2",
    floatClass: "animate-float-slow",
  },
  {
    id: "skills",
    label: "Skill Tree",
    href: "#skills",
    icon: "./assets/icons/potion.webp",
    position: "bottom-[16%] left-[24%] sm:left-[22%]",
    floatClass: "animate-float-soft",
  },
  {
    id: "contact",
    label: "Contact",
    href: "#contact",
    icon: "./assets/icons/magic-ball.webp",
    position: "bottom-[14%] right-[8%]",
    floatClass: "animate-float-delayed",
  },
];

export default function HeroRealm({ onOpenVault }) {
  const [scene, setScene] = useState("castle");

  const bgUrl =
    scene === "castle"
      ? "./assets/img/homeBackground.webp"
      : "./assets/img/LandingPageBackground.webp";

  return (
    <section
      id="realm"
      className="relative flex min-h-screen flex-col justify-center overflow-hidden pt-24 pb-14"
    >
      {/* Full-bleed pixel-art fantasy backdrop */}
      <div className="pointer-events-none absolute inset-0 z-0">
        <img
          src={bgUrl}
          alt=""
          width="1920"
          height="1080"
          fetchPriority="high"
          decoding="async"
          className="h-full w-full object-cover object-center transition-opacity duration-500"
        />
        {/* Layered readability scrims preserving moonlit atmosphere */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#0a0618]/92 via-[#0a0618]/72 to-[#0a0618]/45" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0a0618] via-transparent to-[#0a0618]/55" />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-6xl px-4 sm:px-6">
        <div className="grid items-center gap-10 lg:grid-cols-12">
          {/* Left: Recruiter-ready Fantasy Hero Intro */}
          <div className="lg:col-span-7">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-cyan-400/35 bg-[#0e0924]/80 px-3.5 py-1.5 text-xs font-medium text-cyan-200 backdrop-blur-md">
              <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_8px_#34d399]" />
              <span>{profile.availability}</span>
            </div>

            <p className="font-mono-code mb-2 text-xs uppercase tracking-[0.22em] text-amber-300/90 sm:text-sm">
              Welcome to the Magical Realm
            </p>

            <h1 className="font-display text-4xl font-extrabold tracking-tight text-white drop-shadow-[0_4px_24px_rgba(155,107,255,0.45)] sm:text-5xl lg:text-6xl">
              <span className="bg-gradient-to-r from-amber-200 via-amber-300 to-violet-200 bg-clip-text text-transparent">
                {profile.firstName}
              </span>{" "}
              {profile.lastName}
            </h1>

            <p className="mt-3 text-lg font-semibold text-cyan-200 sm:text-xl">
              {profile.roleHeadline}
            </p>

            <p className="mt-4 max-w-xl text-sm leading-relaxed text-slate-200/90 sm:text-base">
              SLIIT Software Engineering undergraduate &amp; former{" "}
              <span className="font-semibold text-amber-200">
                Sri Lanka Telecom SE Intern
              </span>
              . Crafting intelligent{" "}
              <span className="font-semibold text-cyan-300">Python &amp; AI</span>{" "}
              systems today, guided by a long-term dream of building interactive
              gaming worlds.
            </p>

            {/* Primary CTAs */}
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-amber-400 to-amber-500 px-5 py-3 text-sm font-bold text-[#120b29] shadow-[0_0_24px_rgba(246,196,83,0.35)] transition hover:-translate-y-0.5 hover:brightness-110"
              >
                Explore Quests
                <ArrowDown className="h-4 w-4" />
              </a>

              <a
                href={profile.cvPath}
                download={profile.cvFilename}
                className="inline-flex items-center gap-2 rounded-xl border border-violet-300/35 bg-[#140d30]/80 px-5 py-3 text-sm font-semibold text-slate-100 backdrop-blur-md transition hover:-translate-y-0.5 hover:border-amber-300/60 hover:text-amber-200"
              >
                <Download className="h-4 w-4 text-amber-300" />
                Download CV
              </a>

              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-sm font-medium text-slate-200 backdrop-blur-md transition hover:border-cyan-300/50 hover:text-cyan-200"
              >
                <Mail className="h-4 w-4 text-cyan-300" />
                Contact
              </a>
            </div>

            {/* Quick Social + Scene Switcher */}
            <div className="mt-6 flex flex-wrap items-center gap-4 text-xs text-slate-300">
              <a
                href={profile.social.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-[#120b29]/70 px-3 py-1.5 transition hover:border-amber-300/50 hover:text-amber-200"
              >
                GitHub
                <ExternalLink className="h-3 w-3 opacity-70" />
              </a>
              <a
                href={profile.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-[#120b29]/70 px-3 py-1.5 transition hover:border-amber-300/50 hover:text-amber-200"
              >
                LinkedIn
                <ExternalLink className="h-3 w-3 opacity-70" />
              </a>
              <button
                type="button"
                onClick={() =>
                  setScene((prev) => (prev === "castle" ? "twilight" : "castle"))
                }
                className="inline-flex items-center gap-1.5 rounded-lg border border-violet-400/25 bg-violet-950/60 px-3 py-1.5 text-violet-200 transition hover:border-amber-300/50 hover:text-amber-200 cursor-pointer"
                title="Switch Realm Backdrop"
              >
                {scene === "castle" ? (
                  <>
                    <Sunrise className="h-3.5 w-3.5 text-amber-300" />
                    Twilight Peak
                  </>
                ) : (
                  <>
                    <Moon className="h-3.5 w-3.5 text-cyan-300" />
                    Moonlit Castle
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Right: Interactive Moonlit Realm Portal Map (Desktop & Mobile Friendly!) */}
          <div className="lg:col-span-5">
            <div className="rpg-panel relative overflow-hidden rounded-3xl p-4 sm:p-5">
              <div className="mb-3 flex items-center justify-between">
                <div>
                  <h2 className="font-display text-sm font-bold tracking-wider text-amber-200 uppercase">
                    Realm Portal Map
                  </h2>
                  <p className="text-xs text-slate-400">
                    Click a magical relic to fast-travel, and spot the hidden egg!
                  </p>
                </div>
                <span className="font-mono-code rounded-md border border-cyan-400/30 bg-cyan-950/50 px-2 py-0.5 text-[10px] text-cyan-300">
                  LVL 2026
                </span>
              </div>

              {/* Interactive Map Canvas */}
              <div className="relative h-72 w-full overflow-hidden rounded-2xl border border-violet-400/25 sm:h-80">
                <img
                  src="./assets/img/homeBackground.webp"
                  alt="Moonlit fantasy castle realm map"
                  width="1920"
                  height="1080"
                  decoding="async"
                  className="h-full w-full object-cover object-center"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0a0618]/65 via-transparent to-[#0a0618]/25" />

                {/* Floating Portal Relics with ALWAYS-VISIBLE Crisp Labels */}
                {REALM_PORTALS.map((portal) => (
                  <div key={portal.id} className={`absolute ${portal.position}`}>
                    <a
                      href={portal.href}
                      download={portal.download || undefined}
                      className={`group ${portal.floatClass} flex flex-col items-center focus:outline-none`}
                    >
                      <span className="flex h-12 w-12 items-center justify-center rounded-2xl border border-amber-200/30 bg-[#120b29]/75 p-2 shadow-[0_6px_18px_rgba(0,0,0,0.55)] backdrop-blur-sm transition-transform duration-200 group-hover:scale-110 group-hover:border-amber-300 sm:h-14 sm:w-14">
                        <img
                          src={portal.icon}
                          alt={portal.label}
                          width="48"
                          height="48"
                          className="h-full w-full object-contain"
                        />
                      </span>
                      <span className="mt-1.5 rounded-full border border-white/15 bg-[#0a0618]/88 px-2.5 py-0.5 text-[11px] font-semibold whitespace-nowrap text-amber-100 shadow-md transition-colors group-hover:border-amber-300/60 group-hover:text-amber-300">
                        {portal.label}
                      </span>
                    </a>
                  </div>
                ))}

                {/* Secret Cloud Easter Egg Relic */}
                <button
                  type="button"
                  onClick={onOpenVault}
                  className="group absolute bottom-3 left-3 flex items-center gap-1.5 rounded-full border border-amber-300/35 bg-[#0a0618]/80 px-2 py-1.5 transition duration-300 hover:scale-110 hover:border-amber-300 hover:shadow-[0_0_18px_rgba(246,196,83,0.6)] cursor-pointer"
                  title="Secret Easter Egg: Open Cloud & Certifications Vault"
                  aria-label="Open Secret Cloud and Certifications Vault"
                >
                  <img
                    src="./assets/icons/easter-egg.webp"
                    alt=""
                    width="28"
                    height="28"
                    className="h-6 w-6 object-contain transition-transform duration-300 group-hover:rotate-12"
                  />
                  <Sparkles className="h-3.5 w-3.5 text-amber-300 opacity-80 group-hover:opacity-100" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
