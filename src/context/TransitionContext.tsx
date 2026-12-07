import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { getPortfolioContent } from '../data/portfolio';
import { useLanguage } from './LanguageContext';

type TransitionPhase = 'idle' | 'covering' | 'revealing';

interface TransitionContextValue {
  phase: TransitionPhase;
  navigateTo: (path: string) => void;
}

const TransitionContext = createContext<TransitionContextValue | null>(null);

export function TransitionProvider({ children }: { children: ReactNode }) {
  const navigate = useNavigate();
  const location = useLocation();
  const prefersReducedMotion = useReducedMotion();
  const { lang } = useLanguage();
  const content = getPortfolioContent(lang);

  const [phase, setPhase] = useState<TransitionPhase>('idle');
  const [targetLabel, setTargetLabel] = useState({ index: '01', label: content.nav[0].label });
  const timersRef = useRef<number[]>([]);

  const clearTimers = () => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  };

  useEffect(() => () => clearTimers(), []);

  const navigateTo = useCallback(
    (path: string) => {
      if (path === location.pathname) {
        window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
        return;
      }

      const routeMeta = content.nav.find((r) => r.path === path) ?? {
        index: '00',
        label: 'Portfolio',
      };

      if (prefersReducedMotion) {
        navigate(path);
        window.scrollTo(0, 0);
        return;
      }

      clearTimers();
      setTargetLabel({ index: routeMeta.index, label: routeMeta.label });
      setPhase('covering');

      const coverTimer = window.setTimeout(() => {
        navigate(path);
        window.scrollTo(0, 0);
        setPhase('revealing');

        const revealTimer = window.setTimeout(() => {
          setPhase('idle');
        }, 460);
        timersRef.current.push(revealTimer);
      }, 340);

      timersRef.current.push(coverTimer);
    },
    [content.nav, location.pathname, navigate, prefersReducedMotion]
  );

  return (
    <TransitionContext.Provider value={{ phase, navigateTo }}>
      {children}

      <AnimatePresence>
        {phase !== 'idle' && (
          <motion.div
            key="route-curtain"
            aria-hidden="true"
            initial={{ clipPath: 'inset(100% 0% 0% 0%)' }}
            animate={
              phase === 'covering'
                ? { clipPath: 'inset(0% 0% 0% 0%)' }
                : { clipPath: 'inset(0% 0% 100% 0%)' }
            }
            exit={{ opacity: 0 }}
            transition={{
              duration: phase === 'covering' ? 0.34 : 0.44,
              ease: [0.76, 0, 0.24, 1],
            }}
            className="fixed inset-0 z-[90] flex flex-col items-center justify-center overflow-hidden bg-[#F7F9FC] pointer-events-auto dark:bg-[#08090C]"
          >
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,rgba(59,130,246,0.15),transparent_55%),radial-gradient(circle_at_70%_70%,rgba(139,92,246,0.15),transparent_55%)] dark:bg-[radial-gradient(circle_at_30%_30%,rgba(59,130,246,0.22),transparent_55%),radial-gradient(circle_at_70%_70%,rgba(139,92,246,0.22),transparent_55%)]" />
            <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-blue-500/60 to-transparent" />

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.24, ease: 'easeOut' }}
              className="relative flex flex-col items-center gap-3 text-center"
            >
              <span className="font-mono text-xs tracking-[0.35em] text-blue-600 uppercase dark:text-blue-400">
                {targetLabel.index} // {content.ui.navigating}
              </span>
              <span className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-5xl dark:text-white">
                {targetLabel.label}
              </span>
              <div className="mt-2 h-[2px] w-36 overflow-hidden rounded-full bg-slate-900/10 dark:bg-white/10">
                <motion.div
                  initial={{ x: '-100%' }}
                  animate={{ x: '100%' }}
                  transition={{ duration: 0.65, ease: 'easeInOut' }}
                  className="h-full w-full bg-gradient-to-r from-blue-500 via-indigo-400 to-violet-500"
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </TransitionContext.Provider>
  );
}

export function usePageTransition() {
  const ctx = useContext(TransitionContext);
  if (!ctx) {
    throw new Error('usePageTransition must be used inside TransitionProvider');
  }
  return ctx;
}
