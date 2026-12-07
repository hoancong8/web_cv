import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
} from 'framer-motion';
import { Globe, Menu, X } from 'lucide-react';
import { getPortfolioContent } from '../data/portfolio';
import { useLanguage, type Language } from '../context/LanguageContext';
import { usePageTransition } from '../context/TransitionContext';
import { Magnetic } from './Magnetic';

function LanguageSwitch({
  layoutGroupId,
}: {
  layoutGroupId: string;
}) {
  const { lang, setLang } = useLanguage();
  const prefersReducedMotion = useReducedMotion();

  return (
    <div
      role="group"
      aria-label="Language switch"
      className="inline-flex items-center gap-0.5 rounded-xl border border-white/10 bg-white/[0.04] p-0.5 backdrop-blur-md"
    >
      <Globe className="mx-1.5 h-3.5 w-3.5 text-blue-400" aria-hidden="true" />
      {(['en', 'vi'] as Language[]).map((code) => {
        const active = lang === code;
        return (
          <button
            key={code}
            type="button"
            onClick={() => setLang(code)}
            aria-pressed={active}
            data-cursor={code.toUpperCase()}
            className={`relative isolate rounded-lg px-2.5 py-1 font-mono text-[11px] font-semibold uppercase transition-colors ${
              active ? 'text-white' : 'text-zinc-400 hover:text-zinc-200'
            }`}
          >
            {active && (
              <motion.span
                layoutId={layoutGroupId}
                transition={
                  prefersReducedMotion
                    ? { duration: 0 }
                    : { type: 'spring', stiffness: 420, damping: 32 }
                }
                className="absolute inset-0 z-0 rounded-lg border border-blue-400/35 bg-gradient-to-r from-blue-500/30 to-violet-500/30"
              />
            )}
            <span className="relative z-10">{code.toUpperCase()}</span>
          </button>
        );
      })}
    </div>
  );
}

export function Navbar() {
  const location = useLocation();
  const { navigateTo } = usePageTransition();
  const { lang } = useLanguage();
  const { nav, profile } = getPortfolioContent(lang);
  const prefersReducedMotion = useReducedMotion();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 32,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [mobileOpen]);

  const handleNav = (path: string) => {
    setMobileOpen(false);
    navigateTo(path);
  };

  return (
    <>
      {/* Scroll progress indicator */}
      <motion.div
        style={{ scaleX, transformOrigin: '0%' }}
        className="fixed top-0 right-0 left-0 z-[70] h-[2px] bg-gradient-to-r from-blue-500 via-indigo-400 to-violet-500"
        aria-hidden="true"
      />

      <header className="fixed inset-x-0 top-0 z-[60] w-full px-4 pt-4 sm:px-8">
        <div
          className={`mx-auto flex w-full max-w-7xl items-center justify-between gap-3 rounded-2xl px-4 py-2.5 transition-all duration-300 sm:px-6 ${
            scrolled
              ? 'border border-white/10 bg-[#08090C]/75 shadow-[0_14px_40px_rgba(0,0,0,0.55)] backdrop-blur-xl'
              : 'border border-transparent bg-transparent'
          }`}
        >
          {/* Brand Monogram */}
          <Magnetic strength={0.2}>
            <button
              type="button"
              onClick={() => handleNav('/')}
              data-cursor="HOME"
              className="group flex items-center gap-3 text-left focus:outline-none"
            >
              <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/15 bg-gradient-to-br from-blue-500/20 to-violet-500/20 font-mono text-xs font-bold tracking-wider text-white transition group-hover:border-blue-400/50 group-hover:shadow-[0_0_20px_rgba(99,102,241,0.4)]">
                {profile.monogram}
              </span>
              <div className="hidden sm:block">
                <span className="block text-xs font-bold tracking-wider text-white uppercase">
                  {profile.displayName}
                </span>
                <span className="flex items-center gap-1.5 font-mono text-[10px] text-zinc-400">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 shadow-[0_0_8px_#34d399]" />
                  {profile.navSubtitle}
                </span>
              </div>
            </button>
          </Magnetic>

          {/* Desktop Navigation + Language Switch */}
          <div className="hidden items-center gap-3 lg:flex">
            <nav aria-label="Primary Navigation" className="flex items-center gap-1">
              {nav.map((route) => {
                const active = location.pathname === route.path;
                return (
                  <button
                    key={route.path}
                    type="button"
                    onClick={() => handleNav(route.path)}
                    className={`relative isolate rounded-xl px-3.5 py-2 text-xs font-semibold tracking-wide transition-colors ${
                      active ? 'text-white' : 'text-zinc-400 hover:text-white'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="nav-active-pill"
                        transition={
                          prefersReducedMotion
                            ? { duration: 0 }
                            : { type: 'spring', stiffness: 380, damping: 32 }
                        }
                        className="absolute inset-0 z-0 rounded-xl border border-white/12 bg-gradient-to-r from-blue-500/20 via-indigo-500/20 to-violet-500/20 shadow-[0_0_24px_rgba(99,102,241,0.25)]"
                      />
                    )}
                    <span className="relative z-10">
                      <span className="mr-1.5 font-mono text-[10px] text-blue-400/80">
                        {route.index}
                      </span>
                      {route.label}
                    </span>
                  </button>
                );
              })}
            </nav>

            <LanguageSwitch layoutGroupId="lang-pill-desktop" />
          </div>

          {/* Mobile Controls: Language Switch + Drawer Toggle */}
          <div className="flex items-center gap-2 lg:hidden">
            <LanguageSwitch layoutGroupId="lang-pill-mobile-bar" />

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-white transition hover:border-blue-400/50"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            key="mobile-nav"
            initial={{ opacity: 0, clipPath: 'inset(0% 0% 100% 0%)' }}
            animate={{ opacity: 1, clipPath: 'inset(0% 0% 0% 0%)' }}
            exit={{ opacity: 0, clipPath: 'inset(0% 0% 100% 0%)' }}
            transition={{ duration: 0.38, ease: [0.76, 0, 0.24, 1] }}
            className="fixed inset-0 z-[55] flex flex-col justify-between bg-[#08090C]/95 px-6 pt-24 pb-10 backdrop-blur-2xl lg:hidden"
          >
            <nav aria-label="Mobile Navigation" className="flex flex-col gap-3">
              {nav.map((route, idx) => {
                const active = location.pathname === route.path;
                return (
                  <motion.button
                    key={route.path}
                    type="button"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.05 * idx + 0.08, duration: 0.35 }}
                    onClick={() => handleNav(route.path)}
                    className={`flex items-baseline justify-between border-b border-white/10 py-3.5 text-left ${
                      active ? 'text-white' : 'text-zinc-400'
                    }`}
                  >
                    <span className="text-2xl font-bold tracking-tight">{route.label}</span>
                    <span className="font-mono text-xs text-blue-400">{route.index}</span>
                  </motion.button>
                );
              })}
            </nav>

            <div className="space-y-1.5 border-t border-white/10 pt-5 font-mono text-xs text-zinc-400">
              <p className="text-zinc-200">{profile.email}</p>
              <p>{profile.location}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
