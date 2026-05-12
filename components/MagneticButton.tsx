'use client';

import { motion, useMotionValue, useSpring } from 'framer-motion';
import { ReactNode, useRef } from 'react';

type Props = {
  children: ReactNode;
  className?: string;
  onClick?: () => void;
  href?: string;
  variant?: 'primary' | 'ghost' | 'gold';
};

export default function MagneticButton({
  children,
  className = '',
  onClick,
  href,
  variant = 'primary',
}: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 220, damping: 22, mass: 0.4 });
  const sy = useSpring(y, { stiffness: 220, damping: 22, mass: 0.4 });

  const handleMove = (e: React.MouseEvent) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const mx = e.clientX - (r.left + r.width / 2);
    const my = e.clientY - (r.top + r.height / 2);
    x.set(mx * 0.25);
    y.set(my * 0.35);
  };

  const handleLeave = () => {
    x.set(0);
    y.set(0);
  };

  const variants = {
    primary:
      'bg-ink-900 text-cream-50 hover:bg-ink-700 shadow-luxe',
    ghost:
      'bg-white/70 text-ink-900 backdrop-blur-md border border-white/80 hover:bg-white shadow-glass',
    gold:
      'bg-gradient-to-r from-gold-300 via-gold-400 to-gold-300 text-ink-900 shadow-gold-glow hover:brightness-105',
  } as const;

  const Wrapper: React.ElementType = href ? 'a' : 'button';

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      style={{ x: sx, y: sy }}
      className="inline-block"
    >
      <Wrapper
        href={href}
        onClick={onClick}
        className={`group relative inline-flex items-center gap-3 rounded-full px-7 py-3.5 text-sm font-medium tracking-wide transition-all duration-300 ${variants[variant]} ${className}`}
      >
        <span className="relative z-10">{children}</span>
        <span className="absolute inset-0 rounded-full bg-gradient-to-r from-lavender-400/0 via-lavender-400/20 to-lavender-400/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      </Wrapper>
    </motion.div>
  );
}
