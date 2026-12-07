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
          <header className="mb-14 border-b border-white/10 pt-8 pb-10">
            {eyebrow && (
              <motion.div
                initial={prefersReducedMotion ? undefined : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45 }}
                className="mb-4 flex items-center gap-3 font-mono text-xs tracking-[0.26em] text-blue-400 uppercase"
              >
                {index && (
                  <span className="rounded-md border border-blue-500/30 bg-blue-500/10 px-2 py-0.5 text-blue-300">
                    {index}
                  </span>
                )}
                <span>{eyebrow}</span>
              </motion.div>
            )}

            <TextReveal
              text={title}
              delay={0.06}
              className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl"
            />

            {subtitle && (
              <motion.p
                initial={prefersReducedMotion ? undefined : { opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.18 }}
                className="mt-5 max-w-2xl text-base leading-relaxed text-zinc-400 sm:text-lg"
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
