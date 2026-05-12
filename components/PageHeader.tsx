'use client';

import { motion } from 'framer-motion';
import { ReactNode } from 'react';

export default function PageHeader({
  eyebrow,
  title,
  sub,
}: {
  eyebrow: string;
  title: ReactNode;
  sub?: string;
}) {
  return (
    <section className="relative pt-40 lg:pt-52 pb-16 lg:pb-24 overflow-hidden premium-bg grain">
      <div className="blob bg-lavender-200 w-[500px] h-[500px] -top-32 -left-32" />
      <div className="blob bg-peach-200 w-[460px] h-[460px] top-32 -right-32" />

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 2.7 }}
          className="text-[11px] tracking-[0.5em] uppercase text-ink-500 mb-7"
        >
          {eyebrow}
        </motion.div>
        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 2.85 }}
          className="font-serif text-[clamp(2.6rem,7vw,6rem)] leading-[0.98] tracking-tightest text-ink-900 text-balance"
        >
          {title}
        </motion.h1>
        {sub && (
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.9, delay: 3 }}
            className="mt-7 text-lg text-ink-500 max-w-2xl mx-auto leading-relaxed text-pretty"
          >
            {sub}
          </motion.p>
        )}
      </div>
    </section>
  );
}
