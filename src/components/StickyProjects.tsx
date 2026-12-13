import { useEffect, useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useScroll,
  useTransform,
  type MotionValue,
} from 'motion/react';
import { ArrowUpRight, X } from 'lucide-react';
import { projectCategories, projectGalleryList, projectsList } from '../data/cvData';
import type { ProjectFilter, ProjectItem } from '../types/cv';
import CircularCarousel from './CircularCarousel';

interface StickyCardProps {
  project: ProjectItem;
  index: number;
  total: number;
  progress: MotionValue<number>;
  onInspect: (project: ProjectItem) => void;
}

function StickyProjectCard({
  project,
  index,
  total,
  progress,
  onInspect,
}: StickyCardProps) {
  const step = 1 / Math.max(total, 1);
  const start = index * step;
  const targetScale = Math.max(0.88, 1 - (total - 1 - index) * 0.032);
  const scale = useTransform(progress, [start, 1], [1, targetScale]);
  const stickyTop = 76 + Math.min(index, 5) * 14;

  return (
    <div
      className="sticky mb-8 last:mb-0"
      style={{ top: `${stickyTop}px`, zIndex: index + 1 }}
    >
      <motion.article
        style={{ scale }}
        className="group relative origin-top rounded-[28px] border border-mist/15 bg-gradient-to-br from-[#17171a] via-ink-soft to-[#101012] p-6 shadow-[0_24px_70px_rgba(0,0,0,0.65)] transition-colors duration-300 hover:border-ember/50 sm:rounded-[36px] sm:p-9 md:p-11 will-change-transform"
      >
        {/* Subtle top accent sheen */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-ember/50 to-transparent opacity-60"
        />

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
          {/* Left / Main Details */}
          <div className="space-y-5 lg:col-span-8">
            <div className="flex flex-wrap items-center gap-3">
              <span className="font-black text-2xl tracking-tight text-ember sm:text-3xl">
                {project.number}
              </span>
              <span className="h-4 w-px bg-mist/20" />
              <span className="rounded-full border border-mist/15 bg-ink px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-mist/80">
                {project.category}
              </span>
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-mist/45">
                {project.year}
              </span>
              {project.badge && (
                <span className="inline-flex items-center rounded-full border border-ember/40 bg-ember/15 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.12em] text-[#ff9866]">
                  {project.badge}
                </span>
              )}
            </div>

            <h3 className="break-words text-2xl font-black uppercase leading-[1.04] tracking-tight text-paper transition-colors duration-300 group-hover:text-white sm:text-4xl md:text-5xl">
              {project.title}
            </h3>

            <p className="max-w-2xl text-sm leading-relaxed text-mist/75 sm:text-base md:text-lg">
              {project.summary}
            </p>

            {/* Tech Stack Tags */}
            <div className="flex flex-wrap gap-2 pt-1">
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-lg border border-mist/10 bg-ink/80 px-3 py-1 text-xs font-medium tracking-wide text-mist/80"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* Right: Quick Architecture Snapshot + Inspect CTA */}
          <div className="flex flex-col justify-between gap-5 rounded-2xl border border-mist/10 bg-ink/85 p-5 lg:col-span-4 lg:p-6">
            <div className="space-y-3">
              <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-ember">
                Key Impact
              </p>
              <p className="text-sm leading-relaxed text-mist/75">
                {project.impact}
              </p>
            </div>

            <button
              type="button"
              onClick={() => onInspect(project)}
              className="group/btn inline-flex w-full items-center justify-between rounded-full bg-gradient-to-r from-[#ff8a4c] via-ember to-ember-deep px-5 py-3.5 text-xs font-bold uppercase tracking-[0.18em] text-white shadow-[0_10px_28px_rgba(255,90,31,0.28)] transition-all duration-300 hover:brightness-110"
            >
              <span>Inspect Details</span>
              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
            </button>
          </div>
        </div>
      </motion.article>
    </div>
  );
}

function StickyProjectDeck({
  projects,
  onSelectProject,
}: {
  projects: ProjectItem[];
  onSelectProject: (project: ProjectItem) => void;
}) {
  const deckRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: deckRef,
    offset: ['start start', 'end end'],
  });

  return (
    <div ref={deckRef} className="relative pb-6">
      {projects.map((project, index) => (
        <StickyProjectCard
          key={project.number}
          project={project}
          index={index}
          total={projects.length}
          progress={scrollYProgress}
          onInspect={onSelectProject}
        />
      ))}
    </div>
  );
}

interface StickyProjectsProps {
  onSelectProject: (project: ProjectItem) => void;
}

export function StickyProjects({ onSelectProject }: StickyProjectsProps) {
  const [activeFilter, setActiveFilter] = useState<ProjectFilter>('All');

  const filteredProjects =
    activeFilter === 'All'
      ? projectsList
      : projectsList.filter((project) => project.category === activeFilter);

  return (
    <section
      id="projects"
      className="relative z-20 scroll-mt-16 bg-transparent px-5 pb-24 pt-20 text-mist sm:px-8 sm:pb-32 sm:pt-28"
    >
      <div className="mx-auto max-w-7xl">
        {/* Header + Filter Pills */}
        <div className="mb-14 flex flex-col justify-between gap-8 border-b border-mist/10 pb-8 lg:flex-row lg:items-end">
          <div>
            <p className="mb-2 text-xs font-semibold uppercase tracking-[0.24em] text-ember">
              04 — Selected Engineering Works
            </p>
            <h2 className="hero-heading text-[2.5rem] font-black uppercase leading-[0.94] tracking-tight sm:text-7xl md:text-8xl">
              Featured <span className="heading-ember">Projects</span>
            </h2>
          </div>

          {/* Filter Pills */}
          <div
            className="flex flex-wrap gap-2"
            role="tablist"
            aria-label="Filter projects by domain"
          >
            {projectCategories.map((category) => {
              const isActive = activeFilter === category;
              const count =
                category === 'All'
                  ? projectsList.length
                  : projectsList.filter((p) => p.category === category).length;

              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveFilter(category)}
                  className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-xs font-bold uppercase tracking-[0.14em] transition-all duration-200 ${
                    isActive
                      ? 'border-ember bg-ember text-white shadow-[0_8px_24px_rgba(255,90,31,0.3)]'
                      : 'border-mist/15 bg-ink-soft text-mist/70 hover:border-mist/35 hover:text-white'
                  }`}
                >
                  <span>{category}</span>
                  <span
                    className={`rounded-full px-1.5 py-0.5 text-[10px] ${
                      isActive
                        ? 'bg-black/25 text-white'
                        : 'bg-mist/10 text-mist/60'
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Sticky Stacking Deck */}
        <StickyProjectDeck
          key={activeFilter}
          projects={filteredProjects}
          onSelectProject={onSelectProject}
        />

        {/* Project Visual Gallery (3D Circular Carousel) */}
        <div className="mt-20 border-t border-mist/10 pt-14 sm:mt-24 sm:pt-16">
          <div className="mb-4 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <p className="mb-1.5 text-xs font-semibold uppercase tracking-[0.24em] text-ember">
                Project Visuals &amp; Lab Snapshots
              </p>
              <h3 className="hero-heading text-3xl font-black uppercase leading-none tracking-tight sm:text-5xl">
                Documentation <span className="heading-ember">Gallery</span>
              </h3>
            </div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-mist/45">
              Drag or Click to Rotate
            </p>
          </div>

          <div className="relative h-[360px] w-full sm:h-[520px] lg:h-[600px]">
            <CircularCarousel
              items={projectGalleryList}
              preset="cylinder"
              intro="rise"
              cardWidth={360}
              aspectRatio={1.333}
              speed={14}
              captions={false}
              gap={32}
              tilt={-5}
              curve={1}
              perspective={3000}
              autoplay="drift"
              interval={3}
              direction="left"
              momentum={0.6}
              snap
              pauseOnHover
              focusOnClick
              draggable
              parallax={0.3}
              stretch={0.5}
              fadeColor="#0c0c0c"
              depthFade={0.55}
              innerShade={0.6}
              cornerRadius={16}
            />
          </div>
        </div>
      </div>
    </section>
  );
}

interface ProjectDetailModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectDetailModal({
  project,
  onClose,
}: ProjectDetailModalProps) {
  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-md sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
        >
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.97 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-[30px] border border-mist/15 bg-ink-soft p-6 text-mist shadow-[0_32px_90px_rgba(0,0,0,0.85)] sm:p-9"
          >
            {/* Close Button */}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close project details"
              className="absolute right-5 top-5 flex h-10 w-10 items-center justify-center rounded-full border border-mist/15 bg-ink text-mist/75 transition-colors hover:border-ember hover:text-white"
            >
              <X className="h-5 w-5" />
            </button>

            {/* Header */}
            <div className="pr-12">
              <div className="mb-3 flex flex-wrap items-center gap-2.5">
                <span className="text-xl font-black text-ember">
                  PROJECT {project.number}
                </span>
                <span className="rounded-full border border-mist/15 bg-ink px-3 py-0.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-mist/80">
                  {project.category}
                </span>
                <span className="text-xs font-semibold uppercase tracking-[0.18em] text-mist/50">
                  {project.year}
                </span>
              </div>

              <h3
                id="project-modal-title"
                className="text-3xl font-black uppercase leading-tight tracking-tight text-paper sm:text-4xl"
              >
                {project.title}
              </h3>

              {project.badge && (
                <div className="mt-3 inline-flex items-center rounded-full border border-ember/40 bg-ember/15 px-3.5 py-1 text-xs font-bold uppercase tracking-[0.12em] text-[#ff9866]">
                  <span>{project.badge}</span>
                </div>
              )}

              <p className="mt-4 text-sm leading-relaxed text-mist/75 sm:text-base">
                {project.summary}
              </p>
            </div>

            {/* Architecture Case Study Grid: Problem, Solution, Impact */}
            <div className="mt-7 space-y-4">
              <div className="rounded-2xl border border-mist/10 bg-ink p-5">
                <p className="mb-2 text-xs font-bold uppercase tracking-[0.18em] text-amber-400">
                  Problem Statement
                </p>
                <p className="text-sm leading-relaxed text-mist/80 sm:text-base">
                  {project.problem}
                </p>
              </div>

              <div className="rounded-2xl border border-mist/10 bg-ink p-5">
                <p className="mb-2 text-xs font-bold uppercase tracking-[0.18em] text-ember">
                  Technical Solution
                </p>
                <p className="text-sm leading-relaxed text-mist/80 sm:text-base">
                  {project.solution}
                </p>
              </div>

              <div className="rounded-2xl border border-emerald-400/20 bg-emerald-500/[0.06] p-5">
                <p className="mb-2 text-xs font-bold uppercase tracking-[0.18em] text-emerald-400">
                  Measured Impact
                </p>
                <p className="text-sm leading-relaxed text-paper/90 sm:text-base">
                  {project.impact}
                </p>
              </div>
            </div>

            {/* Tech Stack */}
            <div className="mt-6 border-t border-mist/10 pt-5">
              <p className="mb-3 text-xs font-bold uppercase tracking-[0.18em] text-mist/55">
                Tech Stack &amp; Protocols
              </p>
              <div className="flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="inline-flex items-center rounded-full border border-ember/25 bg-ink px-3.5 py-1.5 text-xs font-semibold text-paper"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
