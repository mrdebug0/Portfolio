import { useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Calendar,
  CheckCircle2,
  Cpu,
  ExternalLink,
  Github,
  Layers,
  Sparkles,
  X,
} from 'lucide-react';
import { PROJECTS } from '../data/portfolioData';
import Tilt3DCard from './Tilt3DCard';

const CATEGORIES = ['All', 'AI & ML', 'Full-Stack'];

const MODAL_TABS = [
  { id: 'overview', label: 'Overview & Problem', icon: Sparkles },
  { id: 'architecture', label: 'System Architecture', icon: Cpu },
  { id: 'impact', label: 'Highlights & Stack', icon: Layers },
];

export default function Projects() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedProject, setSelectedProject] = useState(null);
  const [activeTab, setActiveTab] = useState('overview');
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

  const openProjectModal = (project) => {
    setActiveTab('overview');
    setSelectedProject(project);
  };

  const navigateProject = (direction) => {
    if (!selectedProject) return;
    const currentIndex = PROJECTS.findIndex((p) => p.id === selectedProject.id);
    const nextIndex = (currentIndex + direction + PROJECTS.length) % PROJECTS.length;
    setActiveTab('overview');
    setSelectedProject(PROJECTS[nextIndex]);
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
        <p className="mx-auto mt-3 max-w-xl text-base text-[#F4EDE0]/75">
          Click any project to explore its problem statement, system architecture
          pipeline, and engineering implementation.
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
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-widest text-[#FF6B5B]">
                      <span>0{index + 1}</span>
                      <span className="text-white/30">•</span>
                      <span className="text-[#F4EDE0]">{project.category}</span>
                    </span>
                    <span className="inline-flex items-center gap-1 font-mono text-xs text-[#F4EDE0]/65">
                      <Calendar className="h-3.5 w-3.5 text-[#FF6B5B]" aria-hidden="true" />
                      {project.date}
                    </span>
                  </div>

                  <h3 className="mt-2 font-display text-2xl font-extrabold tracking-tight text-white transition-colors group-hover:text-[#FF6B5B]">
                    {project.title}
                  </h3>
                  <p className="mt-0.5 text-xs font-medium text-[#F4EDE0]/70">
                    {project.subtitle}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-[#F4EDE0]/80">
                    {project.description}
                  </p>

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

                <div className="mt-6 flex items-center justify-between pt-4">
                  <button
                    type="button"
                    onClick={() => openProjectModal(project)}
                    className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-4 py-2 text-xs font-bold text-white transition hover:bg-[#FF6B5B] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6B5B]"
                  >
                    Explore Case Study
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>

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

      {/* Interactive Tabbed Case Study Dialog */}
      <dialog
        ref={dialogRef}
        onClose={() => setSelectedProject(null)}
        onClick={(e) => {
          if (e.target === dialogRef.current) setSelectedProject(null);
        }}
        className="m-auto w-[calc(100%-1.5rem)] max-w-3xl rounded-3xl border-0 bg-[#14213D]/95 p-0 text-[#F4EDE0] shadow-2xl backdrop:bg-[#091020]/80 backdrop:backdrop-blur-md"
      >
        {selectedProject && (
          <div className="flex flex-col">
            {selectedProject.image && (
              <div className="relative aspect-[21/9] w-full overflow-hidden bg-white/5">
                <img
                  src={selectedProject.image}
                  alt={selectedProject.title}
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#14213D] via-[#14213D]/30 to-transparent" />
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  aria-label="Close project details"
                  className="absolute right-4 top-4 rounded-full bg-[#14213D]/80 p-2 text-white backdrop-blur-md transition hover:bg-[#FF6B5B]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            )}

            <div className="p-6 sm:p-8">
              <div>
                <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[#FF6B5B]">
                  {selectedProject.category} • {selectedProject.date}
                </span>
                <h3 className="mt-1 font-display text-2xl font-extrabold text-white sm:text-3xl">
                  {selectedProject.title}
                </h3>
                <p className="mt-1 text-sm font-medium text-[#F4EDE0]/75">
                  {selectedProject.subtitle}
                </p>
              </div>

              {/* Interactive Modal Tabs */}
              <div
                role="tablist"
                aria-label="Case study sections"
                className="mt-6 flex flex-wrap gap-2 rounded-2xl bg-white/[0.06] p-1.5"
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
                      className={`inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl px-3 py-2 text-xs font-semibold transition ${
                        isTabActive
                          ? 'bg-[#FF6B5B] text-white shadow-sm'
                          : 'text-[#F4EDE0]/75 hover:bg-white/10 hover:text-white'
                      }`}
                    >
                      <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{tab.label}</span>
                    </button>
                  );
                })}
              </div>

              {/* Tab Panel 1: Overview & Problem */}
              {activeTab === 'overview' && (
                <div className="mt-6 space-y-4">
                  <div className="rounded-2xl bg-white/[0.06] p-4 sm:p-5">
                    <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#FF6B5B]">
                      Problem Statement
                    </p>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#F4EDE0]/90">
                      {selectedProject.problem}
                    </p>
                  </div>

                  <div className="rounded-2xl bg-white/[0.06] p-4 sm:p-5">
                    <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-emerald-300">
                      Engineering Solution
                    </p>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#F4EDE0]/90">
                      {selectedProject.solution}
                    </p>
                  </div>

                  <div className="rounded-2xl bg-[#FF6B5B]/10 p-4 sm:p-5">
                    <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#FF6B5B]">
                      Outcome &amp; Impact
                    </p>
                    <p className="mt-1.5 text-sm font-medium leading-relaxed text-white">
                      {selectedProject.impact}
                    </p>
                  </div>
                </div>
              )}

              {/* Tab Panel 2: System Architecture Pipeline */}
              {activeTab === 'architecture' && (
                <div className="mt-6 grid gap-3 sm:grid-cols-2">
                  {selectedProject.architecture.map((node) => (
                    <div
                      key={node.step}
                      className="rounded-2xl bg-white/[0.07] p-4 transition hover:bg-white/[0.11]"
                    >
                      <p className="font-mono text-xs font-bold uppercase tracking-wider text-[#FF6B5B]">
                        {node.step}
                      </p>
                      <p className="mt-2 text-sm leading-relaxed text-[#F4EDE0]/90">
                        {node.detail}
                      </p>
                    </div>
                  ))}
                </div>
              )}

              {/* Tab Panel 3: Highlights & Full Stack */}
              {activeTab === 'impact' && (
                <div className="mt-6 space-y-5">
                  <div>
                    <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-[#F4EDE0]/60">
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
                  </div>

                  <div>
                    <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-[#F4EDE0]/60">
                      Full Tech Stack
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
                  </div>
                </div>
              )}

              {/* Footer Actions with Prev/Next Navigation */}
              <div className="mt-8 flex flex-wrap items-center justify-between gap-3 pt-4">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => navigateProject(-1)}
                    className="inline-flex items-center gap-1 rounded-full bg-white/10 px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-white/20"
                  >
                    <ArrowLeft className="h-3.5 w-3.5" />
                    Prev
                  </button>
                  <button
                    type="button"
                    onClick={() => navigateProject(1)}
                    className="inline-flex items-center gap-1 rounded-full bg-white/10 px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-white/20"
                  >
                    Next
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>

                <div className="flex items-center gap-2">
                  {selectedProject.githubUrl && (
                    <a
                      href={selectedProject.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-xs font-semibold text-white transition hover:bg-white/20"
                    >
                      <Github className="h-4 w-4" />
                      GitHub
                    </a>
                  )}
                  <button
                    type="button"
                    onClick={() => setSelectedProject(null)}
                    className="rounded-full bg-[#FF6B5B] px-5 py-2 text-xs font-semibold text-white transition hover:bg-[#ff5745]"
                  >
                    Close
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
}
