import { useState, type FormEvent } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  ArrowUpRight,
  Check,
  Copy,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react';
import { getPortfolioContent } from '../data/portfolio';
import { useLanguage } from '../context/LanguageContext';
import { PageShell } from '../components/PageShell';
import { Magnetic } from '../components/Magnetic';
import { GitHubIcon } from '../components/GitHubIcon';

export function ContactPage() {
  const prefersReducedMotion = useReducedMotion();
  const { lang } = useLanguage();
  const { profile, ui } = getPortfolioContent(lang);
  const [copiedField, setCopiedField] = useState<'email' | 'phone' | null>(null);
  const [senderName, setSenderName] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');

  const handleCopy = async (text: string, field: 'email' | 'phone') => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedField(field);
      window.setTimeout(() => setCopiedField(null), 1800);
    } catch {
      // Clipboard API may be unavailable in restricted contexts
    }
  };

  const handleComposeMail = (e: FormEvent) => {
    e.preventDefault();
    const mailSubject = encodeURIComponent(
      subject.trim() || `Portfolio Inquiry from ${senderName.trim() || 'Visitor'}`
    );
    const mailBody = encodeURIComponent(
      `${message.trim()}\n\n— ${senderName.trim() || 'Sent from Portfolio Contact'}`
    );
    window.location.href = `mailto:${profile.email}?subject=${mailSubject}&body=${mailBody}`;
  };

  return (
    <PageShell
      index="06"
      eyebrow={ui.contactEyebrow}
      title={ui.contactTitle}
      subtitle={ui.contactSubtitle}
    >
      <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
        {/* Animated Contact Cards */}
        <div className="space-y-4 lg:col-span-6">
          {/* Email Card */}
          <motion.div
            whileHover={prefersReducedMotion ? undefined : { y: -3 }}
            className="gradient-border-card rounded-2xl p-6"
          >
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <span className="flex h-12 w-12 items-center justify-center rounded-xl border border-blue-500/30 bg-blue-500/10 text-blue-400">
                  <Mail className="h-5 w-5" />
                </span>
                <div>
                  <p className="font-mono text-[11px] text-zinc-400 uppercase">{ui.emailLabel}</p>
                  <a
                    href={`mailto:${profile.email}`}
                    className="mt-0.5 block text-base font-bold text-white transition hover:text-blue-400"
                  >
                    {profile.email}
                  </a>
                </div>
              </div>

              <Magnetic strength={0.2}>
                <button
                  type="button"
                  data-cursor="COPY"
                  onClick={() => handleCopy(profile.email, 'email')}
                  className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/[0.04] px-3.5 py-2 font-mono text-xs font-medium text-zinc-200 transition hover:border-blue-400/50 hover:text-white"
                >
                  {copiedField === 'email' ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-400" />
                      <span className="text-emerald-300">{ui.copied}</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5 text-blue-400" />
                      <span>{ui.copyEmail}</span>
                    </>
                  )}
                </button>
              </Magnetic>
            </div>
          </motion.div>

          {/* Phone Card */}
          <motion.div
            whileHover={prefersReducedMotion ? undefined : { y: -3 }}
            className="rounded-2xl border border-white/10 bg-[#0D1017]/80 p-6 transition hover:border-blue-500/40"
          >
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <span className="flex h-12 w-12 items-center justify-center rounded-xl border border-violet-500/30 bg-violet-500/10 text-violet-400">
                  <Phone className="h-5 w-5" />
                </span>
                <div>
                  <p className="font-mono text-[11px] text-zinc-400 uppercase">{ui.phoneLabel}</p>
                  <a
                    href={`tel:${profile.phone}`}
                    className="mt-0.5 block text-base font-bold text-white transition hover:text-violet-300"
                  >
                    {profile.phone}
                  </a>
                </div>
              </div>

              <Magnetic strength={0.2}>
                <button
                  type="button"
                  data-cursor="COPY"
                  onClick={() => handleCopy(profile.phone, 'phone')}
                  className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/[0.04] px-3.5 py-2 font-mono text-xs font-medium text-zinc-200 transition hover:border-violet-400/50 hover:text-white"
                >
                  {copiedField === 'phone' ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-400" />
                      <span className="text-emerald-300">{ui.copied}</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5 text-violet-400" />
                      <span>{ui.copyPhone}</span>
                    </>
                  )}
                </button>
              </Magnetic>
            </div>
          </motion.div>

          {/* GitHub & Location Grid */}
          <div className="grid gap-4 sm:grid-cols-2">
            <motion.a
              whileHover={prefersReducedMotion ? undefined : { y: -3 }}
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="OPEN"
              className="group flex flex-col justify-between rounded-2xl border border-white/10 bg-[#0D1017]/80 p-6 transition hover:border-blue-500/40"
            >
              <div className="flex items-center justify-between">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-white">
                  <GitHubIcon className="h-5 w-5" />
                </span>
                <ArrowUpRight className="h-4 w-4 text-zinc-400 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-blue-400" />
              </div>
              <div className="mt-5">
                <p className="font-mono text-[11px] text-zinc-400 uppercase">{ui.githubLabel}</p>
                <p className="mt-1 text-sm font-bold text-white">{profile.githubHandle}</p>
              </div>
            </motion.a>

            <motion.div
              whileHover={prefersReducedMotion ? undefined : { y: -3 }}
              className="flex flex-col justify-between rounded-2xl border border-white/10 bg-[#0D1017]/80 p-6 transition hover:border-violet-500/40"
            >
              <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-violet-400">
                <MapPin className="h-5 w-5" />
              </span>
              <div className="mt-5">
                <p className="font-mono text-[11px] text-zinc-400 uppercase">{ui.locationLabel}</p>
                <p className="mt-1 text-sm font-bold text-white">{profile.shortLocation}</p>
                <p className="mt-0.5 text-xs text-zinc-500">{profile.district}</p>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Direct Email Interaction Composer */}
        <form
          onSubmit={handleComposeMail}
          className="flex flex-col justify-between rounded-3xl border border-white/10 bg-[#0D1017]/85 p-6 backdrop-blur-xl sm:p-8 lg:col-span-6"
        >
          <div className="space-y-5">
            <div>
              <span className="font-mono text-xs tracking-widest text-blue-400 uppercase">
                {ui.quickMsgEyebrow}
              </span>
              <h2 className="mt-1.5 text-2xl font-bold text-white">{ui.quickMsgTitle}</h2>
              <p className="mt-1 text-xs text-zinc-400">
                {ui.quickMsgHint} {profile.email}.
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <label htmlFor="contact-name" className="block space-y-1.5">
                <span className="font-mono text-[11px] text-zinc-400 uppercase">
                  {ui.formNameLabel}
                </span>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  value={senderName}
                  onChange={(e) => setSenderName(e.target.value)}
                  placeholder={ui.formNamePlaceholder}
                  className="w-full rounded-xl border border-white/10 bg-[#08090C] px-3.5 py-2.5 text-sm text-white placeholder-zinc-600 transition outline-none focus:border-blue-500"
                />
              </label>

              <label htmlFor="contact-subject" className="block space-y-1.5">
                <span className="font-mono text-[11px] text-zinc-400 uppercase">
                  {ui.formSubjectLabel}
                </span>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder={ui.formSubjectPlaceholder}
                  className="w-full rounded-xl border border-white/10 bg-[#08090C] px-3.5 py-2.5 text-sm text-white placeholder-zinc-600 transition outline-none focus:border-blue-500"
                />
              </label>
            </div>

            <label htmlFor="contact-message" className="block space-y-1.5">
              <span className="font-mono text-[11px] text-zinc-400 uppercase">
                {ui.formMessageLabel}
              </span>
              <textarea
                id="contact-message"
                name="message"
                rows={4}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder={ui.formMessagePlaceholder}
                className="w-full resize-none rounded-xl border border-white/10 bg-[#08090C] px-3.5 py-2.5 text-sm text-white placeholder-zinc-600 transition outline-none focus:border-blue-500"
              />
            </label>
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-5">
            <span className="font-mono text-xs text-emerald-400">● {profile.availability}</span>

            <Magnetic>
              <button
                type="submit"
                data-cursor="SEND"
                className="inline-flex items-center gap-2.5 rounded-2xl bg-gradient-to-r from-blue-600 via-indigo-600 to-violet-600 px-6 py-3 text-sm font-bold text-white shadow-[0_10px_30px_-6px_rgba(99,102,241,0.65)] transition hover:opacity-95"
              >
                <span>{ui.formSubmitBtn}</span>
                <Send className="h-4 w-4" />
              </button>
            </Magnetic>
          </div>
        </form>
      </div>
    </PageShell>
  );
}
