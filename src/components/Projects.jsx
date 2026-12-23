import { useEffect, useRef, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Calendar,
  Check,
  CheckCircle2,
  Code2,
  Copy,
  Cpu,
  ExternalLink,
  Github,
  Layers,
  Sparkles,
  Terminal,
  X,
} from 'lucide-react';
import { PROJECTS } from '../data/portfolioData';
import Tilt3DCard from './Tilt3DCard';

const CATEGORIES = ['All', 'AI & ML', 'Full-Stack'];

const MODAL_TABS = [
  { id: 'overview', label: 'Deep Dive', icon: Sparkles },
  { id: 'architecture', label: 'System Pipeline', icon: Cpu },
  { id: 'challenges', label: 'Challenges', icon: AlertTriangle },
  { id: 'schema', label: 'Blueprint & Stack', icon: Code2 },
];

export default function Projects() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedProject, setSelectedProject] = useState(null);
  const [activeTab, setActiveTab] = useState('overview');
  const [activePipelineIdx, setActivePipelineIdx] = useState(0);
  const [copiedBlueprint, setCopiedBlueprint] = useState(false);
  const dialogRef = useRef(null);

  const filteredProjects =
    activeCategory === 'All'
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === activeCategory);

  const countFor = (cat) =>
    cat === 'All' ? PROJECTS.length : PROJECTS.filter((p) => p.category === cat).length;

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (selectedProject && !dialog.open) {
      dialog.showModal();
    } else if (!selectedProject && dialog.open) {
      dialog.close();
    }
  }, [selectedProject]);

  const openProjectModal = (project, initialTab = 'overview') => {
    setActiveTab(initialTab);
    setActivePipelineIdx(0);
    setCopiedBlueprint(false);
    setSelectedProject(project);
  };

  const navigateProject = (direction) => {
    if (!selectedProject) return;
    const currentIndex = PROJECTS.findIndex((p) => p.id === selectedProject.id);
    const nextIndex = (currentIndex + direction + PROJECTS.length) % PROJECTS.length;
    setActiveTab('overview');
    setActivePipelineIdx(0);
    setCopiedBlueprint(false);
    setSelectedProject(PROJECTS[nextIndex]);
  };

  const handleCopyBlueprint = async () => {
    if (!selectedProject?.codeBlueprint) return;
    try {
      await navigator.clipboard.writeText(selectedProject.codeBlueprint);
      setCopiedBlueprint(true);
      setTimeout(() => setCopiedBlueprint(false), 2000);
    } catch {
      // Ignore if clipboard unavailable
    }
  };

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8"
    >
      <div className="text-center">
        <span className="glass-panel inline-block rounded-full px-3.5 py-1 font-mono text-xs font-semibold uppercase tracking-widest text-[#FF6B5B]">
          03 / Portfolio
        </span>
        <h2
          id="projects-heading"
          className="mt-3 font-display text-3xl font-extrabold tracking-tight text-white sm:text-5xl"
        >
          Selected Works
        </h2>
        <p className="mx-auto mt-3 max-w-2xl text-base text-[#F4EDE0]/75">
          Click any project to inspect its full engineering deep dive, 4-stage system
          architecture pipeline, challenges solved, and Python/API blueprints.
        </p>

        {/* Centered Glass Filter Pills */}
        <div
          role="group"
          aria-label="Filter projects by category"
          className="glass-panel mt-7 inline-flex flex-wrap justify-center gap-1 rounded-full p-1.5"
        >
          {CATEGORIES.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                aria-pressed={isActive}
                onClick={() => setActiveCategory(category)}
                className={`inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-semibold transition sm:text-sm ${
                  isActive
                    ? 'bg-[#FF6B5B] text-white shadow-sm'
                    : 'text-[#F4EDE0]/80 hover:bg-white/10 hover:text-white'
                }`}
              >
                <span>{category}</span>
                <span
                  className={`rounded-full px-1.5 py-0.5 font-mono text-[10px] ${
                    isActive ? 'bg-white/25 text-white' : 'bg-white/10 text-[#F4EDE0]/70'
                  }`}
                >
                  {countFor(category)}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* 2-Column 3D Interactive Glass Project Grid */}
      <div className="mt-10 grid gap-6 md:grid-cols-2">
        {filteredProjects.map((project, index) => (
          <Tilt3DCard
            key={project.id}
            intensity={5}
            className="group flex flex-col overflow-hidden rounded-3xl"
          >
            <article className="flex h-full flex-col">
              <div className="p-3 pb-0">
                <div
                  onClick={() => openProjectModal(project)}
                  className="aspect-[16/10] w-full cursor-pointer overflow-hidden rounded-2xl bg-white/5 shadow-md"
                >
                  <img
                    src={project.image}
                    alt={`${project.title} preview`}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </div>
              </div>

              <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
                <div>
                  {/* Meta Header */}
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-widest text-[#FF6B5B]">
                      <span>0{index + 1}</span>
                      <span className="text-white/30">•</span>
                      <span className="text-[#F4EDE0]">{project.category}</span>
                      <span className="text-white/30">•</span>
                      <span className="text-emerald-300">{project.status}</span>
                    </span>
                    <span className="inline-flex items-center gap-1 font-mono text-xs text-[#F4EDE0]/65">
                      <Calendar className="h-3.5 w-3.5 text-[#FF6B5B]" aria-hidden="true" />
                      {project.date}
                    </span>
                  </div>

                  <h3 className="mt-2 font-display text-2xl font-extrabold tracking-tight text-white transition-colors group-hover:text-[#FF6B5B]">
                    {project.title}
                  </h3>
                  <p className="mt-0.5 text-xs font-medium text-[#F4EDE0]/75">
                    {project.subtitle}
                  </p>

                  {/* 3 Quick Architecture Metric Pills */}
                  {project.metrics && (
                    <div className="mt-4 grid grid-cols-3 gap-2">
                      {project.metrics.map((m) => (
                        <div
                          key={m.label}
                          className="rounded-xl bg-white/[0.06] px-2.5 py-2"
                        >
                          <p className="font-mono text-[9px] uppercase tracking-wider text-[#F4EDE0]/55">
                            {m.label}
                          </p>
                          <p className="mt-0.5 truncate font-display text-[11px] font-bold text-white sm:text-xs">
                            {m.value}
                          </p>
                        </div>
                      ))}
                    </div>
                  )}

                  <p className="mt-4 text-sm leading-relaxed text-[#F4EDE0]/85">
                    {project.description}
                  </p>

                  {/* Key Engineering Bullets Preview */}
                  <ul className="mt-4 space-y-1.5 text-xs leading-relaxed text-[#F4EDE0]/75">
                    {project.highlights.slice(0, 2).map((point, idx) => (
                      <li key={idx} className="flex gap-2">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#FF6B5B]" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Tech Pills */}
                  <div className="mt-5 flex flex-wrap gap-1.5">
                    {project.tech.slice(0, 5).map((item) => (
                      <span
                        key={item}
                        className="rounded-md bg-white/[0.08] px-2.5 py-0.5 font-mono text-[11px] font-medium text-[#F4EDE0]"
                      >
                        {item}
                      </span>
                    ))}
                    {project.tech.length > 5 && (
                      <span className="rounded-md bg-white/[0.08] px-2.5 py-0.5 font-mono text-[11px] text-[#F4EDE0]/65">
                        +{project.tech.length - 5}
                      </span>
                    )}
                  </div>
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-2 pt-4">
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => openProjectModal(project, 'overview')}
                      className="inline-flex items-center gap-1.5 rounded-full bg-[#FF6B5B] px-4 py-2 text-xs font-bold text-white shadow-md shadow-[#FF6B5B]/25 transition hover:bg-[#ff5745] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6B5B]"
                    >
                      Deep Dive
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={() => openProjectModal(project, 'architecture')}
                      className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-white/20"
                    >
                      <Cpu className="h-3.5 w-3.5 text-[#FF6B5B]" aria-hidden="true" />
                      Pipeline
                    </button>
                  </div>

                  <div className="flex items-center gap-2">
                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={`${project.title} GitHub repository`}
                        className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-[#FF6B5B]"
                      >
                        <Github className="h-4 w-4" />
                      </a>
                    )}
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={`${project.title} live demo`}
                        className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-[#FF6B5B]"
                      >
                        <ExternalLink className="h-4 w-4" />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </article>
          </Tilt3DCard>
        ))}
      </div>

      {/* Ultra-Detailed 4-Tab Interactive Case Study Dialog (matching fluted-glass 3D theme) */}
      <dialog
        ref={dialogRef}
        onClose={() => setSelectedProject(null)}
        onClick={(e) => {
          if (e.target === dialogRef.current) setSelectedProject(null);
        }}
        className="global-navy-canvas m-auto max-h-[92vh] w-[calc(100%-1.5rem)] max-w-4xl overflow-y-auto rounded-3xl border-0 p-0 text-[#F4EDE0] shadow-2xl backdrop:bg-[#091020]/80 backdrop:backdrop-blur-md"
      >
        {selectedProject && (
          <div className="relative min-h-full overflow-hidden rounded-3xl">
            <div
              aria-hidden="true"
              className="fluted-glass-overlay pointer-events-none absolute inset-0 z-0"
            />

            <div className="relative z-10 flex flex-col">
              {selectedProject.image && (
                <div className="p-3 pb-0 sm:p-4 sm:pb-0">
                  <div className="glass-panel relative aspect-[24/9] w-full overflow-hidden rounded-2xl">
                    <img
                      src={selectedProject.image}
                      alt={selectedProject.title}
                      className="h-full w-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#14213D]/90 via-[#14213D]/25 to-transparent" />
                    <button
                      type="button"
                      onClick={() => setSelectedProject(null)}
                      aria-label="Close project details"
                      className="glass-panel absolute right-3 top-3 rounded-full p-2 text-white transition hover:bg-[#FF6B5B]"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              )}

              <div className="p-6 sm:p-8">
                <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                  <div>
                    <div className="flex flex-wrap items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider">
                      <span className="text-[#FF6B5B]">
                        {selectedProject.category} • {selectedProject.date}
                      </span>
                      <span className="rounded-full bg-emerald-500/20 px-2.5 py-0.5 text-[10px] text-emerald-300">
                        {selectedProject.status}
                      </span>
                    </div>
                    <h3 className="mt-1.5 font-display text-2xl font-extrabold text-white sm:text-3xl">
                      {selectedProject.title}
                    </h3>
                    <p className="mt-1 text-sm font-medium text-[#F4EDE0]/75">
                      {selectedProject.subtitle} • {selectedProject.role}
                    </p>
                  </div>

                  {selectedProject.metrics && (
                    <div className="grid grid-cols-3 gap-2">
                      {selectedProject.metrics.map((m) => (
                        <Tilt3DCard
                          key={m.label}
                          intensity={8}
                          className="rounded-2xl px-3 py-2 text-center"
                        >
                          <p className="font-mono text-[9px] uppercase tracking-wider text-[#FF6B5B]">
                            {m.label}
                          </p>
                          <p className="mt-0.5 font-display text-xs font-bold text-white">
                            {m.value}
                          </p>
                        </Tilt3DCard>
                      ))}
                    </div>
                  )}
                </div>

                {/* 4 Interactive Glass Modal Tabs */}
                <div
                  role="tablist"
                  aria-label="Case study sections"
                  className="glass-panel mt-6 grid grid-cols-2 gap-1.5 rounded-2xl p-1.5 sm:grid-cols-4"
                >
                  {MODAL_TABS.map((tab) => {
                    const Icon = tab.icon;
                    const isTabActive = activeTab === tab.id;
                    return (
                      <button
                        key={tab.id}
                        type="button"
                        role="tab"
                        aria-selected={isTabActive}
                        onClick={() => setActiveTab(tab.id)}
                        className={`inline-flex items-center justify-center gap-1.5 rounded-xl px-3 py-2 text-xs font-semibold transition ${
                          isTabActive
                            ? 'bg-[#FF6B5B] text-white shadow-md shadow-[#FF6B5B]/30'
                            : 'text-[#F4EDE0]/80 hover:bg-white/10 hover:text-white'
                        }`}
                      >
                        <Icon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>{tab.label}</span>
                      </button>
                    );
                  })}
                </div>

                {/* Tab 1: 3D Deep Dive & Problem */}
                {activeTab === 'overview' && (
                  <div className="mt-6 space-y-4">
                    <div className="grid gap-4 sm:grid-cols-2">
                      <Tilt3DCard className="rounded-2xl p-5" intensity={5}>
                        <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#FF6B5B]">
                          Problem Statement
                        </p>
                        <p className="mt-2 text-sm leading-relaxed text-[#F4EDE0]/90">
                          {selectedProject.problem}
                        </p>
                      </Tilt3DCard>

                      <Tilt3DCard className="rounded-2xl p-5" intensity={5}>
                        <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-emerald-300">
                          Engineering Solution
                        </p>
                        <p className="mt-2 text-sm leading-relaxed text-[#F4EDE0]/90">
                          {selectedProject.solution}
                        </p>
                      </Tilt3DCard>
                    </div>

                    <Tilt3DCard className="rounded-2xl p-5" intensity={4}>
                      <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#F4EDE0]/70">
                        Under the Hood — Architectural Deep Dive
                      </p>
                      <p className="mt-2 text-sm leading-relaxed text-[#F4EDE0]/90">
                        {selectedProject.deepDive}
                      </p>
                    </Tilt3DCard>

                    <Tilt3DCard
                      className="rounded-2xl bg-[#FF6B5B]/15 p-5"
                      intensity={5}
                    >
                      <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#FF6B5B]">
                        Outcome &amp; Impact
                      </p>
                      <p className="mt-1.5 text-sm font-medium leading-relaxed text-white">
                        {selectedProject.impact}
                      </p>
                    </Tilt3DCard>
                  </div>
                )}

                {/* Tab 2: Interactive 3D System Pipeline */}
                {activeTab === 'architecture' && (
                  <div className="mt-6 space-y-4">
                    {/* Interactive Step Selector Strip */}
                    <div className="glass-panel flex flex-wrap items-center justify-between gap-2 rounded-2xl p-2">
                      {selectedProject.architecture.map((node, idx) => (
                        <button
                          key={node.step}
                          type="button"
                          onClick={() => setActivePipelineIdx(idx)}
                          className={`flex-1 rounded-xl px-3 py-2 font-mono text-[11px] font-semibold transition ${
                            activePipelineIdx === idx
                              ? 'bg-[#FF6B5B] text-white shadow-sm'
                              : 'text-[#F4EDE0]/75 hover:bg-white/10 hover:text-white'
                          }`}
                        >
                          {node.step}
                        </button>
                      ))}
                    </div>

                    <div className="grid gap-3 sm:grid-cols-2">
                      {selectedProject.architecture.map((node, idx) => {
                        const isFocused = activePipelineIdx === idx;
                        return (
                          <div
                            key={node.step}
                            onClick={() => setActivePipelineIdx(idx)}
                            className="cursor-pointer"
                          >
                            <Tilt3DCard
                              intensity={6}
                              className={`h-full rounded-2xl p-5 transition ${
                                isFocused
                                  ? 'bg-white/[0.14] ring-1 ring-[#FF6B5B]/70'
                                  : 'opacity-85 hover:opacity-100'
                              }`}
                            >
                              <div className="flex items-center justify-between gap-2">
                                <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#FF6B5B]">
                                  {node.step}
                                </span>
                                <span className="rounded-full bg-white/10 px-2.5 py-0.5 font-mono text-[10px] text-[#F4EDE0]">
                                  {node.techTag}
                                </span>
                              </div>
                              <h4 className="mt-2 font-display text-base font-bold text-white">
                                {node.component}
                              </h4>
                              <p className="mt-1.5 text-sm leading-relaxed text-[#F4EDE0]/85">
                                {node.detail}
                              </p>
                            </Tilt3DCard>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* Tab 3: 3D Engineering Challenges & Trade-Offs */}
                {activeTab === 'challenges' && (
                  <div className="mt-6 space-y-4">
                    {selectedProject.challenges.map((c, idx) => (
                      <Tilt3DCard
                        key={idx}
                        intensity={5}
                        className="rounded-2xl p-5"
                      >
                        <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#FF6B5B]">
                          Challenge 0{idx + 1}
                        </p>
                        <h4 className="mt-1 font-display text-base font-bold text-white">
                          {c.title}
                        </h4>
                        <p className="mt-2 text-sm leading-relaxed text-[#F4EDE0]/85">
                          <span className="font-semibold text-emerald-300">
                            Solution:{' '}
                          </span>
                          {c.fix}
                        </p>
                      </Tilt3DCard>
                    ))}

                    <Tilt3DCard intensity={4} className="rounded-2xl p-5">
                      <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-[#F4EDE0]/65">
                        Key Engineering Highlights
                      </h4>
                      <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-[#F4EDE0]/90">
                        {selectedProject.highlights.map((point, idx) => (
                          <li key={idx} className="flex gap-2.5">
                            <CheckCircle2
                              className="mt-0.5 h-4 w-4 shrink-0 text-[#FF6B5B]"
                              aria-hidden="true"
                            />
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                    </Tilt3DCard>
                  </div>
                )}

                {/* Tab 4: 3D Blueprint Schema & Stack */}
                {activeTab === 'schema' && (
                  <div className="mt-6 space-y-5">
                    <Tilt3DCard intensity={4} className="rounded-2xl p-5">
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-[#FF6B5B]">
                          <Terminal className="h-4 w-4" aria-hidden="true" />
                          <span>Architecture / Schema Blueprint</span>
                        </div>
                        <button
                          type="button"
                          onClick={handleCopyBlueprint}
                          className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 font-mono text-[11px] font-medium text-white transition hover:bg-[#FF6B5B]"
                        >
                          {copiedBlueprint ? (
                            <>
                              <Check className="h-3 w-3" />
                              Copied
                            </>
                          ) : (
                            <>
                              <Copy className="h-3 w-3" />
                              Copy
                            </>
                          )}
                        </button>
                      </div>
                      <pre className="mt-3 overflow-x-auto rounded-2xl bg-[#0b1326]/90 p-4 font-mono text-xs leading-relaxed text-[#F4EDE0] shadow-inner">
                        <code>{selectedProject.codeBlueprint}</code>
                      </pre>
                    </Tilt3DCard>

                    <Tilt3DCard intensity={4} className="rounded-2xl p-5">
                      <h4 className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-[#F4EDE0]/65">
                        <Layers className="h-4 w-4 text-[#FF6B5B]" aria-hidden="true" />
                        Full Technology Stack
                      </h4>
                      <div className="mt-3 flex flex-wrap gap-2">
                        {selectedProject.tech.map((item) => (
                          <span
                            key={item}
                            className="rounded-lg bg-white/10 px-3 py-1 font-mono text-xs font-medium text-white"
                          >
                            {item}
                          </span>
                        ))}
                      </div>
                    </Tilt3DCard>
                  </div>
                )}

                {/* Footer Actions with Prev/Next Navigation */}
                <div className="mt-8 flex flex-wrap items-center justify-between gap-3 pt-4">
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => navigateProject(-1)}
                      className="glass-panel inline-flex items-center gap-1 rounded-full px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-white/20"
                    >
                      <ArrowLeft className="h-3.5 w-3.5" />
                      Prev Project
                    </button>
                    <button
                      type="button"
                      onClick={() => navigateProject(1)}
                      className="glass-panel inline-flex items-center gap-1 rounded-full px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-white/20"
                    >
                      Next Project
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  </div>

                  <div className="flex items-center gap-2">
                    {selectedProject.githubUrl && (
                      <a
                        href={selectedProject.githubUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="glass-panel inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold text-white transition hover:bg-white/20"
                      >
                        <Github className="h-4 w-4" />
                        GitHub
                      </a>
                    )}
                    <button
                      type="button"
                      onClick={() => setSelectedProject(null)}
                      className="rounded-full bg-[#FF6B5B] px-5 py-2 text-xs font-semibold text-white shadow-md shadow-[#FF6B5B]/25 transition hover:bg-[#ff5745]"
                    >
                      Close
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
}
