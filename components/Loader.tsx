'use client';

import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

const phases = ['Sketch', 'Story', 'Motion', 'Magic'];

export default function Loader() {
  const [done, setDone] = useState(false);
  const [phase, setPhase] = useState(0);
  const [mounted, setMounted] = useState(false);
  const [size, setSize] = useState({ w: 1200, h: 800 });

  useEffect(() => {
    setMounted(true);
    setSize({ w: window.innerWidth, h: window.innerHeight });
    document.documentElement.style.overflow = 'hidden';
    const interval = setInterval(() => {
      setPhase((p) => (p < phases.length - 1 ? p + 1 : p));
    }, 520);
    const timeout = setTimeout(() => {
      setDone(true);
      document.documentElement.style.overflow = '';
      clearInterval(interval);
    }, 2600);
    return () => {
      clearInterval(interval);
      clearTimeout(timeout);
      document.documentElement.style.overflow = '';
    };
  }, []);

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.04, filter: 'blur(12px)' }}
          transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center premium-bg grain"
        >
          <motion.div
            className="absolute -top-40 left-1/4 w-[420px] h-[420px] rounded-full"
            style={{ background: 'radial-gradient(circle, rgba(184,157,255,0.45), transparent 70%)' }}
            animate={{ scale: [1, 1.15, 1], opacity: [0.6, 0.9, 0.6] }}
            transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
          />
          <motion.div
            className="absolute -bottom-40 right-1/4 w-[380px] h-[380px] rounded-full"
            style={{ background: 'radial-gradient(circle, rgba(255,201,168,0.45), transparent 70%)' }}
            animate={{ scale: [1.1, 1, 1.1], opacity: [0.5, 0.8, 0.5] }}
            transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
          />

          {/* Floating particles */}
          {mounted && Array.from({ length: 16 }).map((_, i) => (
            <motion.span
              key={i}
              className="absolute w-1 h-1 rounded-full bg-lavender-400/60"
              initial={{
                x: Math.random() * size.w,
                y: size.h + 20,
                opacity: 0,
              }}
              animate={{
                y: -50,
                opacity: [0, 0.9, 0],
              }}
              transition={{
                duration: 4 + Math.random() * 3,
                repeat: Infinity,
                delay: i * 0.18,
                ease: 'linear',
              }}
            />
          ))}

          <div className="relative z-10 flex flex-col items-center">
            {/* Logo sketch */}
            <motion.svg
              width="180"
              height="120"
              viewBox="0 0 180 120"
              fill="none"
              className="mb-10"
            >
              <motion.path
                d="M28 70 Q28 38 58 38 Q88 38 88 70 Q88 90 58 90 Q28 90 28 70 Z"
                stroke="url(#g1)"
                strokeWidth="2.5"
                fill="none"
                strokeDasharray="240"
                strokeDashoffset="240"
                initial={{ strokeDashoffset: 240 }}
                animate={{ strokeDashoffset: 0 }}
                transition={{ duration: 1.4, ease: 'easeInOut' }}
              />
              <motion.path
                d="M92 70 Q92 38 122 38 Q152 38 152 70 Q152 90 122 90 Q92 90 92 70 Z"
                stroke="url(#g2)"
                strokeWidth="2.5"
                fill="none"
                strokeDasharray="240"
                strokeDashoffset="240"
                initial={{ strokeDashoffset: 240 }}
                animate={{ strokeDashoffset: 0 }}
                transition={{ duration: 1.4, ease: 'easeInOut', delay: 0.25 }}
              />
              <motion.circle
                cx="55"
                cy="62"
                r="4"
                fill="#15101F"
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 1.45, duration: 0.3 }}
              />
              <motion.circle
                cx="118"
                cy="62"
                r="4"
                fill="#15101F"
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 1.55, duration: 0.3 }}
              />
              <defs>
                <linearGradient id="g1" x1="0" x2="1">
                  <stop offset="0" stopColor="#7C56F5" />
                  <stop offset="1" stopColor="#E0B26A" />
                </linearGradient>
                <linearGradient id="g2" x1="0" x2="1">
                  <stop offset="0" stopColor="#E0B26A" />
                  <stop offset="1" stopColor="#7C56F5" />
                </linearGradient>
              </defs>
            </motion.svg>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.7, duration: 0.6 }}
              className="text-[10px] tracking-[0.5em] text-ink-500 uppercase font-sans mb-4"
            >
              BooJoo Studios
            </motion.div>

            <div className="flex items-center gap-3 text-ink-700 font-serif text-lg">
              {phases.map((p, i) => (
                <span key={p} className="flex items-center gap-3">
                  <motion.span
                    animate={{
                      opacity: phase >= i ? 1 : 0.25,
                      letterSpacing: phase === i ? '0.04em' : '0em',
                    }}
                    transition={{ duration: 0.4 }}
                    className={
                      phase === i
                        ? 'gradient-text-luxe italic'
                        : phase > i
                        ? 'text-ink-900'
                        : 'text-ink-400'
                    }
                  >
                    {p}
                  </motion.span>
                  {i < phases.length - 1 && (
                    <motion.span
                      animate={{ opacity: phase > i ? 1 : 0.3 }}
                      className="w-6 h-px bg-ink-400"
                    />
                  )}
                </span>
              ))}
            </div>

            <motion.div
              initial={{ width: 0 }}
              animate={{ width: '180px' }}
              transition={{ duration: 2.4, ease: 'easeInOut' }}
              className="mt-10 h-px bg-gradient-to-r from-transparent via-lavender-500 to-transparent"
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
