import { EXPERIENCES } from '../data/portfolioData';
import Tilt3DCard from './Tilt3DCard';

export default function Experience() {
  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8"
    >
      <div className="grid gap-10 lg:grid-cols-12">
        {/* Left Title Column */}
        <div className="lg:col-span-4">
          <span className="glass-panel inline-block rounded-full px-3.5 py-1 font-mono text-xs font-semibold uppercase tracking-widest text-[#FF6B5B]">
            04 / Credentials
          </span>
          <h2
            id="experience-heading"
            className="mt-3 font-display text-3xl font-extrabold leading-tight tracking-tight text-white sm:text-4xl"
          >
            Certifications &amp; Virtual Experience
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-[#F4EDE0]/75">
            Verified industry simulations and academic internships building data
            analytics and security foundations.
          </p>
        </div>

        {/* Right Borderless 3D Glass Cards */}
        <div className="space-y-4 lg:col-span-8">
          {EXPERIENCES.map((exp) => (
            <Tilt3DCard key={exp.id} className="rounded-3xl p-6" intensity={4}>
              <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
                <div className="max-w-xl">
                  <h3 className="font-display text-lg font-bold text-white">
                    {exp.organization}
                  </h3>
                  <p className="mt-0.5 font-mono text-xs font-semibold uppercase tracking-wider text-[#FF6B5B]">
                    {exp.role}{' '}
                    <span className="font-normal text-[#F4EDE0]/60">
                      • {exp.location}
                    </span>
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-[#F4EDE0]/80">
                    {exp.description}
                  </p>
                </div>

                <div className="flex shrink-0 items-center gap-2 sm:flex-col sm:items-end">
                  <span className="font-mono text-xs font-semibold uppercase tracking-wider text-white">
                    {exp.period}
                  </span>
                  <span className="rounded-full bg-white/10 px-2.5 py-0.5 font-mono text-[11px] font-medium text-[#F4EDE0]/90">
                    {exp.type}
                  </span>
                </div>
              </div>
            </Tilt3DCard>
          ))}
        </div>
      </div>
    </section>
  );
}
