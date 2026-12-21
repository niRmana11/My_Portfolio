import { useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import {
  Check,
  Copy,
  Github,
  Linkedin,
  Loader2,
  Mail,
  MapPin,
  Phone,
  Send,
} from "lucide-react";
import { profile } from "../data/profile";

export default function ContactGuild() {
  const formRef = useRef(null);
  const [status, setStatus] = useState("idle"); // idle | sending | success | error
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // Fallback ignored if clipboard blocked
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (status === "sending") return;
    setStatus("sending");

    try {
      await emailjs.sendForm(
        profile.emailJs.serviceId,
        profile.emailJs.templateId,
        formRef.current,
        { publicKey: profile.emailJs.publicKey }
      );
      setStatus("success");
      formRef.current.reset();
    } catch (err) {
      console.error("EmailJS send failed:", err);
      setStatus("error");
    }
  };

  return (
    <section id="contact" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Header (fixes old bug where Contact page said "About Me") */}
        <div className="mb-12 text-center">
          <p className="font-mono-code text-xs uppercase tracking-[0.22em] text-cyan-300">
            Guild Dispatch
          </p>
          <h2 className="font-display mt-2 text-3xl font-bold text-amber-100 sm:text-4xl">
            Contact Me
          </h2>
          <p className="mx-auto mt-2.5 max-w-xl text-sm text-slate-300">
            Looking for a Python AI Engineer or Software Developer? Send a message
            directly or connect via LinkedIn &amp; GitHub.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Contact Form */}
          <div className="rpg-panel rounded-2xl p-6 sm:p-8 lg:col-span-7">
            <h3 className="font-display mb-5 text-xl font-bold text-amber-200">
              Send a Message
            </h3>

            <form ref={formRef} onSubmit={handleSubmit} className="space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-1.5 block text-xs font-semibold text-slate-300"
                  >
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    name="from_name"
                    type="text"
                    required
                    placeholder="Alex Rivera"
                    className="w-full rounded-xl border border-violet-400/25 bg-[#0c0720]/90 px-4 py-2.5 text-sm text-white placeholder-slate-500 transition focus:border-amber-300 focus:outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-1.5 block text-xs font-semibold text-slate-300"
                  >
                    Your Email
                  </label>
                  <input
                    id="contact-email"
                    name="reply_to"
                    type="email"
                    required
                    placeholder="alex@company.com"
                    className="w-full rounded-xl border border-violet-400/25 bg-[#0c0720]/90 px-4 py-2.5 text-sm text-white placeholder-slate-500 transition focus:border-amber-300 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="mb-1.5 block text-xs font-semibold text-slate-300"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  placeholder="Python AI Developer Role / Collaboration"
                  className="w-full rounded-xl border border-violet-400/25 bg-[#0c0720]/90 px-4 py-2.5 text-sm text-white placeholder-slate-500 transition focus:border-amber-300 focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="mb-1.5 block text-xs font-semibold text-slate-300"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows="5"
                  required
                  placeholder="Tell me about the role, project, or idea..."
                  className="w-full resize-none rounded-xl border border-violet-400/25 bg-[#0c0720]/90 px-4 py-2.5 text-sm text-white placeholder-slate-500 transition focus:border-amber-300 focus:outline-none"
                />
              </div>

              {/* Inline Feedback Banner (no blocking alert()!) */}
              {status === "success" && (
                <div
                  role="status"
                  className="rounded-xl border border-emerald-400/40 bg-emerald-500/15 px-4 py-3 text-sm text-emerald-200"
                >
                  Your message has been delivered across the realm! I&apos;ll get
                  back to you soon.
                </div>
              )}
              {status === "error" && (
                <div
                  role="alert"
                  className="rounded-xl border border-rose-400/40 bg-rose-500/15 px-4 py-3 text-sm text-rose-200"
                >
                  The spell fizzled. Please try again or email me directly at{" "}
                  <a href={`mailto:${profile.email}`} className="underline">
                    {profile.email}
                  </a>
                  .
                </div>
              )}

              <button
                type="submit"
                disabled={status === "sending"}
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-fuchsia-600 px-6 py-3 text-sm font-bold text-white shadow-[0_0_20px_rgba(155,107,255,0.35)] transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto cursor-pointer"
              >
                {status === "sending" ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Sending Spell...
                  </>
                ) : (
                  <>
                    <Send className="h-4 w-4" />
                    Send Message
                  </>
                )}
              </button>
            </form>
          </div>

          {/* Direct Contact Info */}
          <div className="rpg-panel flex flex-col justify-between rounded-2xl p-6 sm:p-8 lg:col-span-5">
            <div>
              <div className="mb-5 flex items-center gap-3">
                <img
                  src="./assets/icons/magic-ball.webp"
                  alt=""
                  width="42"
                  height="42"
                  loading="lazy"
                  className="h-10 w-10 rounded-xl border border-violet-400/30 bg-violet-950/60 p-1.5"
                />
                <h3 className="font-display text-xl font-bold text-amber-200">
                  Reach Me Directly
                </h3>
              </div>

              <ul className="space-y-3.5 text-sm">
                <li className="flex items-center justify-between gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3">
                  <a
                    href={`mailto:${profile.email}`}
                    className="flex min-w-0 items-center gap-3 text-slate-200 hover:text-amber-200"
                  >
                    <Mail className="h-4 w-4 shrink-0 text-amber-300" />
                    <span className="truncate">{profile.email}</span>
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex shrink-0 items-center gap-1 rounded-lg border border-white/10 bg-white/5 px-2.5 py-1 text-xs text-slate-300 transition hover:border-amber-300/40 hover:text-amber-200 cursor-pointer"
                    aria-label="Copy email address"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-emerald-400" />
                        Copied
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        Copy
                      </>
                    )}
                  </button>
                </li>

                <li className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-slate-200">
                  <Phone className="h-4 w-4 shrink-0 text-amber-300" />
                  <a
                    href={`tel:${profile.phone.replace(/\s+/g, "")}`}
                    className="hover:text-amber-200"
                  >
                    {profile.phone}
                  </a>
                </li>

                <li className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-slate-200">
                  <MapPin className="h-4 w-4 shrink-0 text-amber-300" />
                  <span>{profile.location}</span>
                </li>
              </ul>
            </div>

            <div className="mt-7 border-t border-white/10 pt-5">
              <p className="font-mono-code mb-3 text-xs uppercase tracking-wider text-slate-400">
                Connect Across Guilds
              </p>
              <div className="grid grid-cols-2 gap-3">
                <a
                  href={profile.social.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-violet-400/30 bg-violet-950/60 px-4 py-3 text-sm font-semibold text-slate-100 transition hover:border-amber-300 hover:text-amber-200"
                >
                  <Github className="h-4 w-4 text-amber-300" />
                  GitHub
                </a>
                <a
                  href={profile.social.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-violet-400/30 bg-violet-950/60 px-4 py-3 text-sm font-semibold text-slate-100 transition hover:border-amber-300 hover:text-amber-200"
                >
                  <Linkedin className="h-4 w-4 text-amber-300" />
                  LinkedIn
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
