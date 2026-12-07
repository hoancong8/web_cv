import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Briefcase, CheckCircle2, Layers } from 'lucide-react';
import { getPortfolioContent } from '../data/portfolio';
import { useLanguage } from '../context/LanguageContext';
import { PageShell } from '../components/PageShell';

gsap.registerPlugin(ScrollTrigger);

export function ExperiencePage() {
  const prefersReducedMotion = useReducedMotion();
  const { lang } = useLanguage();
  const { experiences, ui } = getPortfolioContent(lang);
  const timelineRef = useRef<HTMLDivElement | null>(null);
  const spineRef = useRef<HTMLDivElement | null>(null);
  const [tpvFilter, setTpvFilter] = useState<'all' | 'c12' | 'ttcp'>('all');

  useEffect(() => {
    if (prefersReducedMotion || !timelineRef.current || !spineRef.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        spineRef.current,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: timelineRef.current,
            start: 'top 75%',
            end: 'bottom 80%',
            scrub: 0.5,
          },
        }
      );

      gsap.fromTo(
        '.exp-node',
        { y: 28 },
        {
          y: 0,
          duration: 0.65,
          stagger: 0.14,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: timelineRef.current,
            start: 'top 90%',
            once: true,
          },
        }
      );
    }, timelineRef);

    const refreshId = window.setTimeout(() => ScrollTrigger.refresh(), 650);
    return () => {
      window.clearTimeout(refreshId);
      ctx.revert();
    };
  }, [prefersReducedMotion]);

  return (
    <PageShell
      index="03"
      eyebrow={ui.expEyebrow}
      title={ui.expTitle}
      subtitle={ui.expSubtitle}
    >
      <div ref={timelineRef} className="relative pl-8 sm:pl-12">
        {/* Static track + animated GSAP glowing progress spine */}
        <div
          className="absolute top-2 bottom-2 left-[11px] w-[2px] bg-slate-900/10 sm:left-[15px] dark:bg-white/10"
          aria-hidden="true"
        />
        <div
          ref={spineRef}
          style={{ transformOrigin: 'top' }}
          className="absolute top-2 bottom-2 left-[11px] w-[2px] bg-gradient-to-b from-blue-500 via-indigo-400 to-violet-500 shadow-[0_0_16px_rgba(99,102,241,0.5)] sm:left-[15px] dark:shadow-[0_0_16px_rgba(99,102,241,0.7)]"
          aria-hidden="true"
        />

        <div className="space-y-14">
          {experiences.map((exp) => {
            const visibleProjects =
              exp.projects?.filter((p) => tpvFilter === 'all' || p.id === tpvFilter) ?? [];

            return (
              <article key={exp.id} className="exp-node relative">
                {/* Timeline Dot */}
                <span
                  aria-hidden="true"
                  className={`absolute top-2 -left-8 flex h-6 w-6 items-center justify-center rounded-full border sm:-left-12 sm:h-8 sm:w-8 ${
                    exp.isCurrent
                      ? 'border-blue-500 bg-blue-50 shadow-[0_0_20px_rgba(59,130,246,0.35)] dark:border-blue-400 dark:bg-blue-500/20 dark:shadow-[0_0_24px_rgba(59,130,246,0.7)]'
                      : 'border-slate-900/20 bg-white dark:border-white/20 dark:bg-[#0D1017]'
                  }`}
                >
                  <span
                    className={`h-2.5 w-2.5 rounded-full ${
                      exp.isCurrent ? 'bg-blue-600 dark:bg-blue-400' : 'bg-slate-400 dark:bg-zinc-400'
                    }`}
                  />
                </span>

                <div className="rounded-3xl border border-slate-900/10 bg-white/85 p-6 shadow-[0_14px_38px_-22px_rgba(15,23,42,0.14)] backdrop-blur-xl transition duration-300 hover:border-blue-500/40 sm:p-8 dark:border-white/10 dark:bg-[#0D1017]/80 dark:shadow-none dark:hover:border-blue-500/35">
                  <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-900/10 pb-6 dark:border-white/10">
                    <div className="space-y-2">
                      <div className="flex flex-wrap items-center gap-2.5">
                        <span className="inline-flex items-center gap-1.5 font-mono text-xs text-blue-600 uppercase dark:text-blue-400">
                          <Briefcase className="h-3.5 w-3.5" />
                          {exp.role}
                        </span>
                        {exp.isCurrent && (
                          <span className="rounded-full border border-emerald-600/25 bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-emerald-700 uppercase dark:border-emerald-500/30 dark:text-emerald-300">
                            {ui.currentRole}
                          </span>
                        )}
                      </div>
                      <h2 className="text-xl font-extrabold tracking-tight text-slate-900 sm:text-2xl dark:text-white">
                        {exp.company}
                      </h2>
                    </div>

                    <span className="rounded-xl border border-slate-900/10 bg-slate-900/[0.04] px-3.5 py-1.5 font-mono text-xs font-medium text-slate-700 dark:border-white/10 dark:bg-white/[0.04] dark:text-zinc-300">
                      {exp.period}
                    </span>
                  </div>

                  {/* Direct Responsibilities (BitB) */}
                  {exp.responsibilities && (
                    <ul className="mt-6 space-y-3">
                      {exp.responsibilities.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-3 text-sm text-slate-700 sm:text-base dark:text-zinc-300"
                        >
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-blue-600 dark:text-blue-400" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  {/* Interactive Project Details (TPV) */}
                  {exp.projects && (
                    <div className="mt-6 space-y-6">
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <span className="inline-flex items-center gap-2 font-mono text-xs text-slate-500 uppercase dark:text-zinc-400">
                          <Layers className="h-3.5 w-3.5 text-violet-600 dark:text-violet-400" />
                          {ui.projectBreakdown}
                        </span>

                        <div className="flex flex-wrap gap-1.5 rounded-xl border border-slate-900/10 bg-slate-100/90 p-1 dark:border-white/10 dark:bg-[#08090C]">
                          {(
                            [
                              { id: 'all', label: ui.allProjects },
                              { id: 'c12', label: ui.project1Tab },
                              { id: 'ttcp', label: ui.project2Tab },
                            ] as const
                          ).map((tab) => {
                            const active = tpvFilter === tab.id;
                            return (
                              <button
                                key={tab.id}
                                type="button"
                                onClick={() => setTpvFilter(tab.id)}
                                className={`relative isolate rounded-lg px-3 py-1.5 font-mono text-xs font-medium transition ${
                                  active
                                    ? 'text-slate-900 dark:text-white'
                                    : 'text-slate-600 hover:text-slate-900 dark:text-zinc-400 dark:hover:text-zinc-200'
                                }`}
                              >
                                {active && (
                                  <motion.span
                                    layoutId="tpv-project-tab"
                                    className="absolute inset-0 z-0 rounded-lg border border-blue-500/30 bg-white shadow-xs dark:border-blue-400/30 dark:bg-gradient-to-r dark:from-blue-500/25 dark:to-violet-500/25 dark:shadow-none"
                                  />
                                )}
                                <span className="relative z-10">{tab.label}</span>
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      <AnimatePresence mode="popLayout">
                        <div className="grid gap-5 lg:grid-cols-2">
                          {visibleProjects.map((proj) => (
                            <motion.div
                              key={proj.id}
                              layout
                              initial={prefersReducedMotion ? undefined : { opacity: 0, y: 12 }}
                              animate={{ opacity: 1, y: 0 }}
                              exit={prefersReducedMotion ? undefined : { opacity: 0, scale: 0.97 }}
                              transition={{ duration: 0.28 }}
                              className={`rounded-2xl border border-slate-900/10 bg-slate-50/90 p-5 dark:border-white/10 dark:bg-[#08090C]/80 ${
                                tpvFilter !== 'all' ? 'lg:col-span-2' : ''
                              }`}
                            >
                              <h3 className="text-base font-bold text-slate-900 sm:text-lg dark:text-white">
                                {proj.title}
                              </h3>

                              <div className="mt-3 flex flex-wrap gap-1.5">
                                {proj.stack.map((tech) => (
                                  <span
                                    key={tech}
                                    className="rounded-md border border-blue-600/20 bg-blue-50 px-2 py-0.5 font-mono text-[11px] text-blue-700 dark:border-blue-500/20 dark:bg-blue-500/10 dark:text-blue-300"
                                  >
                                    {tech}
                                  </span>
                                ))}
                              </div>

                              <ul className="mt-4 space-y-2.5">
                                {proj.responsibilities.map((resp) => (
                                  <li
                                    key={resp}
                                    className="flex items-start gap-2.5 text-sm text-slate-700 dark:text-zinc-300"
                                  >
                                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-violet-600 dark:text-violet-400" />
                                    <span>{resp}</span>
                                  </li>
                                ))}
                              </ul>
                            </motion.div>
                          ))}
                        </div>
                      </AnimatePresence>
                    </div>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </PageShell>
  );
}
