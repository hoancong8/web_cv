import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Database, Layers, Smartphone, Wrench } from 'lucide-react';
import { getPortfolioContent } from '../data/portfolio';
import { useLanguage } from '../context/LanguageContext';
import { PageShell } from '../components/PageShell';

const CATEGORY_ICONS: Record<string, typeof Smartphone> = {
  mobile: Smartphone,
  database: Database,
  tools: Wrench,
  additional: Layers,
};

export function SkillsPage() {
  const prefersReducedMotion = useReducedMotion();
  const { lang } = useLanguage();
  const { skillGroups, ui } = getPortfolioContent(lang);
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const visibleGroups =
    selectedCategory === 'all'
      ? skillGroups
      : skillGroups.filter((group) => group.id === selectedCategory);

  return (
    <PageShell
      index="05"
      eyebrow={ui.skillsEyebrow}
      title={ui.skillsTitle}
      subtitle={ui.skillsSubtitle}
    >
      <div className="space-y-12">
        {/* Category Filter Tabs */}
        <div className="flex flex-wrap items-center gap-2 rounded-2xl border border-white/10 bg-[#0D1017]/80 p-1.5 backdrop-blur-md">
          <button
            type="button"
            onClick={() => setSelectedCategory('all')}
            className={`relative isolate rounded-xl px-4 py-2 font-mono text-xs font-semibold transition ${
              selectedCategory === 'all' ? 'text-white' : 'text-zinc-400 hover:text-zinc-200'
            }`}
          >
            {selectedCategory === 'all' && (
              <motion.span
                layoutId="skills-filter-pill"
                className="absolute inset-0 z-0 rounded-xl border border-blue-400/35 bg-gradient-to-r from-blue-500/25 to-violet-500/25"
              />
            )}
            <span className="relative z-10">{ui.allCapabilities}</span>
          </button>

          {skillGroups.map((group) => {
            const active = selectedCategory === group.id;
            return (
              <button
                key={group.id}
                type="button"
                onClick={() => setSelectedCategory(group.id)}
                className={`relative isolate rounded-xl px-4 py-2 font-mono text-xs font-semibold transition ${
                  active ? 'text-white' : 'text-zinc-400 hover:text-zinc-200'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="skills-filter-pill"
                    className="absolute inset-0 z-0 rounded-xl border border-blue-400/35 bg-gradient-to-r from-blue-500/25 to-violet-500/25"
                  />
                )}
                <span className="relative z-10">{group.category}</span>
              </button>
            );
          })}
        </div>

        {/* Categorized Skill Sections */}
        <AnimatePresence mode="popLayout">
          <div className="space-y-14">
            {visibleGroups.map((group) => {
              const Icon = CATEGORY_ICONS[group.id] ?? Layers;
              return (
                <motion.section
                  key={group.id}
                  layout
                  initial={prefersReducedMotion ? undefined : { opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={prefersReducedMotion ? undefined : { opacity: 0, y: -10 }}
                  transition={{ duration: 0.35 }}
                  className="space-y-6"
                >
                  <div className="flex flex-wrap items-end justify-between gap-4 border-b border-white/10 pb-4">
                    <div className="flex items-center gap-3">
                      <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-blue-500/30 bg-blue-500/10 text-blue-400">
                        <Icon className="h-5 w-5" />
                      </span>
                      <div>
                        <h2 className="text-xl font-bold text-white sm:text-2xl">
                          {group.category}
                        </h2>
                        <p className="text-xs text-zinc-400 sm:text-sm">{group.subtitle}</p>
                      </div>
                    </div>
                    <span className="font-mono text-xs text-zinc-500">
                      {group.items.length} {ui.itemsCountLabel}
                    </span>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    {group.items.map((skill, idx) => (
                      <motion.div
                        key={skill.name}
                        initial={prefersReducedMotion ? undefined : { opacity: 0, y: 16 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: '-30px' }}
                        transition={{ duration: 0.4, delay: idx * 0.05 }}
                        whileHover={prefersReducedMotion ? undefined : { y: -4 }}
                        className="gradient-border-card group relative flex flex-col justify-between rounded-2xl p-5"
                      >
                        <div>
                          <div className="flex items-start justify-between gap-2">
                            <h3 className="text-base font-bold text-white transition group-hover:text-blue-300">
                              {skill.name}
                            </h3>
                            <span className="shrink-0 rounded-md border border-white/10 bg-white/[0.04] px-2 py-0.5 font-mono text-[10px] text-violet-300">
                              {skill.levelTag}
                            </span>
                          </div>
                          <p className="mt-2.5 text-xs leading-relaxed text-zinc-400">
                            {skill.context}
                          </p>
                        </div>

                        {/* Subtle animated activity indicator bar */}
                        <div className="mt-5 h-[2px] w-full overflow-hidden rounded-full bg-white/8">
                          <motion.div
                            initial={{ x: '-65%' }}
                            animate={
                              prefersReducedMotion ? { x: '0%' } : { x: ['-65%', '100%'] }
                            }
                            transition={{
                              duration: 2.8 + idx * 0.25,
                              repeat: Infinity,
                              ease: 'easeInOut',
                            }}
                            className="h-full w-1/2 rounded-full bg-gradient-to-r from-transparent via-blue-400 to-violet-500"
                          />
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </motion.section>
              );
            })}
          </div>
        </AnimatePresence>
      </div>
    </PageShell>
  );
}
