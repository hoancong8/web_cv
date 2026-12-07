import { motion, useReducedMotion } from 'framer-motion';
import { ArrowDown, ArrowRight, ArrowUpRight, Layers, Smartphone, Terminal } from 'lucide-react';
import { getPortfolioContent } from '../data/portfolio';
import { useLanguage } from '../context/LanguageContext';
import { usePageTransition } from '../context/TransitionContext';
import { PageShell } from '../components/PageShell';
import { TextReveal } from '../components/TextReveal';
import { Magnetic } from '../components/Magnetic';
import { HeroVisual3D } from '../components/HeroVisual3D';

const PILLAR_ICONS = [Smartphone, Layers, Terminal];

export function HomePage() {
  const { navigateTo } = usePageTransition();
  const { lang } = useLanguage();
  const { profile, ui, craftPillars } = getPortfolioContent(lang);
  const prefersReducedMotion = useReducedMotion();

  const scrollToFocus = () => {
    document.getElementById('home-focus')?.scrollIntoView({
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
    });
  };

  return (
    <PageShell>
      {/* Hero Section */}
      <section className="relative flex min-h-[calc(100vh-8rem)] flex-col justify-between pb-8">
        <div className="grid flex-1 items-center gap-12 pt-4 lg:grid-cols-12 lg:gap-10">
          {/* Left Typography & CTA */}
          <div className="space-y-7 lg:col-span-7">
            <motion.div
              initial={prefersReducedMotion ? undefined : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="inline-flex items-center gap-2.5 rounded-full border border-slate-900/12 bg-white/80 px-3.5 py-1.5 shadow-sm backdrop-blur-md dark:border-white/10 dark:bg-white/[0.04] dark:shadow-none"
            >
              <span className="h-2 w-2 rounded-full bg-emerald-500 shadow-[0_0_10px_#10b981] dark:bg-emerald-400 dark:shadow-[0_0_10px_#34d399]" />
              <span className="font-mono text-[11px] font-medium tracking-wider text-slate-700 uppercase dark:text-zinc-300">
                {profile.availability} · {profile.shortLocation}
              </span>
            </motion.div>

            <div className="space-y-3">
              <TextReveal
                text={profile.name}
                delay={0.08}
                className="text-4xl leading-[1.02] font-extrabold tracking-[-0.04em] text-slate-900 sm:text-6xl xl:text-[4.5rem] dark:text-white"
              />

              <motion.p
                key={`role-${lang}`}
                initial={prefersReducedMotion ? undefined : { opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
                className="bg-gradient-to-r from-blue-600 via-indigo-600 to-violet-600 bg-clip-text text-xl font-bold tracking-tight text-transparent sm:text-2xl lg:text-3xl dark:from-blue-400 dark:via-indigo-300 dark:to-violet-400"
              >
                {profile.role}
              </motion.p>
            </div>

            <motion.p
              key={`tagline-${lang}`}
              initial={prefersReducedMotion ? undefined : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.22, ease: [0.16, 1, 0.3, 1] }}
              className="max-w-xl border-l-2 border-blue-600/60 pl-5 text-base leading-relaxed text-slate-700 sm:text-lg dark:border-blue-500/60 dark:text-zinc-300"
            >
              “{profile.tagline}”
            </motion.p>

            {/* Primary Actions */}
            <motion.div
              initial={prefersReducedMotion ? undefined : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-wrap items-center gap-4 pt-2"
            >
              <Magnetic>
                <button
                  type="button"
                  data-cursor="OPEN"
                  onClick={() => navigateTo('/projects')}
                  className="group inline-flex items-center gap-3 rounded-2xl bg-gradient-to-r from-blue-600 via-indigo-600 to-violet-600 px-6 py-3.5 text-sm font-bold text-white shadow-[0_12px_36px_-6px_rgba(99,102,241,0.65)] transition hover:shadow-[0_16px_44px_-4px_rgba(139,92,246,0.75)]"
                >
                  <span>{ui.homeCtaWork}</span>
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </button>
              </Magnetic>

              <Magnetic>
                <button
                  type="button"
                  data-cursor="CHAT"
                  onClick={() => navigateTo('/contact')}
                  className="group inline-flex items-center gap-2.5 rounded-2xl border border-slate-900/15 bg-white/85 px-6 py-3.5 text-sm font-semibold text-slate-900 shadow-sm backdrop-blur-md transition hover:border-blue-500/50 hover:bg-white dark:border-white/15 dark:bg-white/[0.04] dark:text-zinc-100 dark:shadow-none dark:hover:border-blue-400/50 dark:hover:bg-white/[0.08]"
                >
                  <span>{ui.homeCtaContact}</span>
                  <ArrowUpRight className="h-4 w-4 text-slate-500 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-blue-600 dark:text-zinc-400 dark:group-hover:text-blue-400" />
                </button>
              </Magnetic>
            </motion.div>
          </div>

          {/* Right 3D Developer Visual */}
          <div className="lg:col-span-5">
            <HeroVisual3D />
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="mt-10 flex items-center justify-between border-t border-slate-900/10 pt-6 dark:border-white/8">
          <button
            type="button"
            onClick={scrollToFocus}
            className="group inline-flex items-center gap-3 font-mono text-xs tracking-widest text-slate-500 uppercase transition hover:text-slate-900 dark:text-zinc-400 dark:hover:text-white"
          >
            <span className="flex h-8 w-5 items-start justify-center rounded-full border border-slate-900/20 p-1 dark:border-white/20">
              <motion.span
                animate={prefersReducedMotion ? undefined : { y: [0, 10, 0], opacity: [1, 0.3, 1] }}
                transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
                className="h-1.5 w-1 rounded-full bg-blue-600 dark:bg-blue-400"
              />
            </span>
            <span>{ui.scrollExplore}</span>
            <ArrowDown className="h-3.5 w-3.5 text-blue-600 transition-transform group-hover:translate-y-0.5 dark:text-blue-400" />
          </button>

          <span className="hidden font-mono text-xs text-slate-500 sm:inline dark:text-zinc-500">
            FLUTTER · DART · REACT NATIVE
          </span>
        </div>
      </section>

      {/* Architectural Engineering Pillars */}
      <section id="home-focus" className="mt-20 border-t border-slate-900/10 pt-16 dark:border-white/10">
        <div className="mb-12 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-mono text-xs tracking-[0.28em] text-blue-600 uppercase dark:text-blue-400">
              {ui.focusEyebrow}
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
              {ui.focusTitle}
            </h2>
          </div>
          <button
            type="button"
            onClick={() => navigateTo('/about')}
            className="inline-flex items-center gap-2 font-mono text-xs text-slate-600 uppercase transition hover:text-blue-600 dark:text-zinc-400 dark:hover:text-blue-400"
          >
            <span>{ui.moreAboutMe}</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {craftPillars.map((pillar, idx) => {
            const Icon = PILLAR_ICONS[idx] ?? Smartphone;
            return (
              <motion.div
                key={pillar.index}
                initial={prefersReducedMotion ? undefined : { opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.55, delay: idx * 0.1, ease: [0.16, 1, 0.3, 1] }}
                className="craft-pillar group relative flex flex-col justify-between rounded-2xl border border-slate-900/10 bg-white/85 p-7 shadow-[0_14px_38px_-22px_rgba(15,23,42,0.14)] backdrop-blur-md transition duration-300 hover:border-blue-500/45 hover:bg-white dark:border-white/10 dark:bg-[#0D1017]/75 dark:shadow-none dark:hover:border-blue-500/40 dark:hover:bg-[#111520]"
              >
                <div>
                  <div className="mb-6 flex items-center justify-between">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-blue-600/20 bg-blue-500/10 text-blue-600 dark:border-blue-500/25 dark:text-blue-400">
                      <Icon className="h-5 w-5" />
                    </span>
                    <span className="font-mono text-xs text-slate-400 dark:text-zinc-500">
                      {pillar.index}
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-slate-900 dark:text-white">{pillar.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-zinc-400">
                    {pillar.detail}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => navigateTo(pillar.route)}
                  className="mt-8 inline-flex items-center gap-2 font-mono text-xs font-semibold text-blue-600 transition group-hover:text-violet-600 dark:text-blue-400 dark:group-hover:text-violet-300"
                >
                  <span>{pillar.cta}</span>
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                </button>
              </motion.div>
            );
          })}
        </div>
      </section>
    </PageShell>
  );
}
