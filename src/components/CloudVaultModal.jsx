import { useEffect } from "react";
import { ExternalLink, Shield, Sparkles, X } from "lucide-react";
import { awsBadges, certifications } from "../data/certificates";

export default function CloudVaultModal({ isOpen, onClose }) {
  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKey);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#060312]/85 p-4 backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      aria-labelledby="vault-modal-title"
      onClick={onClose}
    >
      <div
        className="rpg-panel relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-3xl border-amber-300/40 p-6 sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute top-4 right-4 flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-white/5 text-slate-300 transition hover:border-amber-300/50 hover:text-amber-200 cursor-pointer"
          aria-label="Close Cloud Vault"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="mb-6 flex items-center gap-3 pr-10">
          <span className="flex h-12 w-12 items-center justify-center rounded-2xl border border-amber-300/40 bg-amber-500/15">
            <img
              src="./assets/icons/easter-egg.webp"
              alt=""
              width="32"
              height="32"
              className="h-8 w-8 object-contain"
            />
          </span>
          <div>
            <p className="font-mono-code flex items-center gap-1.5 text-xs uppercase tracking-widest text-amber-300">
              <Sparkles className="h-3.5 w-3.5" />
              Secret Relic Unlocked
            </p>
            <h2
              id="vault-modal-title"
              className="font-display text-2xl font-bold text-white"
            >
              Cloud &amp; Certifications Vault
            </h2>
          </div>
        </div>

        {/* AWS Credly Badges */}
        <h3 className="font-mono-code mb-3 text-xs uppercase tracking-wider text-cyan-300">
          Verified AWS Educate Badges (Click to Verify on Credly)
        </h3>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          {awsBadges.map((badge) => (
            <a
              key={badge.id}
              href={badge.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col items-center rounded-2xl border border-violet-400/25 bg-white/[0.03] p-4 text-center transition duration-200 hover:-translate-y-1 hover:border-amber-300/60 hover:shadow-[0_0_24px_rgba(246,196,83,0.2)]"
            >
              <img
                src={badge.image}
                alt={badge.title}
                width="160"
                height="160"
                loading="lazy"
                decoding="async"
                className="h-32 w-32 object-contain transition-transform duration-200 group-hover:scale-105"
              />
              <p className="mt-3 text-xs font-semibold text-slate-100">
                {badge.title}
              </p>
              <span className="mt-1 inline-flex items-center gap-1 text-[11px] text-amber-300">
                Credly <ExternalLink className="h-3 w-3" />
              </span>
            </a>
          ))}
        </div>

        {/* All Certifications */}
        <h3 className="font-mono-code mt-7 mb-3 text-xs uppercase tracking-wider text-cyan-300">
          Certifications &amp; Learning Credentials
        </h3>
        <div className="grid gap-3 sm:grid-cols-2">
          {certifications.map((cert) => (
            <div
              key={cert.id}
              className="flex items-start gap-3 rounded-xl border border-white/10 bg-white/[0.03] p-3.5"
            >
              <Shield className="mt-0.5 h-4 w-4 shrink-0 text-amber-300" />
              <div className="min-w-0 flex-1">
                <p className="text-sm font-semibold text-slate-100">
                  {cert.title}
                </p>
                <p className="mt-0.5 text-xs text-slate-400">
                  {cert.issuer} • {cert.year}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
