import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from 'framer-motion';
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Database,
  Expand,
  Layers,
  Search,
  Shield,
  Smartphone,
  X,
} from 'lucide-react';
import { getPortfolioContent, type PortfolioContent, type ProjectItem } from '../data/portfolio';
import { useLanguage } from '../context/LanguageContext';
import { usePageTransition } from '../context/TransitionContext';
import { PageShell } from '../components/PageShell';
import { Magnetic } from '../components/Magnetic';
import { GitHubIcon } from '../components/GitHubIcon';

const FEATURE_ICONS: Record<string, typeof Smartphone> = {
  listing: Layers,
  browse: Smartphone,
  auth: Shield,
  search: Search,
  manage: Database,
  ui: Expand,
};

function TiltPreviewCard({
  project,
  ui,
  activeFeatureId,
  onSelectFeature,
  onOpenModal,
}: {
  project: ProjectItem;
  ui: PortfolioContent['ui'];
  activeFeatureId: string;
  onSelectFeature: (id: string) => void;
  onOpenModal: () => void;
}) {
  const cardRef = useRef<HTMLDivElement | null>(null);
  const prefersReducedMotion = useReducedMotion();

  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rotateX = useSpring(useTransform(my, [-0.5, 0.5], [7, -7]), {
    stiffness: 180,
    damping: 22,
  });
  const rotateY = useSpring(useTransform(mx, [-0.5, 0.5], [-8, 8]), {
    stiffness: 180,
    damping: 22,
  });

  const activeFeature =
    project.features.find((f) => f.id === activeFeatureId) ?? project.features[0];
  const ActiveIcon = FEATURE_ICONS[activeFeature.id] ?? Smartphone;

  const onMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (prefersReducedMotion || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    mx.set((e.clientX - rect.left) / rect.width - 0.5);
    my.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const onMouseLeave = () => {
    mx.set(0);
    my.set(0);
  };

  return (
    <div style={{ perspective: '1300px' }}>
      <motion.div
        ref={cardRef}
        onMouseMove={onMouseMove}
        onMouseLeave={onMouseLeave}
        style={{
          rotateX: prefersReducedMotion ? 0 : rotateX,
          rotateY: prefersReducedMotion ? 0 : rotateY,
          transformStyle: 'preserve-3d',
        }}
        className="gradient-border-card group overflow-hidden rounded-3xl p-6 shadow-[0_30px_80px_-20px_rgba(0,0,0,0.75)] sm:p-10"
      >
        <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
          {/* Large Interactive Architecture Preview Area */}
          <motion.div
            initial={prefersReducedMotion ? undefined : { clipPath: 'inset(0% 100% 0% 0%)' }}
            animate={{ clipPath: 'inset(0% 0% 0% 0%)' }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#08090C] p-6 lg:col-span-6"
          >
            <div className="pointer-events-none absolute -top-20 -right-20 h-64 w-64 rounded-full bg-blue-600/20 blur-3xl transition duration-500 group-hover:bg-violet-600/25" />

            <div className="relative flex items-center justify-between border-b border-white/10 pb-4">
              <div>
                <span className="font-mono text-[10px] tracking-[0.25em] text-blue-400 uppercase">
                  {ui.blueprintLabel}
                </span>
                <p className="mt-1 text-sm font-semibold text-white">{ui.blueprintSub}</p>
              </div>
              <span className="rounded-md border border-white/10 bg-white/[0.04] px-2.5 py-1 font-mono text-[10px] text-zinc-400">
                Flutter + Firebase
              </span>
            </div>

            {/* Interactive Feature Selector Grid */}
            <div className="relative mt-5 grid grid-cols-2 gap-2.5 sm:grid-cols-3">
              {project.features.map((feat) => {
                const Icon = FEATURE_ICONS[feat.id] ?? Smartphone;
                const selected = feat.id === activeFeature.id;
                return (
                  <button
                    key={feat.id}
                    type="button"
                    onClick={() => onSelectFeature(feat.id)}
                    className={`relative isolate rounded-xl border p-3 text-left transition ${
                      selected
                        ? 'border-blue-400/50 text-white'
                        : 'border-white/8 bg-white/[0.02] text-zinc-400 hover:border-white/20 hover:text-zinc-200'
                    }`}
                  >
                    {selected && (
                      <motion.span
                        layoutId="bedsit-feature-pill"
                        className="absolute inset-0 z-0 rounded-xl bg-gradient-to-br from-blue-500/20 to-violet-500/20"
                      />
                    )}
                    <span className="relative z-10 flex flex-col gap-1.5">
                      <Icon className="h-4 w-4 text-blue-400" />
                      <span className="text-xs leading-snug font-semibold">{feat.title}</span>
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Active Feature Blueprint Detail */}
            <AnimatePresence mode="wait">
              <motion.div
                key={`${activeFeature.id}-${project.code}`}
                initial={prefersReducedMotion ? undefined : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReducedMotion ? undefined : { opacity: 0, y: -6 }}
                transition={{ duration: 0.22 }}
                className="relative mt-5 rounded-xl border border-white/10 bg-white/[0.03] p-4"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-2 text-sm font-bold text-white">
                    <ActiveIcon className="h-4 w-4 text-violet-400" />
                    {activeFeature.title}
                  </span>
                  <span className="rounded-md border border-violet-500/30 bg-violet-500/10 px-2 py-0.5 font-mono text-[10px] text-violet-300">
                    {activeFeature.layer}
                  </span>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-zinc-400">
                  {activeFeature.detail}
                </p>
              </motion.div>
            </AnimatePresence>
          </motion.div>

          {/* Project Narrative & Metadata */}
          <div className="space-y-6 lg:col-span-6">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="font-mono text-xs tracking-[0.26em] text-blue-400 uppercase">
                {project.code}
              </span>
              <span className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 font-mono text-xs text-zinc-300">
                {project.duration}
              </span>
            </div>

            <div>
              <h2 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
                {project.title}
              </h2>
              <p className="mt-1.5 font-mono text-xs font-semibold text-violet-300 uppercase">
                {ui.rolePrefix}: {project.role}
              </p>
            </div>

            <p className="text-sm leading-relaxed text-zinc-300 sm:text-base">{project.summary}</p>

            {/* Tech Stack */}
            <div className="flex flex-wrap gap-2">
              {project.techStack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-lg border border-blue-500/20 bg-blue-500/10 px-3 py-1 font-mono text-xs text-blue-200"
                >
                  {tech}
                </span>
              ))}
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Magnetic>
                <button
                  type="button"
                  data-cursor="DETAILS"
                  onClick={onOpenModal}
                  className="inline-flex items-center gap-2.5 rounded-2xl bg-gradient-to-r from-blue-600 to-violet-600 px-5 py-3 text-sm font-bold text-white shadow-[0_10px_30px_-6px_rgba(99,102,241,0.65)] transition hover:opacity-95"
                >
                  <Expand className="h-4 w-4" />
                  <span>{ui.projectDetailsBtn}</span>
                </button>
              </Magnetic>

              <Magnetic>
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor="GITHUB"
                  className="inline-flex items-center gap-2.5 rounded-2xl border border-white/15 bg-white/[0.04] px-5 py-3 text-sm font-semibold text-white transition hover:border-blue-400/50 hover:bg-white/[0.08]"
                >
                  <GitHubIcon className="h-4 w-4 text-zinc-300" />
                  <span>{ui.viewGitHubBtn}</span>
                  <ArrowUpRight className="h-4 w-4 text-blue-400" />
                </a>
              </Magnetic>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

export function ProjectsPage() {
  const { navigateTo } = usePageTransition();
  const { lang } = useLanguage();
  const { projects, ui } = getPortfolioContent(lang);
  const prefersReducedMotion = useReducedMotion();
  const project = projects[0];
  const [activeFeatureId, setActiveFeatureId] = useState(project.features[0].id);
  const [modalOpen, setModalOpen] = useState(false);

  useEffect(() => {
    if (!modalOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setModalOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [modalOpen]);

  return (
    <PageShell
      index="04"
      eyebrow={ui.projectsEyebrow}
      title={ui.projectsTitle}
      subtitle={ui.projectsSubtitle}
    >
      <div className="space-y-14">
        <TiltPreviewCard
          project={project}
          ui={ui}
          activeFeatureId={activeFeatureId}
          onSelectFeature={setActiveFeatureId}
          onOpenModal={() => setModalOpen(true)}
        />

        {/* Cross-reference to production enterprise projects */}
        <div className="flex flex-col justify-between gap-6 rounded-2xl border border-white/10 bg-[#0D1017]/65 p-6 sm:flex-row sm:items-center sm:p-8">
          <div className="space-y-1.5">
            <span className="font-mono text-xs tracking-widest text-violet-400 uppercase">
              {ui.prodEyebrow}
            </span>
            <h3 className="text-lg font-bold text-white sm:text-xl">{ui.prodTitle}</h3>
            <p className="text-sm text-zinc-400">{ui.prodDesc}</p>
          </div>
          <Magnetic>
            <button
              type="button"
              onClick={() => navigateTo('/experience')}
              className="inline-flex shrink-0 items-center gap-2 rounded-xl border border-white/15 bg-white/[0.04] px-5 py-3 text-xs font-semibold text-white transition hover:border-blue-400/50"
            >
              <span>{ui.openTimelineBtn}</span>
              <ArrowRight className="h-3.5 w-3.5 text-blue-400" />
            </button>
          </Magnetic>
        </div>
      </div>

      {/* Project Details Modal */}
      {typeof document !== 'undefined' &&
        createPortal(
          <AnimatePresence>
            {modalOpen && (
              <motion.div
                key="project-modal-backdrop"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setModalOpen(false)}
                className="fixed inset-0 z-[95] flex items-center justify-center bg-black/80 p-4 backdrop-blur-md sm:p-6"
              >
                <motion.div
                  role="dialog"
                  aria-modal="true"
                  aria-labelledby="modal-project-title"
                  initial={prefersReducedMotion ? undefined : { opacity: 0, scale: 0.94, y: 20 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={prefersReducedMotion ? undefined : { opacity: 0, scale: 0.95, y: 12 }}
                  transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                  onClick={(e) => e.stopPropagation()}
                  className="relative flex max-h-[86vh] w-full max-w-2xl flex-col overflow-hidden rounded-3xl border border-white/15 bg-[#0C0E15] shadow-[0_30px_90px_rgba(0,0,0,0.85)]"
                >
                  <div className="flex items-start justify-between gap-4 border-b border-white/10 p-6 pb-5 sm:px-8">
                    <div>
                      <span className="font-mono text-xs text-blue-400 uppercase">
                        {project.code} · {project.duration}
                      </span>
                      <h3 id="modal-project-title" className="mt-1 text-2xl font-extrabold text-white">
                        {project.title}
                      </h3>
                      <p className="mt-1 font-mono text-xs text-violet-300">{project.role}</p>
                    </div>

                    <button
                      type="button"
                      onClick={() => setModalOpen(false)}
                      aria-label="Close project details modal"
                      className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-zinc-300 transition hover:border-blue-400/50 hover:text-white"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </div>

                  <div className="flex-1 space-y-6 overflow-y-auto p-6 sm:px-8">
                    <p className="text-sm leading-relaxed text-zinc-300">{project.summary}</p>

                    <div>
                      <h4 className="mb-3 font-mono text-xs tracking-wider text-zinc-400 uppercase">
                        {ui.modalFeaturesTitle}
                      </h4>
                      <div className="grid gap-3 sm:grid-cols-2">
                        {project.features.map((feat) => (
                          <div
                            key={feat.id}
                            className="rounded-xl border border-white/10 bg-white/[0.03] p-3.5"
                          >
                            <div className="flex items-center gap-2 text-sm font-semibold text-white">
                              <CheckCircle2 className="h-4 w-4 shrink-0 text-blue-400" />
                              <span>{feat.title}</span>
                            </div>
                            <p className="mt-1.5 text-xs leading-relaxed text-zinc-400">
                              {feat.detail}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div>
                      <h4 className="mb-3 font-mono text-xs tracking-wider text-zinc-400 uppercase">
                        {ui.modalStackTitle}
                      </h4>
                      <div className="flex flex-wrap gap-2">
                        {project.techStack.map((tech) => (
                          <span
                            key={tech}
                            className="rounded-lg border border-blue-500/25 bg-blue-500/10 px-3 py-1 font-mono text-xs text-blue-200"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center justify-end gap-3 border-t border-white/10 bg-[#0C0E15] px-6 py-4 sm:px-8">
                    <button
                      type="button"
                      onClick={() => setModalOpen(false)}
                      className="rounded-xl border border-white/10 px-4 py-2.5 text-xs font-semibold text-zinc-300 transition hover:bg-white/5"
                    >
                      {ui.modalCloseBtn}
                    </button>
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-violet-600 px-5 py-2.5 text-xs font-bold text-white transition hover:opacity-95"
                    >
                      <GitHubIcon className="h-4 w-4" />
                      <span>{ui.modalGitHubBtn}</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </PageShell>
  );
}
