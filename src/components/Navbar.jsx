import { useEffect, useState } from "react";
import { Download, Menu, Sparkles, X } from "lucide-react";
import { profile } from "../data/profile";

const NAV_ITEMS = [
  { id: "realm", label: "Realm" },
  { id: "about", label: "Quest Log" },
  { id: "projects", label: "Projects" },
  { id: "skills", label: "Skill Tree" },
  { id: "contact", label: "Contact" },
];

export default function Navbar({ onOpenVault }) {
  const [activeId, setActiveId] = useState("realm");
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 24);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const sections = NAV_ITEMS.map((item) => document.getElementById(item.id)).filter(Boolean);
    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: "-35% 0px -50% 0px", threshold: [0.1, 0.25, 0.5] }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-[#0a0618]/88 border-b border-violet-400/20 shadow-[0_8px_30px_rgba(4,2,14,0.65)] backdrop-blur-md"
          : "bg-gradient-to-b from-[#0a0618]/85 via-[#0a0618]/40 to-transparent"
      }`}
    >
      <nav
        className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6"
        aria-label="Primary navigation"
      >
        {/* Brand Crest */}
        <a
          href="#realm"
          className="group flex items-center gap-2.5 text-slate-100 focus:outline-none"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-amber-300/40 bg-violet-950/80 shadow-[0_0_16px_rgba(246,196,83,0.2)] transition-transform duration-200 group-hover:scale-105">
            <img
              src="./favicon.svg"
              alt=""
              width="24"
              height="24"
              className="h-6 w-6"
            />
          </span>
          <div className="leading-tight">
            <span className="font-display block text-sm font-bold tracking-wider text-amber-200 sm:text-base">
              {profile.firstName}
            </span>
            <span className="font-mono-code block text-[10px] uppercase tracking-widest text-cyan-300/80">
              AI • SE Realm
            </span>
          </div>
        </a>

        {/* Desktop Links */}
        <ul className="hidden items-center gap-1 md:flex">
          {NAV_ITEMS.map((item) => {
            const isActive = activeId === item.id;
            return (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  className={`rounded-lg px-3.5 py-2 text-sm font-medium transition-colors ${
                    isActive
                      ? "bg-violet-500/20 text-amber-200 shadow-[inset_0_0_0_1px_rgba(246,196,83,0.35)]"
                      : "text-slate-300 hover:bg-white/5 hover:text-white"
                  }`}
                >
                  {item.label}
                </a>
              </li>
            );
          })}
        </ul>

        {/* Actions */}
        <div className="hidden items-center gap-2.5 md:flex">
          <button
            type="button"
            onClick={onOpenVault}
            className="inline-flex items-center gap-1.5 rounded-lg border border-violet-400/30 bg-violet-950/60 px-3 py-2 text-xs font-medium text-violet-200 transition hover:border-amber-300/50 hover:text-amber-200 cursor-pointer"
            title="Open Cloud & Certifications Vault"
          >
            <Sparkles className="h-3.5 w-3.5 text-amber-300" />
            Vault
          </button>
          <a
            href={profile.cvPath}
            download={profile.cvFilename}
            className="inline-flex items-center gap-1.5 rounded-lg bg-gradient-to-r from-amber-400 to-amber-500 px-3.5 py-2 text-xs font-semibold text-[#120b29] shadow-[0_0_18px_rgba(246,196,83,0.3)] transition hover:brightness-110"
          >
            <Download className="h-3.5 w-3.5" />
            Resume
          </a>
        </div>

        {/* Mobile Hamburger */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-violet-400/25 bg-violet-950/70 text-slate-200 md:hidden cursor-pointer"
          aria-expanded={mobileOpen}
          aria-label="Toggle navigation menu"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-b border-violet-400/20 bg-[#0d0720]/96 px-4 pb-5 pt-2 backdrop-blur-xl md:hidden">
          <ul className="space-y-1">
            {NAV_ITEMS.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  onClick={() => setMobileOpen(false)}
                  className={`block rounded-xl px-4 py-2.5 text-sm font-medium ${
                    activeId === item.id
                      ? "bg-violet-500/25 text-amber-200"
                      : "text-slate-300 hover:bg-white/5 hover:text-white"
                  }`}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="mt-3 flex gap-2.5 pt-2 border-t border-white/10">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenVault();
              }}
              className="flex flex-1 items-center justify-center gap-1.5 rounded-xl border border-violet-400/30 bg-violet-950/60 px-3 py-2.5 text-xs font-medium text-violet-200 cursor-pointer"
            >
              <Sparkles className="h-3.5 w-3.5 text-amber-300" />
              Cloud Vault
            </button>
            <a
              href={profile.cvPath}
              download={profile.cvFilename}
              className="flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-amber-400 to-amber-500 px-3 py-2.5 text-xs font-semibold text-[#120b29]"
            >
              <Download className="h-3.5 w-3.5" />
              Resume PDF
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
