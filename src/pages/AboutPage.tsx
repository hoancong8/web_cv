import { useEffect, useRef, useState } from 'react';
import { motion, useInView, useReducedMotion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, Award, GraduationCap, MapPin, Sparkles } from 'lucide-react';
import { getPortfolioContent } from '../data/portfolio';
import { useLanguage } from '../context/LanguageContext';
import { usePageTransition } from '../context/TransitionContext';
import { PageShell } from '../components/PageShell';
import { Magnetic } from '../components/Magnetic';

gsap.registerPlugin(ScrollTrigger);

function AnimatedCounter({ value }: { value: number }) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const inView = useInView(ref, { once: true, margin: '-40px' });
  const prefersReducedMotion = useReducedMotion();
  const [display, setDisplay] = useState(prefersReducedMotion ? value : 0);

  useEffect(() => {
    if (!inView || prefersReducedMotion) {
      setDisplay(value);
      return;
    }
    const startVal = value > 100 ? value - 20 : 0;
    const obj = { val: startVal };
    const tween = gsap.to(obj, {
      val: value,
      duration: 1.1,
      ease: 'power2.out',
      onUpdate: () => setDisplay(Math.round(obj.val)),
    });
    return () => {
      tween.kill();
    };
  }, [inView, value, prefersReducedMotion]);

  return (
    <span ref={ref}>
      {value < 10 ? `0${display}` : display}
    </span>
  );
}

export function AboutPage() {
  const { navigateTo } = usePageTransition();
  const { lang } = useLanguage();
  const { profile, ui, stats, experiences } = getPortfolioContent(lang);
  const prefersReducedMotion = useReducedMotion();
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (prefersReducedMotion || !containerRef.current) return;
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('.about-reveal').forEach((el) => {
        gsap.fromTo(
          el,
          { y: 24 },
          {
            y: 0,
            duration: 0.65,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: el,
              start: 'top 90%',
              once: true,
            },
          }
        );
      });
    }, containerRef);
    const refreshId = window.setTimeout(() => ScrollTrigger.refresh(), 650);
    return () => {
      window.clearTimeout(refreshId);
      ctx.revert();
    };
  }, [prefersReducedMotion]);

  return (
    <PageShell
      index="02"
      eyebrow={ui.aboutHeaderEyebrow}
      title={profile.displayName}
      subtitle={`${profile.role} · ${profile.location}`}
    >
      <div ref={containerRef} className="space-y-20">
        {/* Asymmetric Editorial Introduction */}
        <section className="grid gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-5">
            <div className="gradient-border-card sticky top-28 rounded-3xl p-7">
              <div className="flex items-center justify-between">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-500 to-violet-600 font-mono text-lg font-bold text-white shadow-[0_10px_28px_rgba(99,102,241,0.45)]">
                  {profile.monogram}
                </div>
                <span className="rounded-full border border-emerald-600/25 bg-emerald-500/10 px-3 py-1 font-mono text-[11px] text-emerald-700 dark:border-emerald-500/30 dark:text-emerald-300">
                  {profile.availability}
                </span>
              </div>

              <div className="mt-7 space-y-2">
                <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
                  {profile.displayName}
                </h2>
                <p className="font-mono text-xs text-blue-600 uppercase dark:text-blue-400">
                  {profile.role}
                </p>
                <p className="flex items-center gap-2 pt-1 text-sm text-slate-600 dark:text-zinc-400">
                  <MapPin className="h-4 w-4 text-violet-600 dark:text-violet-400" />
                  <span>{profile.location}</span>
                </p>
              </div>

              <div className="mt-7 border-t border-slate-900/10 pt-5 dark:border-white/10">
                <p className="font-mono text-[11px] tracking-widest text-slate-500 uppercase dark:text-zinc-500">
                  {ui.interestsLabel}
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {profile.interests.map((interest) => (
                    <span
                      key={interest}
                      className="rounded-full border border-slate-900/10 bg-slate-900/[0.04] px-3 py-1 text-xs text-slate-700 dark:border-white/10 dark:bg-white/[0.04] dark:text-zinc-300"
                    >
                      {interest}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-8 lg:col-span-7">
            <div className="about-reveal space-y-6">
              <p className="text-xl leading-relaxed font-medium text-slate-800 sm:text-2xl dark:text-zinc-100">
                {profile.aboutParagraphs[0]}
              </p>
              <p className="text-base leading-relaxed text-slate-600 sm:text-lg dark:text-zinc-400">
                {profile.aboutParagraphs[1]}
              </p>
            </div>

            {/* Verifiable Statistics Grid */}
            <div className="about-reveal grid grid-cols-2 gap-4 pt-4">
              {stats.map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-2xl border border-slate-900/10 bg-white/85 p-5 shadow-sm transition hover:border-blue-500/45 dark:border-white/10 dark:bg-[#0D1017]/80 dark:shadow-none dark:hover:border-blue-500/40"
                >
                  <div className="bg-gradient-to-r from-blue-600 to-violet-600 bg-clip-text font-mono text-3xl font-extrabold text-transparent sm:text-4xl dark:from-blue-400 dark:to-violet-400">
                    <AnimatedCounter value={stat.value} />
                    {stat.suffix}
                  </div>
                  <p className="mt-2 text-sm font-semibold text-slate-900 dark:text-white">
                    {stat.label}
                  </p>
                  <p className="mt-0.5 text-xs text-slate-500 dark:text-zinc-500">{stat.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Education & Certification (Open Architectural Hairline Grid) */}
        <section className="about-reveal grid gap-10 border-t border-slate-900/10 pt-14 md:grid-cols-2 dark:border-white/10">
          <div className="space-y-4">
            <div className="flex items-center gap-2.5 font-mono text-xs tracking-widest text-blue-600 uppercase dark:text-blue-400">
              <GraduationCap className="h-4 w-4" />
              <span>{ui.educationLabel}</span>
            </div>
            <h3 className="text-2xl font-bold text-slate-900 dark:text-white">
              {profile.education.degree}
            </h3>
            <p className="text-sm font-semibold text-slate-700 dark:text-zinc-300">
              {profile.education.institution} ·{' '}
              <span className="font-mono text-blue-600 dark:text-blue-400">
                {profile.education.period}
              </span>
            </p>
            <ul className="space-y-1.5 text-sm text-slate-600 dark:text-zinc-400">
              <li>
                {ui.majorLabel}: {profile.education.major}
              </li>
              <li>{profile.education.note}</li>
            </ul>
          </div>

          <div className="space-y-4 border-t border-slate-900/10 pt-8 md:border-t-0 md:border-l md:pt-0 md:pl-10 dark:border-white/10">
            <div className="flex items-center gap-2.5 font-mono text-xs tracking-widest text-violet-600 uppercase dark:text-violet-400">
              <Award className="h-4 w-4" />
              <span>{ui.certificationLabel}</span>
            </div>
            <h3 className="text-xl font-bold text-slate-900 dark:text-white">
              {profile.certification.title}
            </h3>
            <p className="font-mono text-xs text-violet-700 dark:text-violet-300">
              {profile.certification.date}
            </p>
            <div className="flex items-start gap-2.5 pt-2 text-sm text-slate-600 dark:text-zinc-400">
              <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-blue-600 dark:text-blue-400" />
              <p>{profile.additionalNote}</p>
            </div>
          </div>
        </section>

        {/* Compact Experience Timeline Preview */}
        <section className="about-reveal border-t border-slate-900/10 pt-14 dark:border-white/10">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="font-mono text-xs tracking-[0.26em] text-blue-600 uppercase dark:text-blue-400">
                {ui.trajectoryEyebrow}
              </p>
              <h2 className="mt-2 text-2xl font-bold text-slate-900 sm:text-3xl dark:text-white">
                {ui.trajectoryTitle}
              </h2>
            </div>

            <Magnetic>
              <button
                type="button"
                onClick={() => navigateTo('/experience')}
                className="inline-flex items-center gap-2 rounded-xl border border-slate-900/15 bg-white/85 px-4 py-2.5 text-xs font-semibold text-slate-900 shadow-sm transition hover:border-blue-500/50 dark:border-white/15 dark:bg-white/[0.04] dark:text-white dark:shadow-none dark:hover:border-blue-400/50"
              >
                <span>{ui.inspectTimeline}</span>
                <ArrowRight className="h-3.5 w-3.5 text-blue-600 dark:text-blue-400" />
              </button>
            </Magnetic>
          </div>

          <div className="divide-y divide-slate-900/10 border-y border-slate-900/10 dark:divide-white/10 dark:border-white/10">
            {experiences.map((exp) => (
              <motion.div
                key={exp.id}
                whileHover={prefersReducedMotion ? undefined : { x: 6 }}
                transition={{ duration: 0.2 }}
                className="grid gap-3 py-6 md:grid-cols-12 md:items-center"
              >
                <span className="font-mono text-xs text-blue-600 md:col-span-3 dark:text-blue-400">
                  {exp.period}
                </span>
                <div className="md:col-span-5">
                  <p className="font-bold text-slate-900 dark:text-white">{exp.company}</p>
                  <p className="text-sm text-slate-600 dark:text-zinc-400">{exp.role}</p>
                </div>
                <p className="text-sm text-slate-600 md:col-span-4 dark:text-zinc-400">
                  {exp.summary}
                </p>
              </motion.div>
            ))}
          </div>
        </section>
      </div>
    </PageShell>
  );
}
