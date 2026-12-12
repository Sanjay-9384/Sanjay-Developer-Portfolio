import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Github,
  Info,
  Maximize2,
  Users,
  X,
} from 'lucide-react';
import SectionWrapper from '../common/SectionWrapper';
import { PROJECTS } from '../../data/portfolioData';

/**
 * Interactive screenshot gallery for a single project showcase.
 * Keeps screenshots in their original colors inside dark crimson-bordered frames.
 */
function ProjectGallery({ project, onOpenLightbox, shouldReduceMotion }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const screenshots = project.screenshots;
  const current = screenshots[activeIndex] || screenshots[0];
  const hasMultiple = screenshots.length > 1;

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + screenshots.length) % screenshots.length);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % screenshots.length);
  };

  return (
    <div className="space-y-3.5">
      {/* Dark Crimson-Bordered Screenshot Container */}
      <div className="group/preview relative overflow-hidden rounded-xl border border-[#B91C32]/35 bg-[#111113] p-1.5 shadow-cinema transition-colors duration-300 hover:border-[#EF3340]/55">
        <button
          type="button"
          onClick={() => onOpenLightbox(project, activeIndex)}
          aria-label={`View larger screenshot of ${project.title} — ${current.label}`}
          className="block w-full cursor-zoom-in overflow-hidden rounded-lg text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#EF3340]"
          style={{ backgroundColor: project.previewBg || '#111113' }}
        >
          <div className="aspect-[2/1] w-full overflow-hidden">
            <AnimatePresence mode="wait" initial={false}>
              <motion.img
                key={current.src}
                src={current.src}
                alt={current.alt}
                loading="lazy"
                initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, scale: 0.99 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.99 }}
                transition={{ duration: 0.24, ease: 'easeOut' }}
                className="h-full w-full object-contain transition-transform duration-300 group-hover/preview:scale-[1.02]"
              />
            </AnimatePresence>
          </div>
        </button>
      </div>

      {/* Gallery Controls & Screen Switcher */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div
          className="flex flex-wrap items-center gap-1.5"
          role="tablist"
          aria-label={`${project.title} screenshots`}
        >
          {screenshots.map((shot, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={shot.label}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveIndex(idx)}
                className={`rounded-lg border px-2.5 py-1 text-xs font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#EF3340] ${
                  isActive
                    ? 'border-[#EF3340]/50 bg-[#B91C32] text-[#F5F5F5]'
                    : 'border-white/10 bg-[#090909]/70 text-[#929292] hover:border-[#B91C32]/50 hover:text-[#F5F5F5]'
                }`}
              >
                {shot.label}
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-1.5">
          {hasMultiple && (
            <>
              <button
                type="button"
                onClick={handlePrev}
                aria-label={`Previous ${project.title} screenshot`}
                className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 bg-[#090909]/70 text-[#F5F5F5] transition hover:border-[#B91C32]/60 hover:text-[#EF3340] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#EF3340]"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label={`Next ${project.title} screenshot`}
                className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 bg-[#090909]/70 text-[#F5F5F5] transition hover:border-[#B91C32]/60 hover:text-[#EF3340] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#EF3340]"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </>
          )}

          <button
            type="button"
            onClick={() => onOpenLightbox(project, activeIndex)}
            aria-label={`Enlarge ${current.label} screenshot`}
            className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-white/10 bg-[#090909]/70 px-2.5 text-xs font-medium text-[#929292] transition hover:border-[#B91C32]/60 hover:text-[#F5F5F5] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#EF3340]"
          >
            <Maximize2 className="h-3.5 w-3.5 text-[#EF3340]" />
            <span className="hidden sm:inline">Enlarge</span>
          </button>
        </div>
      </div>
    </div>
  );
}

/**
 * Full-screen lightbox modal to inspect screenshots clearly without distortion.
 */
function ScreenshotLightbox({ lightbox, onClose, onSelectIndex, shouldReduceMotion }) {
  const project = lightbox?.project;
  const screenshots = project?.screenshots || [];
  const activeIndex = lightbox?.index ?? 0;
  const current = screenshots[activeIndex];

  useEffect(() => {
    if (!project) return undefined;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowLeft' && screenshots.length > 1) {
        onSelectIndex((activeIndex - 1 + screenshots.length) % screenshots.length);
      } else if (e.key === 'ArrowRight' && screenshots.length > 1) {
        onSelectIndex((activeIndex + 1) % screenshots.length);
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, activeIndex, screenshots.length, onClose, onSelectIndex]);

  if (!project || !current) return null;

  const hasMultiple = screenshots.length > 1;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${project.title} — ${current.label}`}
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/85 p-4 backdrop-blur-md sm:p-6"
      onClick={onClose}
    >
      <motion.div
        initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, scale: 0.97 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.2 }}
        className="relative flex max-h-[92vh] w-full max-w-6xl flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#111113] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="flex items-center justify-between gap-4 border-b border-white/10 bg-[#090909]/85 px-4 py-3 sm:px-6">
          <div className="min-w-0">
            <div className="flex items-center gap-2.5">
              <span className="font-mono text-xs font-semibold text-[#EF3340]">
                {project.number}
              </span>
              <h3 className="truncate font-display text-base font-bold text-[#F5F5F5] sm:text-lg">
                {project.title}
              </h3>
            </div>
            <p className="text-xs text-[#929292]">
              {current.label} &bull; {activeIndex + 1} of {screenshots.length}
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close enlarged screenshot"
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-white/[0.04] text-[#F5F5F5] transition hover:border-[#B91C32]/60 hover:text-[#EF3340] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#EF3340]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Enlarged Image */}
        <div
          className="relative flex flex-1 items-center justify-center overflow-auto p-3 sm:p-6"
          style={{ backgroundColor: project.previewBg || '#111113' }}
        >
          <AnimatePresence mode="wait" initial={false}>
            <motion.img
              key={current.src}
              src={current.src}
              alt={current.alt}
              initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.18 }}
              className="max-h-[70vh] w-auto max-w-full rounded-lg object-contain shadow-2xl"
            />
          </AnimatePresence>

          {hasMultiple && (
            <>
              <button
                type="button"
                onClick={() =>
                  onSelectIndex((activeIndex - 1 + screenshots.length) % screenshots.length)
                }
                aria-label="Previous screenshot"
                className="absolute left-3 top-1/2 -translate-y-1/2 inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-[#090909]/85 text-[#F5F5F5] shadow-lg backdrop-blur-md transition hover:border-[#EF3340]/60 hover:text-[#EF3340] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#EF3340]"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={() => onSelectIndex((activeIndex + 1) % screenshots.length)}
                aria-label="Next screenshot"
                className="absolute right-3 top-1/2 -translate-y-1/2 inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-[#090909]/85 text-[#F5F5F5] shadow-lg backdrop-blur-md transition hover:border-[#EF3340]/60 hover:text-[#EF3340] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#EF3340]"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </>
          )}
        </div>

        {/* Modal Footer Tabs */}
        {hasMultiple && (
          <div className="flex flex-wrap items-center justify-center gap-2 border-t border-white/10 bg-[#090909]/85 px-4 py-3">
            {screenshots.map((shot, idx) => {
              const isSelected = idx === activeIndex;
              return (
                <button
                  key={shot.label}
                  type="button"
                  onClick={() => onSelectIndex(idx)}
                  className={`rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#EF3340] ${
                    isSelected
                      ? 'border-[#EF3340]/50 bg-[#B91C32] text-[#F5F5F5]'
                      : 'border-white/10 bg-white/[0.04] text-[#929292] hover:border-[#B91C32]/50 hover:text-[#F5F5F5]'
                  }`}
                >
                  {shot.label}
                </button>
              );
            })}
          </div>
        )}
      </motion.div>
    </div>
  );
}

export default function ProjectsSection() {
  const shouldReduceMotion = useReducedMotion();
  const [lightbox, setLightbox] = useState(null);

  return (
    <SectionWrapper
      id="projects"
      eyebrow="Portfolio"
      title="Featured Projects"
      subtitle="Selected web applications built with React.js, Node.js, Express.js, MongoDB, Firebase, and modern JavaScript."
    >
      <div className="space-y-12 lg:space-y-16">
        {PROJECTS.map((project, index) => {
          const isReversed = index % 2 === 1;

          return (
            <motion.article
              key={project.id}
              initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.14 }}
              transition={{ duration: 0.55, ease: 'easeOut' }}
              className="cinema-card cinema-card-hover rounded-2xl p-5 sm:p-8"
            >
              <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-10">
                {/* Screenshot Gallery Column */}
                <div
                  className={`order-1 lg:col-span-7 ${
                    isReversed ? 'lg:order-2' : 'lg:order-1'
                  }`}
                >
                  <ProjectGallery
                    project={project}
                    shouldReduceMotion={shouldReduceMotion}
                    onOpenLightbox={(selectedProject, idx) =>
                      setLightbox({ project: selectedProject, index: idx })
                    }
                  />
                </div>

                {/* Project Details Column */}
                <div
                  className={`order-2 flex flex-col lg:col-span-5 ${
                    isReversed ? 'lg:order-1' : 'lg:order-2'
                  }`}
                >
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="font-mono text-sm font-semibold tracking-wider text-[#EF3340]">
                      {project.number}
                    </span>
                    <span className="h-px w-6 bg-[#B91C32]/60" aria-hidden="true" />
                    <span className="rounded-full border border-white/10 bg-[#090909]/70 px-3 py-0.5 font-mono text-[11px] font-medium text-[#929292]">
                      {project.badge}
                    </span>
                  </div>

                  <h3 className="mt-3.5 font-display text-2xl font-bold tracking-tight text-[#F5F5F5]">
                    {project.title}
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-[#929292] sm:text-[15px]">
                    {project.description}
                  </p>

                  {project.contribution && (
                    <div className="mt-4 flex items-start gap-2.5 rounded-xl border border-white/10 bg-[#090909]/65 p-3 text-xs leading-relaxed text-[#929292]">
                      <Users className="mt-0.5 h-4 w-4 shrink-0 text-[#EF3340]" />
                      <span>{project.contribution}</span>
                    </div>
                  )}

                  {project.architectureNote && (
                    <div className="mt-4 flex items-start gap-2.5 rounded-xl border border-white/10 bg-[#090909]/65 p-3 text-xs leading-relaxed text-[#929292]">
                      <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#EF3340]" />
                      <span>{project.architectureNote}</span>
                    </div>
                  )}

                  {/* Key Features */}
                  <div className="mt-5">
                    <h4 className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#929292]">
                      Key Features
                    </h4>
                    <ul className="mt-2.5 space-y-2">
                      {project.features.map((feature) => (
                        <li
                          key={feature}
                          className="flex items-start gap-2 text-xs leading-relaxed text-[#F5F5F5]/90 sm:text-[13px]"
                        >
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#EF3340]" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Technology Tags */}
                  <div className="mt-5 flex flex-wrap gap-1.5">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-white/10 bg-[#090909]/70 px-2.5 py-1 font-mono text-[11px] font-medium text-[#F5F5F5]/90"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Action Buttons */}
                  <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-white/10 pt-5">
                    <motion.a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={shouldReduceMotion ? undefined : { y: -1.5 }}
                      whileTap={shouldReduceMotion ? undefined : { scale: 0.98 }}
                      className="inline-flex min-h-[42px] items-center gap-2 rounded-xl border border-[#EF3340]/35 bg-[#B91C32] px-4 py-2 text-xs font-semibold text-[#F5F5F5] shadow-crimson-soft transition hover:bg-[#9E172A] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#EF3340] focus-visible:ring-offset-2 focus-visible:ring-offset-[#111113]"
                    >
                      <Github className="h-4 w-4" />
                      GitHub Repository
                    </motion.a>

                    {project.liveUrl && (
                      <motion.a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        whileHover={shouldReduceMotion ? undefined : { y: -1.5 }}
                        whileTap={shouldReduceMotion ? undefined : { scale: 0.98 }}
                        className="inline-flex min-h-[42px] items-center gap-2 rounded-xl border border-white/15 bg-white/[0.04] px-4 py-2 text-xs font-semibold text-[#F5F5F5] transition hover:border-[#EF3340]/60 hover:bg-white/[0.08] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#EF3340]"
                      >
                        <ExternalLink className="h-4 w-4 text-[#EF3340]" />
                        Live Demo
                      </motion.a>
                    )}
                  </div>
                </div>
              </div>
            </motion.article>
          );
        })}
      </div>

      <ScreenshotLightbox
        lightbox={lightbox}
        shouldReduceMotion={shouldReduceMotion}
        onClose={() => setLightbox(null)}
        onSelectIndex={(idx) =>
          setLightbox((prev) => (prev ? { ...prev, index: idx } : null))
        }
      />
    </SectionWrapper>
  );
}
