import { useEffect, useRef } from 'react';
import { motion, useMotionTemplate, useMotionValue, useReducedMotion, useSpring } from 'framer-motion';
import { useTheme } from '../context/ThemeContext';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  alpha: number;
}

export function AmbientBackdrop() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const prefersReducedMotion = useReducedMotion();
  const { theme } = useTheme();
  const themeRef = useRef(theme);

  useEffect(() => {
    themeRef.current = theme;
  }, [theme]);

  const mouseX = useMotionValue(-500);
  const mouseY = useMotionValue(-500);
  const smoothX = useSpring(mouseX, { stiffness: 120, damping: 24, mass: 0.6 });
  const smoothY = useSpring(mouseY, { stiffness: 120, damping: 24, mass: 0.6 });

  const spotlightBg = useMotionTemplate`radial-gradient(620px circle at ${smoothX}px ${smoothY}px, ${
    theme === 'light' ? 'rgba(79, 70, 229, 0.08)' : 'rgba(99, 102, 241, 0.13)'
  }, ${
    theme === 'light' ? 'rgba(59, 130, 246, 0.03)' : 'rgba(59, 130, 246, 0.05)'
  } 38%, transparent 72%)`;

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    };
    window.addEventListener('mousemove', onMove, { passive: true });
    return () => window.removeEventListener('mousemove', onMove);
  }, [mouseX, mouseY]);

  useEffect(() => {
    if (prefersReducedMotion) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId = 0;
    let width = window.innerWidth;
    let height = window.innerHeight;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const pointer = { x: -999, y: -999 };
    const onPointer = (e: MouseEvent) => {
      pointer.x = e.clientX;
      pointer.y = e.clientY;
    };
    window.addEventListener('mousemove', onPointer, { passive: true });

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener('resize', resize, { passive: true });

    const count = width < 768 ? 22 : 42;
    const particles: Particle[] = Array.from({ length: count }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.35,
      vy: (Math.random() - 0.5) * 0.35,
      r: Math.random() * 1.4 + 0.6,
      alpha: Math.random() * 0.45 + 0.15,
    }));

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;

        if (p.x < 0) p.x = width;
        if (p.x > width) p.x = 0;
        if (p.y < 0) p.y = height;
        if (p.y > height) p.y = 0;

        // Subtle pointer interaction
        const dx = p.x - pointer.x;
        const dy = p.y - pointer.y;
        const dist = Math.hypot(dx, dy);
        if (dist > 0 && dist < 130) {
          const force = (130 - dist) / 130;
          p.x += (dx / dist) * force * 0.7;
          p.y += (dy / dist) * force * 0.7;
        }

        const isLight = themeRef.current === 'light';
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = isLight
          ? `rgba(79, 70, 229, ${p.alpha * 0.7})`
          : `rgba(148, 163, 255, ${p.alpha})`;
        ctx.fill();

        // Subtle connecting lines near neighbors
        for (let j = i + 1; j < particles.length; j++) {
          const q = particles[j];
          const nd = Math.hypot(p.x - q.x, p.y - q.y);
          if (nd < 115) {
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.strokeStyle = isLight
              ? `rgba(79, 70, 229, ${(1 - nd / 115) * 0.13})`
              : `rgba(99, 102, 241, ${(1 - nd / 115) * 0.11})`;
            ctx.lineWidth = 0.7;
            ctx.stroke();
          }
        }
      }

      animId = window.requestAnimationFrame(render);
    };

    animId = window.requestAnimationFrame(render);

    return () => {
      window.cancelAnimationFrame(animId);
      window.removeEventListener('mousemove', onPointer);
      window.removeEventListener('resize', resize);
    };
  }, [prefersReducedMotion]);

  return (
    <div className="pointer-events-none fixed inset-0 z-0 h-full w-full overflow-hidden" aria-hidden="true">
      {/* Subtle architectural line grid */}
      <div className="architectural-grid absolute inset-0 opacity-70" />

      {/* Animated ambient orbs */}
      <motion.div
        animate={
          prefersReducedMotion
            ? undefined
            : { x: [0, 40, -25, 0], y: [0, -30, 20, 0], scale: [1, 1.08, 0.96, 1] }
        }
        transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute -top-40 -left-32 h-[520px] w-[520px] rounded-full bg-blue-400/18 blur-[130px] dark:bg-blue-600/15"
      />
      <motion.div
        animate={
          prefersReducedMotion
            ? undefined
            : { x: [0, -35, 25, 0], y: [0, 35, -20, 0], scale: [1, 0.94, 1.07, 1] }
        }
        transition={{ duration: 22, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute top-1/3 -right-40 h-[560px] w-[560px] rounded-full bg-violet-400/18 blur-[140px] dark:bg-violet-600/14"
      />
      <div className="absolute -bottom-48 left-1/3 h-[420px] w-[420px] rounded-full bg-indigo-400/14 blur-[120px] dark:bg-indigo-500/10" />

      {/* Interactive particles */}
      {!prefersReducedMotion && (
        <canvas ref={canvasRef} className="absolute inset-0 h-full w-full opacity-80" />
      )}

      {/* Mouse-following spotlight */}
      <motion.div
        style={{ background: spotlightBg }}
        className="absolute inset-0 hidden md:block"
      />
    </div>
  );
}
