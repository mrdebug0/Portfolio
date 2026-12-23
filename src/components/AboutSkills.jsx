import {
  BrainCircuit,
  Code2,
  Cpu,
  GraduationCap,
  LineChart,
  Server,
  Sparkles,
  Wrench,
} from 'lucide-react';
import { PROFILE, SKILL_CATEGORIES } from '../data/portfolioData';
import Tilt3DCard from './Tilt3DCard';

const CATEGORY_ICONS = {
  languages: Code2,
  'ml-ds': LineChart,
  'deep-learning': Cpu,
  genai: Sparkles,
  'backend-db': Server,
  'devops-tools': Wrench,
};

export default function AboutSkills() {
  return (
    <div className="mx-auto max-w-6xl space-y-20 px-4 py-16 sm:px-6 lg:px-8">
      {/* About & Education */}
      <section id="about" aria-labelledby="about-heading">
        <div className="flex flex-col gap-8 lg:grid lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-5">
            <span className="glass-panel inline-block rounded-full px-3.5 py-1 font-mono text-xs font-semibold uppercase tracking-widest text-[#FF6B5B]">
              01 / About Me
            </span>
            <h2
              id="about-heading"
              className="mt-3 font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl"
            >
              Intelligent automation built on solid engineering.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#F4EDE0]/80">
              I&apos;m a 4th-year Computer Science Engineering student based in{' '}
              <span className="font-semibold text-white">{PROFILE.location}</span>. My
              focus is building AI-powered software, multi-agent systems, and production
              Python pipelines that solve real-world problems cleanly.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
            <Tilt3DCard className="rounded-3xl p-6" intensity={6}>
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#FF6B5B] text-white shadow-md shadow-[#FF6B5B]/25">
                <GraduationCap className="h-5 w-5" aria-hidden="true" />
              </div>
              <h3 className="mt-4 font-display text-lg font-bold text-white">
                {PROFILE.degree}
              </h3>
              <p className="mt-1 font-mono text-xs font-semibold uppercase tracking-wider text-[#FF6B5B]">
                Expected Graduation: {PROFILE.graduation}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-[#F4EDE0]/75">
                Focused on Machine Learning, Deep Learning, Generative AI, Databases, and
                scalable backend engineering.
              </p>
            </Tilt3DCard>

            <Tilt3DCard className="rounded-3xl p-6" intensity={6}>
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#F4EDE0] text-[#14213D]">
                <BrainCircuit className="h-5 w-5" aria-hidden="true" />
              </div>
              <h3 className="mt-4 font-display text-lg font-bold text-white">
                Applied AI &amp; Multi-Agent Systems
              </h3>
              <p className="mt-1 font-mono text-xs font-semibold uppercase tracking-wider text-[#F4EDE0]/70">
                Python, LLMs, RAG &amp; FastAPI
              </p>
              <p className="mt-3 text-sm leading-relaxed text-[#F4EDE0]/75">
                Designing supervisor-worker agent graphs, RAG pipelines, and typed Python
                services backed by PostgreSQL &amp; Docker.
              </p>
            </Tilt3DCard>
          </div>
        </div>
      </section>

      {/* Technical Skills */}
      <section id="skills" aria-labelledby="skills-heading">
        <div className="flex flex-col justify-between gap-4 pb-4 sm:flex-row sm:items-end">
          <div>
            <span className="glass-panel inline-block rounded-full px-3.5 py-1 font-mono text-xs font-semibold uppercase tracking-widest text-[#FF6B5B]">
              02 / Technical Skills
            </span>
            <h2
              id="skills-heading"
              className="mt-3 font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl"
            >
              Tools &amp; Technologies
            </h2>
          </div>
          <p className="max-w-md text-sm text-[#F4EDE0]/75">
            Specialized in Python, Machine Learning, Deep Learning, Generative AI, and
            production backend tooling.
          </p>
        </div>

        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {SKILL_CATEGORIES.map((category) => {
            const Icon = CATEGORY_ICONS[category.id] || Code2;
            return (
              <Tilt3DCard
                key={category.id}
                className="rounded-3xl p-6"
                intensity={5}
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-white/10 text-[#FF6B5B]">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="font-display text-base font-bold text-white">
                    {category.title}
                  </h3>
                </div>

                <div className="mt-4 flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-lg bg-white/[0.08] px-2.5 py-1 font-mono text-xs font-medium text-[#F4EDE0]"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </Tilt3DCard>
            );
          })}
        </div>
      </section>
    </div>
  );
}
