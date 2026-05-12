'use client';

import { motion, useInView, useMotionValue, useTransform, animate } from 'framer-motion';
import { useEffect, useRef } from 'react';
import { Calendar, Briefcase, Users, Globe2, Eye, Award } from 'lucide-react';

const stats = [
  { icon: Calendar, value: 20, suffix: '+', label: 'Years of Experience' },
  { icon: Briefcase, value: 200, suffix: '+', label: 'Projects Delivered' },
  { icon: Users, value: 80, suffix: '+', label: 'Talented Creators' },
  { icon: Globe2, value: 25, suffix: '+', label: 'Countries Reached' },
  { icon: Eye, value: 1, suffix: 'B+', label: 'Views Across Platforms' },
  { icon: Award, value: 50, suffix: '+', label: 'Awards & Recognitions' },
];

function Counter({ to, suffix }: { to: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: '-50px' });
  const motionVal = useMotionValue(0);
  const rounded = useTransform(motionVal, (l) => Math.round(l).toString());

  useEffect(() => {
    if (inView) {
      const controls = animate(motionVal, to, {
        duration: 2.2,
        ease: [0.22, 1, 0.36, 1],
      });
      return () => controls.stop();
    }
  }, [inView, to, motionVal]);

  return (
    <span ref={ref} className="font-serif text-[clamp(2.6rem,5vw,4.5rem)] tracking-tightest text-ink-900 leading-none flex items-baseline">
      <motion.span>{rounded}</motion.span>
      <span className="text-lavender-500">{suffix}</span>
    </span>
  );
}

export default function Stats() {
  return (
    <section className="relative py-28 lg:py-36 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-cream-50/40 via-cream-100 to-cream-50/40" />
      <div className="absolute top-0 left-1/3 w-[500px] h-[500px] rounded-full blur-3xl bg-lavender-100/40" />
      <div className="absolute bottom-0 right-1/4 w-[400px] h-[400px] rounded-full blur-3xl bg-gold-200/30" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <div className="text-[11px] tracking-[0.42em] uppercase text-ink-500 mb-5">By The Numbers</div>
          <h2 className="font-serif text-[clamp(2rem,4.6vw,3.8rem)] leading-[1.05] tracking-tightest text-balance">
            Stories that <em className="gradient-text-luxe not-italic">travel the world.</em>
          </h2>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 md:gap-5">
          {stats.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.7, delay: i * 0.08 }}
              className="group relative rounded-3xl glass p-6 lg:p-7 shadow-glass hover:shadow-luxe transition-all duration-500"
            >
              <div className="flex items-center justify-between mb-5">
                <div className="w-10 h-10 rounded-xl bg-white/80 flex items-center justify-center shadow">
                  <s.icon className="w-4 h-4 text-ink-900" />
                </div>
                <span className="text-[10px] tracking-[0.32em] uppercase text-ink-500">{String(i + 1).padStart(2, '0')}</span>
              </div>
              <Counter to={s.value} suffix={s.suffix} />
              <div className="text-xs lg:text-sm text-ink-500 mt-3 leading-tight">{s.label}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
