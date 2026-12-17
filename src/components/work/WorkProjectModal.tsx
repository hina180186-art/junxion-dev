import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Check, X } from 'lucide-react';
import { WorkConcept } from '../../data/workConcepts';
import { WorkConceptVisual } from './WorkConceptVisual';
import { JUNXION_EASE, useReducedMotion } from '../MotionPrimitives';

interface WorkProjectModalProps {
  project: WorkConcept | null;
  onClose: () => void;
}

export function WorkProjectModal({ project, onClose }: WorkProjectModalProps) {
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (!project) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    const raf = window.requestAnimationFrame(() => {
      closeButtonRef.current?.focus();
    });

    return () => {
      window.cancelAnimationFrame(raf);
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="work-modal-title"
          initial={reducedMotion ? { opacity: 1 } : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={reducedMotion ? { opacity: 0 } : { opacity: 0 }}
          transition={{ duration: reducedMotion ? 0 : 0.18 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#141512]/80 p-4 backdrop-blur-sm sm:p-6"
        >
          <motion.div
            initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 18, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: reducedMotion ? 0 : 0.24, ease: JUNXION_EASE }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-4xl overflow-hidden rounded-[28px] border border-[#DDDAD0] bg-[#FFFFFF] text-[#141512] shadow-[0_32px_90px_-20px_rgba(20,21,18,0.55)]"
          >
            <div className="max-h-[90vh] overflow-y-auto">
              {/* Sticky Modal Header */}
            <div className="sticky top-0 z-20 flex items-center justify-between gap-4 border-b border-[#DDDAD0] bg-[#F4F1E9]/95 px-5 py-4 backdrop-blur-md sm:px-8">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center rounded-full bg-[#D7F36A] px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#141512]">
                  {project.statusLabel}
                </span>
                {project.categories.map((cat) => (
                  <span
                    key={cat}
                    className="rounded-full border border-[#DDDAD0] bg-[#FFFFFF] px-2.5 py-0.5 text-[11px] font-medium text-[#272922]"
                  >
                    {cat}
                  </span>
                ))}
              </div>

              <button
                ref={closeButtonRef}
                type="button"
                onClick={onClose}
                aria-label="Close project details"
                className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#DDDAD0] bg-[#FFFFFF] text-[#141512] transition-colors hover:bg-[#141512] hover:text-[#FFFFFF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#141512]"
              >
                <X className="h-5 w-5" strokeWidth={1.75} />
              </button>
            </div>

            {/* Modal Content */}
            <div className="p-5 sm:p-8 space-y-8">
              {/* Visual Preview Container */}
              <div className="overflow-hidden rounded-[22px] border border-[#DDDAD0] shadow-[0_18px_45px_-15px_rgba(20,21,18,0.12)]">
                <WorkConceptVisual id={project.id} />
              </div>

              {/* Title + Subtitle + Palette */}
              <div className="grid grid-cols-1 gap-6 border-b border-[#DDDAD0] pb-6 md:grid-cols-12 md:items-end">
                <div className="md:col-span-8">
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#272922]">
                    {project.subtitle}
                  </p>
                  <h2
                    id="work-modal-title"
                    className="font-display mt-2 text-3xl font-bold tracking-[-0.03em] text-[#141512] sm:text-4xl"
                  >
                    {project.title}
                  </h2>
                  <p className="mt-3 text-base leading-[1.65] text-[#272922]">
                    {project.overview}
                  </p>
                </div>

                <div className="rounded-2xl border border-[#DDDAD0] bg-[#F4F1E9] p-4 md:col-span-4 space-y-2.5">
                  <div className="text-[10px] font-semibold uppercase tracking-[0.15em] text-[#272922]">
                    VISUAL DIRECTION
                  </div>
                  <p className="text-xs leading-relaxed text-[#141512]">{project.visualDirection}</p>
                  <div className="flex items-center justify-between border-t border-[#DDDAD0] pt-2.5">
                    <span className="text-[10px] font-semibold uppercase tracking-[0.15em] text-[#272922]">
                      PALETTE
                    </span>
                    <div className="flex items-center gap-1.5">
                      {project.paletteSwatches.map((hex) => (
                        <span
                          key={hex}
                          title={hex}
                          className="h-4 w-4 rounded-full border border-[#DDDAD0]"
                          style={{ backgroundColor: hex }}
                        />
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Objectives & Capabilities Columns */}
              <div className="grid grid-cols-1 gap-6 md:grid-cols-12">
                <div className="rounded-2xl border border-[#DDDAD0] bg-[#F4F1E9] p-6 md:col-span-7">
                  <h3 className="font-display text-lg font-bold text-[#141512]">
                    Project Objectives
                  </h3>
                  <ul className="mt-4 space-y-3">
                    {project.objectives.map((goal) => (
                      <li
                        key={goal}
                        className="flex items-start gap-2.5 text-sm leading-relaxed text-[#141512]"
                      >
                        <span className="mt-1 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[#D7F36A] text-[#141512]">
                          <Check className="h-2.5 w-2.5" strokeWidth={2.5} aria-hidden="true" />
                        </span>
                        <span>{goal}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-2xl border border-[#272922] bg-[#141512] p-6 text-[#FFFFFF] md:col-span-5 flex flex-col justify-between gap-5">
                  <div>
                    <h3 className="font-display text-lg font-bold text-[#D7F36A]">
                      Capabilities Applied
                    </h3>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {project.capabilities.map((cap) => (
                        <span
                          key={cap}
                          className="rounded-full border border-[#FFFFFF]/15 bg-[#272922] px-3 py-1.5 text-xs font-medium text-[#FFFFFF]"
                        >
                          {cap}
                        </span>
                      ))}
                    </div>
                  </div>

                  <p className="border-t border-[#272922] pt-4 text-xs leading-relaxed text-[#A9A99F]">
                    Self-initiated concept work created to demonstrate visual direction and UX
                    thinking. Not an endorsed commercial deployment.
                  </p>
                </div>
              </div>

              {/* Modal Footer CTA */}
              <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#DDDAD0] pt-6">
                <span className="text-xs font-medium text-[#272922]">
                  Typography: {project.typographySystem}
                </span>

                <div className="flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={onClose}
                    className="min-h-[44px] rounded-full border border-[#DDDAD0] bg-[#FFFFFF] px-5 py-2 text-sm font-semibold text-[#141512] transition-colors hover:bg-[#F4F1E9]"
                  >
                    Close Preview
                  </button>
                  <Link
                    to="/contact"
                    onClick={onClose}
                    className="group inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#141512] px-6 py-2.5 text-sm font-semibold text-[#FFFFFF] transition-colors hover:bg-[#D7F36A] hover:text-[#141512]"
                  >
                    <span>Start a Similar Project</span>
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                  </Link>
                </div>
              </div>
            </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
