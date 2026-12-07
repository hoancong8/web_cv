import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { getPortfolioContent } from '../data/portfolio';
import { useLanguage } from '../context/LanguageContext';

export function Preloader() {
  const prefersReducedMotion = useReducedMotion();
  const { lang } = useLanguage();
  const { profile } = getPortfolioContent(lang);
  const [visible, setVisible] = useState(!prefersReducedMotion);

  useEffect(() => {
    if (prefersReducedMotion) {
      setVisible(false);
      return;
    }
    const timer = window.setTimeout(() => setVisible(false), 900);
    return () => window.clearTimeout(timer);
  }, [prefersReducedMotion]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="site-preloader"
          initial={{ clipPath: 'inset(0% 0% 0% 0%)' }}
          exit={{ clipPath: 'inset(0% 0% 100% 0%)' }}
          transition={{ duration: 0.65, ease: [0.76, 0, 0.24, 1] }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#F7F9FC] px-6 dark:bg-[#08090C]"
          aria-hidden="true"
        >
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,rgba(99,102,241,0.14),transparent_55%)] dark:bg-[radial-gradient(circle_at_50%_45%,rgba(99,102,241,0.18),transparent_55%)]" />

          <div className="relative flex flex-col items-center gap-5">
            <motion.div
              initial={{ scale: 0.85, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="flex h-16 w-16 items-center justify-center rounded-2xl border border-slate-900/15 bg-gradient-to-br from-blue-500/15 to-violet-600/15 shadow-[0_0_40px_rgba(99,102,241,0.2)] dark:border-white/15 dark:from-blue-500/20 dark:to-violet-600/20 dark:shadow-[0_0_40px_rgba(99,102,241,0.35)]"
            >
              <span className="font-mono text-lg font-bold tracking-widest text-slate-900 dark:text-white">
                {profile.monogram}
              </span>
            </motion.div>

            <div className="overflow-hidden">
              <motion.p
                initial={{ y: '100%' }}
                animate={{ y: '0%' }}
                transition={{ duration: 0.45, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
                className="font-mono text-xs tracking-[0.28em] text-slate-600 uppercase dark:text-zinc-400"
              >
                {profile.name}
              </motion.p>
            </div>

            <div className="h-[2px] w-48 overflow-hidden rounded-full bg-slate-900/10 dark:bg-white/10">
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.72, ease: [0.65, 0, 0.35, 1] }}
                style={{ transformOrigin: 'left' }}
                className="h-full w-full bg-gradient-to-r from-blue-500 via-indigo-400 to-violet-500"
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
