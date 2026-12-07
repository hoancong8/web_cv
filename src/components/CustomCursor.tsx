import { useEffect, useState } from 'react';
import { motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion';
import { useTheme } from '../context/ThemeContext';

export function CustomCursor() {
  const prefersReducedMotion = useReducedMotion();
  const { theme } = useTheme();
  const isLight = theme === 'light';
  const [enabled, setEnabled] = useState(false);
  const [hovering, setHovering] = useState(false);
  const [label, setLabel] = useState<string>('');
  const [pressed, setPressed] = useState(false);

  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);
  const ringX = useSpring(cursorX, { stiffness: 320, damping: 28, mass: 0.45 });
  const ringY = useSpring(cursorY, { stiffness: 320, damping: 28, mass: 0.45 });

  useEffect(() => {
    if (prefersReducedMotion) return;
    const finePointer = window.matchMedia('(pointer: fine)').matches;
    if (!finePointer) return;

    setEnabled(true);
    document.body.classList.add('has-custom-cursor');

    const onMove = (e: MouseEvent) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);

      const target = (e.target as HTMLElement | null)?.closest(
        'a, button, [data-magnetic], [data-cursor]'
      ) as HTMLElement | null;

      setHovering(Boolean(target));
      setLabel(target?.dataset.cursor ?? '');
    };

    const onDown = () => setPressed(true);
    const onUp = () => setPressed(false);
    const onLeave = () => {
      cursorX.set(-100);
      cursorY.set(-100);
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    window.addEventListener('mousedown', onDown);
    window.addEventListener('mouseup', onUp);
    document.addEventListener('mouseleave', onLeave);

    return () => {
      document.body.classList.remove('has-custom-cursor');
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mousedown', onDown);
      window.removeEventListener('mouseup', onUp);
      document.removeEventListener('mouseleave', onLeave);
    };
  }, [cursorX, cursorY, prefersReducedMotion]);

  if (!enabled) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-[110]" aria-hidden="true">
      {/* Outer magnetic ring */}
      <motion.div
        style={{
          x: ringX,
          y: ringY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        animate={{
          width: label ? 64 : hovering ? 44 : 28,
          height: label ? 64 : hovering ? 44 : 28,
          scale: pressed ? 0.85 : 1,
          borderColor: hovering
            ? isLight
              ? 'rgba(109, 40, 217, 0.8)'
              : 'rgba(139, 92, 246, 0.85)'
            : isLight
              ? 'rgba(37, 99, 235, 0.55)'
              : 'rgba(96, 165, 250, 0.5)',
          backgroundColor: hovering
            ? isLight
              ? 'rgba(79, 70, 229, 0.16)'
              : 'rgba(99, 102, 241, 0.14)'
            : 'rgba(99, 102, 241, 0)',
        }}
        transition={{ duration: 0.18, ease: 'easeOut' }}
        className="fixed top-0 left-0 flex items-center justify-center rounded-full border backdrop-blur-[1px]"
      >
        {label && (
          <span className="font-mono text-[10px] font-semibold tracking-wider text-slate-900 uppercase dark:text-white">
            {label}
          </span>
        )}
      </motion.div>

      {/* Inner sharp dot */}
      <motion.div
        style={{
          x: cursorX,
          y: cursorY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        animate={{
          scale: hovering ? 0 : pressed ? 1.4 : 1,
          opacity: hovering ? 0 : 1,
        }}
        transition={{ duration: 0.12 }}
        className="fixed top-0 left-0 h-1.5 w-1.5 rounded-full bg-blue-600 shadow-[0_0_12px_rgba(37,99,235,0.75)] dark:bg-blue-400 dark:shadow-[0_0_12px_rgba(96,165,250,0.9)]"
      />
    </div>
  );
}
