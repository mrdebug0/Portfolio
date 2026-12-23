import { ArrowRight, Github, Linkedin, Mail, MapPin, Sparkles } from 'lucide-react';
import { HIGHLIGHTS, PROFILE } from '../data/portfolioData';
import Tilt3DCard from './Tilt3DCard';

export default function Hero() {
  return (
    <section id="top" className="relative pb-12 pt-4 sm:pb-16 sm:pt-8">
      <div className="mx-auto flex min-h-[calc(100svh-6rem)] max-w-6xl flex-col justify-between px-4 sm:px-6 lg:px-8">
        {/* Main Split Row */}
        <div className="my-auto grid items-center gap-10 py-6 lg:grid-cols-12 lg:gap-12">
          {/* Left: Commanding Headline + Summary */}
          <div className="lg:col-span-7">
            <div className="glass-panel inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-medium text-[#F4EDE0]">
              <Sparkles className="h-3.5 w-3.5 text-[#FF6B5B]" aria-hidden="true" />
              <span>{PROFILE.availability}</span>
            </div>

            <h1 className="mt-6 font-display text-4xl font-extrabold leading-[1.04] tracking-tight text-white sm:text-5xl lg:text-6xl">
              AI systems that feel
              <br />
              <span className="text-[#F4EDE0]">autonomous, fast &amp; reliable.</span>
            </h1>

            <p className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-xs uppercase tracking-wider text-[#F4EDE0]/80">
              <span className="font-semibold text-white">{PROFILE.name}</span>
              <span>•</span>
              <span>{PROFILE.degree}</span>
              <span>•</span>
              <span className="inline-flex items-center gap-1">
                <MapPin className="h-3.5 w-3.5 text-[#FF6B5B]" aria-hidden="true" />
                {PROFILE.location}
              </span>
            </p>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-[#F4EDE0]/85 sm:text-lg">
              {PROFILE.summary}
            </p>

            {/* Primary CTAs */}
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-full bg-[#FF6B5B] px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-[#FF6B5B]/30 transition hover:bg-[#ff5745] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6B5B]"
              >
                Explore Projects
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href="#architecture"
                className="glass-panel inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/15 focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                AI Blueprint
              </a>
            </div>
          </div>

          {/* Right: 3D Interactive Frosted-Glass Portrait Card */}
          <div className="lg:col-span-5">
            <Tilt3DCard className="rounded-3xl p-6" intensity={8}>
              <div className="flex items-center gap-4" style={{ transform: 'translateZ(20px)' }}>
                <div className="h-24 w-24 shrink-0 overflow-hidden rounded-full shadow-lg ring-2 ring-[#FF6B5B]/70 sm:h-28 sm:w-28">
                  <img
                    src={PROFILE.portraitImage}
                    alt={PROFILE.name}
                    className="h-full w-full object-cover object-top"
                  />
                </div>
                <div>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FF6B5B]/20 px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-[#FF6B5B]">
                    Open to Work
                  </span>
                  <h2 className="mt-1.5 font-display text-xl font-bold text-white">
                    {PROFILE.name}
                  </h2>
                  <p className="text-xs text-[#F4EDE0]/75">{PROFILE.role}</p>
                </div>
              </div>

              <div
                className="mt-6 grid grid-cols-2 gap-3"
                style={{ transform: 'translateZ(14px)' }}
              >
                <div className="rounded-2xl bg-white/[0.07] p-3.5">
                  <p className="font-mono text-[10px] uppercase tracking-wider text-[#F4EDE0]/65">
                    Graduation
                  </p>
                  <p className="mt-1 font-display text-base font-bold text-white">
                    {PROFILE.graduation}
                  </p>
                </div>
                <div className="rounded-2xl bg-white/[0.07] p-3.5">
                  <p className="font-mono text-[10px] uppercase tracking-wider text-[#F4EDE0]/65">
                    Core Stack
                  </p>
                  <p className="mt-1 font-display text-base font-bold text-white">
                    Python + GenAI
                  </p>
                </div>
              </div>

              <div
                className="mt-4 flex items-center justify-between gap-3 rounded-2xl bg-white/[0.07] px-4 py-3"
                style={{ transform: 'translateZ(10px)' }}
              >
                <span className="font-mono text-xs text-[#F4EDE0]/85">Connect</span>
                <div className="flex items-center gap-2">
                  <a
                    href={PROFILE.github}
                    target="_blank"
                    rel="noreferrer"
                    aria-label="GitHub"
                    className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-[#FF6B5B]"
                  >
                    <Github className="h-4 w-4" />
                  </a>
                  <a
                    href={PROFILE.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    aria-label="LinkedIn"
                    className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-[#FF6B5B]"
                  >
                    <Linkedin className="h-4 w-4" />
                  </a>
                  <a
                    href={`mailto:${PROFILE.email}`}
                    aria-label="Email"
                    className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-[#FF6B5B]"
                  >
                    <Mail className="h-4 w-4" />
                  </a>
                </div>
              </div>
            </Tilt3DCard>
          </div>
        </div>

        {/* Bottom Glass Strip */}
        <div className="glass-panel mt-6 grid grid-cols-2 gap-4 rounded-2xl p-5 sm:grid-cols-4">
          {HIGHLIGHTS.map((item) => (
            <div key={item.label} className="space-y-1">
              <p className="font-mono text-[11px] uppercase tracking-wider text-[#FF6B5B]">
                {item.label}
              </p>
              <p className="font-display text-base font-bold text-white sm:text-lg">
                {item.value}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
