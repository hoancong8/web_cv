import { ArrowUpRight, Mail, Phone } from 'lucide-react';
import { getPortfolioContent } from '../data/portfolio';
import { useLanguage } from '../context/LanguageContext';
import { usePageTransition } from '../context/TransitionContext';
import { GitHubIcon } from './GitHubIcon';

export function Footer() {
  const { navigateTo } = usePageTransition();
  const { lang } = useLanguage();
  const { nav, profile } = getPortfolioContent(lang);

  return (
    <footer className="relative z-10 w-full border-t border-white/10 bg-[#08090C]/80 backdrop-blur-md">
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-8 px-6 py-12 sm:px-8 md:flex-row md:items-end md:justify-between">
        <div className="space-y-3">
          <div className="flex items-center gap-3">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/15 bg-white/5 font-mono text-xs font-bold text-white">
              {profile.monogram}
            </span>
            <span className="text-sm font-bold tracking-wide text-white uppercase">
              {profile.name}
            </span>
          </div>
          <p className="max-w-md text-sm text-zinc-400">
            {profile.role} · {profile.location}
          </p>
          <p className="font-mono text-xs text-zinc-500">
            Flutter · Dart · React Native · REST APIs · Firebase
          </p>
        </div>

        <div className="flex flex-col gap-5 md:items-end">
          <div className="flex flex-wrap gap-x-5 gap-y-2 text-xs font-medium text-zinc-400">
            {nav.map((route) => (
              <button
                key={route.path}
                type="button"
                onClick={() => navigateTo(route.path)}
                className="transition-colors hover:text-white"
              >
                {route.label}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-4 text-xs text-zinc-400">
            <a
              href={`mailto:${profile.email}`}
              className="inline-flex items-center gap-1.5 transition hover:text-blue-400"
            >
              <Mail className="h-3.5 w-3.5" />
              <span>{profile.email}</span>
            </a>
            <a
              href={`tel:${profile.phone}`}
              className="inline-flex items-center gap-1.5 transition hover:text-blue-400"
            >
              <Phone className="h-3.5 w-3.5" />
              <span>{profile.phone}</span>
            </a>
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 transition hover:text-violet-400"
            >
              <GitHubIcon className="h-3.5 w-3.5" />
              <span>GitHub</span>
              <ArrowUpRight className="h-3 w-3" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
