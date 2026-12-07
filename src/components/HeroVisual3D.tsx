import { useRef } from 'react';
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from 'framer-motion';
import { Cpu, Layers, ShieldCheck, Smartphone, Wifi } from 'lucide-react';

export function HeroVisual3D() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const prefersReducedMotion = useReducedMotion();

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [10, -10]), {
    stiffness: 180,
    damping: 22,
  });
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-12, 12]), {
    stiffness: 180,
    damping: 22,
  });
  const floatX = useSpring(useTransform(mouseX, [-0.5, 0.5], [-16, 16]), {
    stiffness: 140,
    damping: 24,
  });
  const floatY = useSpring(useTransform(mouseY, [-0.5, 0.5], [-14, 14]), {
    stiffness: 140,
    damping: 24,
  });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (prefersReducedMotion || !containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative mx-auto flex h-[430px] w-full max-w-[440px] items-center justify-center sm:h-[470px]"
      style={{ perspective: '1200px' }}
    >
      {/* Orbital rings */}
      <motion.div
        animate={prefersReducedMotion ? undefined : { rotate: 360 }}
        transition={{ duration: 36, repeat: Infinity, ease: 'linear' }}
        className="pointer-events-none absolute h-[340px] w-[340px] rounded-full border border-dashed border-blue-500/20 sm:h-[380px] sm:w-[380px]"
      />
      <motion.div
        animate={prefersReducedMotion ? undefined : { rotate: -360 }}
        transition={{ duration: 26, repeat: Infinity, ease: 'linear' }}
        className="pointer-events-none absolute h-[265px] w-[265px] rounded-full border border-violet-500/20 sm:h-[300px] sm:w-[300px]"
      />

      {/* Ambient glow behind device */}
      <div className="pointer-events-none absolute h-72 w-72 rounded-full bg-gradient-to-tr from-blue-600/25 via-indigo-500/20 to-violet-600/25 blur-3xl" />

      {/* 3D Tilted Mobile Architecture Mockup */}
      <motion.div
        style={{
          rotateX: prefersReducedMotion ? 0 : rotateX,
          rotateY: prefersReducedMotion ? 0 : rotateY,
          transformStyle: 'preserve-3d',
        }}
        initial={prefersReducedMotion ? undefined : { opacity: 0, scale: 0.92, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.75, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
        className="gradient-border-card relative w-[270px] rounded-[34px] p-4 shadow-[0_30px_80px_-15px_rgba(0,0,0,0.8)] backdrop-blur-xl sm:w-[292px]"
      >
        {/* Top notch & status bar */}
        <div className="mb-4 flex items-center justify-between px-1">
          <span className="font-mono text-[10px] text-zinc-400">FLUTTER // RN</span>
          <div className="h-3.5 w-16 rounded-full border border-white/10 bg-black/60" />
          <Wifi className="h-3.5 w-3.5 text-blue-400" />
        </div>

        {/* Simulated mobile architecture screen */}
        <div className="space-y-3 rounded-2xl border border-white/10 bg-[#08090C]/90 p-3.5">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-gradient-to-br from-blue-500 to-violet-600 text-white">
                <Smartphone className="h-3.5 w-3.5" />
              </span>
              <div>
                <p className="text-[11px] font-bold text-white">Mobile Core</p>
                <p className="font-mono text-[9px] text-emerald-400">● Production Ready</p>
              </div>
            </div>
            <span className="rounded-md border border-blue-500/30 bg-blue-500/10 px-1.5 py-0.5 font-mono text-[9px] text-blue-300">
              v2.6
            </span>
          </div>

          {/* Code snippet block */}
          <div className="rounded-xl border border-white/5 bg-white/[0.02] p-2.5 font-mono text-[10px] leading-relaxed text-zinc-300">
            <p className="text-violet-400">class MobileApp extends StatelessWidget {'{'}</p>
            <p className="pl-2 text-zinc-400">
              state: <span className="text-blue-400">Provider</span>,
            </p>
            <p className="pl-2 text-zinc-400">
              auth: <span className="text-emerald-400">RBAC + Firebase</span>,
            </p>
            <p className="pl-2 text-zinc-400">
              network: <span className="text-indigo-300">RESTful APIs</span>,
            </p>
            <p className="text-violet-400">{'}'}</p>
          </div>

          {/* Layered architecture modules */}
          <div className="grid grid-cols-2 gap-2">
            <div className="rounded-xl border border-white/8 bg-white/[0.03] p-2.5">
              <Layers className="mb-1.5 h-3.5 w-3.5 text-blue-400" />
              <p className="text-[10px] font-semibold text-white">Super App</p>
              <p className="font-mono text-[9px] text-zinc-500">Modular UI</p>
            </div>
            <div className="rounded-xl border border-white/8 bg-white/[0.03] p-2.5">
              <ShieldCheck className="mb-1.5 h-3.5 w-3.5 text-violet-400" />
              <p className="text-[10px] font-semibold text-white">RBAC &amp; QR</p>
              <p className="font-mono text-[9px] text-zinc-500">Auth Flows</p>
            </div>
          </div>
        </div>

        {/* Bottom home bar */}
        <div className="mx-auto mt-3.5 h-1 w-20 rounded-full bg-white/20" />

        {/* Floating Satellite 1 (Top Left) */}
        <motion.div
          style={{
            x: prefersReducedMotion ? 0 : floatX,
            y: prefersReducedMotion ? 0 : floatY,
            transform: 'translateZ(42px)',
          }}
          className="absolute -top-5 -left-10 hidden items-center gap-2 rounded-xl border border-blue-400/25 bg-[#0D1018]/90 px-3 py-2 shadow-[0_12px_30px_rgba(0,0,0,0.65)] backdrop-blur-xl sm:flex"
        >
          <Cpu className="h-3.5 w-3.5 text-blue-400" />
          <span className="font-mono text-[10px] font-medium text-zinc-200">
            Flutter · Dart · RN
          </span>
        </motion.div>

        {/* Floating Satellite 2 (Bottom Right) */}
        <motion.div
          style={{
            x: prefersReducedMotion ? 0 : floatX,
            y: prefersReducedMotion ? 0 : floatY,
            transform: 'translateZ(50px)',
          }}
          className="absolute -right-9 -bottom-4 hidden items-center gap-2 rounded-xl border border-violet-400/25 bg-[#0D1018]/90 px-3 py-2 shadow-[0_12px_30px_rgba(0,0,0,0.65)] backdrop-blur-xl sm:flex"
        >
          <span className="h-2 w-2 rounded-full bg-violet-400 shadow-[0_0_10px_#a78bfa]" />
          <span className="font-mono text-[10px] font-medium text-zinc-200">
            Android Release
          </span>
        </motion.div>
      </motion.div>
    </div>
  );
}
