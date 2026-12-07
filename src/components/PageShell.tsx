import type { ReactNode } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { usePageTransition } from '../context/TransitionContext';
import { TextReveal } from './TextReveal';

interface PageShellProps {
  children: ReactNode;
  index?: string;
  eyebrow?: string;
  title?: string;
  subtitle?: string;
}

export function PageShell({
  children,
  index,
  eyebrow,
  title,
  subtitle,
}: PageShellProps) {
  const { phase } = usePageTransition();
  const prefersReducedMotion = useReducedMotion();
  const isCovering = phase === 'covering';

  return (
    <motion.main
      initial={
        prefersReducedMotion
          ? { opacity: 1 }
          : { opacity: 0, scale: 0.985, clipPath: 'inset(2% 0% 0% 0%)' }
      }
      animate={
        isCovering && !prefersReducedMotion
          ? { opacity: 0.25, scale: 0.955 }
          : { opacity: 1, scale: 1, clipPath: 'inset(0% 0% 0% 0%)' }
      }
      exit={
        prefersReducedMotion
          ? { opacity: 0 }
          : { opacity: 0, scale: 0.97, transition: { duration: 0.2 } }
      }
      transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
      className="relative z-10 min-h-screen w-full overflow-x-clip pt-24 pb-24"
    >
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8">
        {title && (
          <header className="mb-14 border-b border-slate-900/10 pt-8 pb-10 dark:border-white/10">
            {eyebrow && (
              <motion.div
                initial={prefersReducedMotion ? undefined : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45 }}
                className="mb-4 flex items-center gap-3 font-mono text-xs tracking-[0.26em] text-blue-600 uppercase dark:text-blue-400"
              >
                {index && (
                  <span className="rounded-md border border-blue-600/25 bg-blue-500/10 px-2 py-0.5 text-blue-700 dark:border-blue-500/30 dark:text-blue-300">
                    {index}
                  </span>
                )}
                <span>{eyebrow}</span>
              </motion.div>
            )}

            <TextReveal
              text={title}
              delay={0.06}
              className="text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl lg:text-6xl dark:text-white"
            />

            {subtitle && (
              <motion.p
                initial={prefersReducedMotion ? undefined : { opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.18 }}
                className="mt-5 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg dark:text-zinc-400"
              >
                {subtitle}
              </motion.p>
            )}
          </header>
        )}

        {children}
      </div>
    </motion.main>
  );
}
