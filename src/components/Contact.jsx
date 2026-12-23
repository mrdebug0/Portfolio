import { useState } from 'react';
import { Check, Copy, Github, Linkedin, Mail, MapPin, Phone, Send } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const [formState, setFormState] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback if clipboard API is unavailable
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Portfolio Inquiry from ${formState.name}`);
    const body = encodeURIComponent(
      `Name: ${formState.name}\nEmail: ${formState.email}\n\n${formState.message}`
    );
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
    setSubmitted(true);
    setFormState({ name: '', email: '', message: '' });
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8"
    >
      <div className="grid gap-10 lg:grid-cols-12">
        {/* Left Column: Direct Info */}
        <div className="lg:col-span-5">
          <span className="glass-panel inline-block rounded-full px-3.5 py-1 font-mono text-xs font-semibold uppercase tracking-widest text-[#FF6B5B]">
            04 / Get In Touch
          </span>
          <h2
            id="contact-heading"
            className="mt-3 font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl"
          >
            Let&apos;s build something great together.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#F4EDE0]/80">
            I&apos;m actively seeking software engineering internships, full-stack
            opportunities, and collaborative AI/web projects. Feel free to reach out!
          </p>

          <div className="mt-8 space-y-3">
            <div className="glass-panel flex items-center justify-between gap-3 rounded-2xl p-4">
              <div className="flex items-center gap-3 overflow-hidden">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#FF6B5B] text-white">
                  <Mail className="h-4 w-4" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <p className="font-mono text-[11px] uppercase tracking-wider text-[#F4EDE0]/60">
                    Email
                  </p>
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="block truncate text-sm font-semibold text-white hover:text-[#FF6B5B]"
                  >
                    {PROFILE.email}
                  </a>
                </div>
              </div>
              <button
                type="button"
                onClick={handleCopyEmail}
                aria-label="Copy email address"
                className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-white/10 px-3 py-1.5 font-mono text-xs font-medium text-white transition hover:bg-[#FF6B5B]"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5" />
                    Copied
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    Copy
                  </>
                )}
              </button>
            </div>

            <div className="glass-panel flex items-center gap-3 rounded-2xl p-4">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/10 text-[#FF6B5B]">
                <Phone className="h-4 w-4" aria-hidden="true" />
              </div>
              <div>
                <p className="font-mono text-[11px] uppercase tracking-wider text-[#F4EDE0]/60">
                  Phone
                </p>
                <a
                  href={`tel:${PROFILE.phone}`}
                  className="text-sm font-semibold text-white hover:text-[#FF6B5B]"
                >
                  {PROFILE.phone}
                </a>
              </div>
            </div>

            <div className="glass-panel flex items-center gap-3 rounded-2xl p-4">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/10 text-[#F4EDE0]">
                <MapPin className="h-4 w-4" aria-hidden="true" />
              </div>
              <div>
                <p className="font-mono text-[11px] uppercase tracking-wider text-[#F4EDE0]/60">
                  Location
                </p>
                <p className="text-sm font-semibold text-white">{PROFILE.location}</p>
              </div>
            </div>
          </div>

          <div className="mt-6 flex items-center gap-3">
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noreferrer"
              className="glass-panel inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold text-white transition hover:bg-[#FF6B5B]"
            >
              <Github className="h-4 w-4" aria-hidden="true" />
              GitHub
            </a>
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noreferrer"
              className="glass-panel inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold text-white transition hover:bg-[#FF6B5B]"
            >
              <Linkedin className="h-4 w-4" aria-hidden="true" />
              LinkedIn
            </a>
          </div>
        </div>

        {/* Right Column: Borderless Glass Form */}
        <div className="lg:col-span-7">
          <form onSubmit={handleSubmit} className="glass-panel rounded-3xl p-6 sm:p-8">
            <h3 className="font-display text-xl font-bold text-white">
              Send a Message
            </h3>
            <p className="mt-1 text-sm text-[#F4EDE0]/75">
              Fill out the form below to open a pre-filled email draft directly.
            </p>

            <div className="mt-6 space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block font-mono text-xs font-medium uppercase tracking-wider text-[#F4EDE0]/85"
                  >
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={formState.name}
                    onChange={(e) =>
                      setFormState((s) => ({ ...s, name: e.target.value }))
                    }
                    placeholder="John Doe"
                    className="mt-1.5 w-full rounded-xl bg-white/10 px-3.5 py-2.5 text-sm text-white placeholder-[#F4EDE0]/40 outline-none transition focus:bg-white/15 focus:ring-2 focus:ring-[#FF6B5B]"
                  />
                </div>
                <div>
                  <label
                    htmlFor="contact-email"
                    className="block font-mono text-xs font-medium uppercase tracking-wider text-[#F4EDE0]/85"
                  >
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={formState.email}
                    onChange={(e) =>
                      setFormState((s) => ({ ...s, email: e.target.value }))
                    }
                    placeholder="you@example.com"
                    className="mt-1.5 w-full rounded-xl bg-white/10 px-3.5 py-2.5 text-sm text-white placeholder-[#F4EDE0]/40 outline-none transition focus:bg-white/15 focus:ring-2 focus:ring-[#FF6B5B]"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block font-mono text-xs font-medium uppercase tracking-wider text-[#F4EDE0]/85"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  required
                  value={formState.message}
                  onChange={(e) =>
                    setFormState((s) => ({ ...s, message: e.target.value }))
                  }
                  placeholder="Tell me about the role, project, or opportunity..."
                  className="mt-1.5 w-full resize-none rounded-xl bg-white/10 px-3.5 py-2.5 text-sm text-white placeholder-[#F4EDE0]/40 outline-none transition focus:bg-white/15 focus:ring-2 focus:ring-[#FF6B5B]"
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 rounded-full bg-[#FF6B5B] px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-[#FF6B5B]/25 transition hover:bg-[#ff5745] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6B5B]"
                >
                  <Send className="h-4 w-4" aria-hidden="true" />
                  Send Message
                </button>

                {submitted && (
                  <p className="text-xs font-semibold text-emerald-300">
                    Email client opened! Looking forward to connecting.
                  </p>
                )}
              </div>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
