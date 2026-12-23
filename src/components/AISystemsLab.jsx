import { useState } from 'react';
import { ArrowRight, Layers, Cpu, Sparkles } from 'lucide-react';
import { AI_ARCHITECTURE_PILLARS } from '../data/portfolioData';
import Tilt3DCard from './Tilt3DCard';

const PILLAR_ICONS = {
  'multi-agent': Cpu,
  'research-rag': Sparkles,
  'ai-backend': Layers,
};

export default function AISystemsLab() {
  const [activeId, setActiveId] = useState(AI_ARCHITECTURE_PILLARS[0].id);
  const activePillar =
    AI_ARCHITECTURE_PILLARS.find((p) => p.id === activeId) || AI_ARCHITECTURE_PILLARS[0];

  return (
    <section
      id="architecture"
      aria-labelledby="architecture-heading"
      className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8"
    >
      <div className="flex flex-col justify-between gap-4 pb-8 sm:flex-row sm:items-end">
        <div>
          <span className="glass-panel inline-block rounded-full px-3.5 py-1 font-mono text-xs font-semibold uppercase tracking-widest text-[#FF6B5B]">
            02.5 / Engineering Blueprint
          </span>
          <h2
            id="architecture-heading"
            className="mt-3 font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl"
          >
            Interactive AI Architecture
          </h2>
        </div>
        <p className="max-w-md text-sm text-[#F4EDE0]/75">
          Explore how I structure multi-agent workflows, automated research pipelines,
          and production Python backends.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-12">
        {/* Left: Interactive Pillar Switcher */}
        <div className="flex flex-col gap-3 lg:col-span-5">
          {AI_ARCHITECTURE_PILLARS.map((pillar) => {
            const Icon = PILLAR_ICONS[pillar.id] || Cpu;
            const isActive = pillar.id === activeId;
            return (
              <button
                key={pillar.id}
                type="button"
                onClick={() => setActiveId(pillar.id)}
                className={`group flex w-full items-start gap-4 rounded-3xl p-5 text-left transition-all ${
                  isActive
                    ? 'glass-panel bg-white/[0.14] shadow-xl ring-1 ring-[#FF6B5B]/60'
                    : 'glass-panel opacity-80 hover:bg-white/[0.11] hover:opacity-100'
                }`}
              >
                <div
                  className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl transition-colors ${
                    isActive
                      ? 'bg-[#FF6B5B] text-white shadow-md shadow-[#FF6B5B]/30'
                      : 'bg-white/10 text-[#F4EDE0]'
                  }`}
                >
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[#FF6B5B]">
                    {pillar.tag}
                  </p>
                  <h3 className="mt-1 font-display text-lg font-bold text-white">
                    {pillar.label}
                  </h3>
                </div>
                <ArrowRight
                  className={`mt-2 h-4 w-4 shrink-0 transition-transform ${
                    isActive
                      ? 'translate-x-1 text-[#FF6B5B]'
                      : 'text-white/40 group-hover:translate-x-0.5'
                  }`}
                  aria-hidden="true"
                />
              </button>
            );
          })}
        </div>

        {/* Right: 3D Interactive Architecture Pipeline Card */}
        <div className="lg:col-span-7">
          <Tilt3DCard className="h-full rounded-3xl p-6 sm:p-8" intensity={5}>
            <div className="flex h-full flex-col justify-between">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="rounded-full bg-[#FF6B5B]/20 px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-[#FF6B5B]">
                    Live System Blueprint
                  </span>
                  <span className="font-mono text-xs text-[#F4EDE0]/65">
                    {activePillar.tag}
                  </span>
                </div>

                <h3 className="mt-4 font-display text-2xl font-extrabold text-white">
                  {activePillar.headline}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#F4EDE0]/80 sm:text-base">
                  {activePillar.description}
                </p>
              </div>

              {/* 3D Layered Pipeline Nodes */}
              <div className="mt-8 grid gap-3 sm:grid-cols-2">
                {activePillar.steps.map((node, idx) => (
                  <div
                    key={node.title}
                    className="group/node rounded-2xl bg-white/[0.07] p-4 transition-all duration-200 hover:-translate-y-0.5 hover:bg-white/[0.12]"
                    style={{ transform: 'translateZ(18px)' }}
                  >
                    <div className="flex items-center gap-2">
                      <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#FF6B5B] font-mono text-[11px] font-bold text-white">
                        {idx + 1}
                      </span>
                      <h4 className="font-display text-sm font-bold text-white">
                        {node.title}
                      </h4>
                    </div>
                    <p className="mt-2 text-xs leading-relaxed text-[#F4EDE0]/75">
                      {node.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </Tilt3DCard>
        </div>
      </div>
    </section>
  );
}
