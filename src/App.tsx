import { lazy, Suspense, useEffect, type ComponentType } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import { LanguageProvider, useLanguage } from './context/LanguageContext';
import { ThemeProvider } from './context/ThemeContext';
import { TransitionProvider } from './context/TransitionContext';
import { getPortfolioContent } from './data/portfolio';
import { Preloader } from './components/Preloader';
import { AmbientBackdrop } from './components/AmbientBackdrop';
import { CustomCursor } from './components/CustomCursor';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';

const loadAbout = () => import('./pages/AboutPage').then((m) => ({ default: m.AboutPage }));
const loadExperience = () =>
  import('./pages/ExperiencePage').then((m) => ({ default: m.ExperiencePage }));
const loadProjects = () =>
  import('./pages/ProjectsPage').then((m) => ({ default: m.ProjectsPage }));
const loadSkills = () => import('./pages/SkillsPage').then((m) => ({ default: m.SkillsPage }));
const loadContact = () =>
  import('./pages/ContactPage').then((m) => ({ default: m.ContactPage }));

const AboutPage = lazy(loadAbout);
const ExperiencePage = lazy(loadExperience);
const ProjectsPage = lazy(loadProjects);
const SkillsPage = lazy(loadSkills);
const ContactPage = lazy(loadContact);

function RouteFallback() {
  const { lang } = useLanguage();
  const { ui } = getPortfolioContent(lang);
  return (
    <div className="relative z-10 flex min-h-screen w-full items-center justify-center">
      <span className="font-mono text-xs tracking-[0.3em] text-blue-600 uppercase dark:text-blue-400">
        {ui.loading}
      </span>
    </div>
  );
}

function withRouteSuspense(Component: ComponentType) {
  return (
    <Suspense fallback={<RouteFallback />}>
      <Component />
    </Suspense>
  );
}

function AnimatedRoutes() {
  const location = useLocation();

  useEffect(() => {
    const timer = window.setTimeout(() => {
      void Promise.all([
        loadAbout(),
        loadExperience(),
        loadProjects(),
        loadSkills(),
        loadContact(),
      ]);
    }, 950);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<HomePage />} />
        <Route path="/about" element={withRouteSuspense(AboutPage)} />
        <Route path="/experience" element={withRouteSuspense(ExperiencePage)} />
        <Route path="/projects" element={withRouteSuspense(ProjectsPage)} />
        <Route path="/skills" element={withRouteSuspense(SkillsPage)} />
        <Route path="/contact" element={withRouteSuspense(ContactPage)} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </AnimatePresence>
  );
}

export function App() {
  return (
    <BrowserRouter>
      <ThemeProvider>
        <LanguageProvider>
          <TransitionProvider>
            <Preloader />
            <CustomCursor />
            <AmbientBackdrop />
            <div className="relative flex min-h-screen w-full flex-col overflow-x-clip bg-[#F7F9FC] text-slate-900 transition-colors duration-300 dark:bg-[#08090C] dark:text-[#F4F5F8]">
              <Navbar />
              <div className="w-full flex-1">
                <AnimatedRoutes />
              </div>
              <Footer />
            </div>
          </TransitionProvider>
        </LanguageProvider>
      </ThemeProvider>
    </BrowserRouter>
  );
}

export default App;
