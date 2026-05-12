'use client';

import { motion } from 'framer-motion';

const studios = ['Disney', 'Netflix', 'Prime Video', 'Sony', 'Nickelodeon', 'YouTube', 'BBC', 'HBO', 'Cartoon Network'];

export default function TrustedBy() {
  return (
    <section className="relative py-16 lg:py-20 border-y border-ink-900/5 bg-cream-50/40 overflow-hidden">
      <div className="absolute inset-0 luxe-divider opacity-50 h-px top-0" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        <div className="grid lg:grid-cols-12 items-center gap-8">
          <div className="lg:col-span-3">
            <div className="text-[10px] tracking-[0.42em] uppercase text-ink-500 mb-2">Trusted By</div>
            <div className="font-serif text-2xl text-ink-900">Creative leaders worldwide</div>
          </div>
          <div className="lg:col-span-9 marquee-mask overflow-hidden">
            <motion.div
              animate={{ x: ['0%', '-50%'] }}
              transition={{ duration: 35, repeat: Infinity, ease: 'linear' }}
              className="flex gap-14 whitespace-nowrap items-center"
            >
              {[...studios, ...studios].map((s, i) => (
                <span
                  key={`${s}-${i}`}
                  className="font-serif text-2xl md:text-3xl text-ink-700 hover:text-ink-900 transition-colors tracking-tight italic"
                >
                  {s}
                </span>
              ))}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
