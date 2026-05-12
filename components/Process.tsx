'use client';

import { motion } from 'framer-motion';
import { Lightbulb, Pencil, Clapperboard, MonitorPlay, Rocket } from 'lucide-react';

const steps = [
  { n: '01', icon: Lightbulb, title: 'Concept & Ideation', desc: 'Every great story begins with a spark — we shape it into a vision.' },
  { n: '02', icon: Pencil, title: 'Pre-Production', desc: 'Storyboarding, design, and planning every cinematic frame.' },
  { n: '03', icon: Clapperboard, title: 'Production', desc: 'Bringing characters, sound, and worlds to vivid life.' },
  { n: '04', icon: MonitorPlay, title: 'Post-Production', desc: 'Polish, refine, perfect — until every moment shines.' },
  { n: '05', icon: Rocket, title: 'Delivery & Beyond', desc: 'Launching stories that travel — and keep creating impact.' },
];

export default function Process() {
  return (
    <section id="process" className="relative py-28 lg:py-40 overflow-hidden bg-cream-50/50">
      <div className="absolute inset-0 luxe-divider opacity-50 h-px top-0" />
      <div className="absolute top-1/2 -translate-y-1/2 left-1/2 -translate-x-1/2 w-[700px] h-[700px] rounded-full blur-3xl bg-lavender-100/30" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        <div className="grid lg:grid-cols-12 gap-10 mb-20 items-end">
          <div className="lg:col-span-6">
            <div className="text-[11px] tracking-[0.42em] uppercase text-ink-500 mb-6 flex items-center gap-3">
              <span className="w-8 h-px bg-ink-500" />
              Our Process
            </div>
            <h2 className="font-serif text-[clamp(2.4rem,5.6vw,5rem)] leading-[1.02] tracking-tightest text-balance">
              Turning ideas into <em className="gradient-text-luxe not-italic">timeless magic.</em>
            </h2>
          </div>
          <div className="lg:col-span-5 lg:col-start-8">
            <p className="text-lg text-ink-500 leading-relaxed">
              Five carefully orchestrated phases — where art, technology, and story meet to create something unforgettable.
            </p>
          </div>
        </div>

        <div className="relative">
          {/* Connector line */}
          <div className="hidden lg:block absolute top-12 left-0 right-0 h-px">
            <svg width="100%" height="2" viewBox="0 0 100 2" preserveAspectRatio="none">
              <motion.line
                x1="0" y1="1" x2="100" y2="1"
                stroke="url(#processG)"
                strokeWidth="0.4"
                strokeDasharray="2 1"
                initial={{ pathLength: 0 }}
                whileInView={{ pathLength: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 2 }}
              />
              <defs>
                <linearGradient id="processG" x1="0" x2="1">
                  <stop offset="0" stopColor="#7C56F5" />
                  <stop offset="1" stopColor="#E0B26A" />
                </linearGradient>
              </defs>
            </svg>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-4">
            {steps.map((step, i) => (
              <motion.div
                key={step.n}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.7, delay: i * 0.12 }}
                className="relative text-center group"
              >
                <div className="relative mx-auto w-24 h-24 mb-6">
                  <div className="absolute inset-0 rounded-full bg-gradient-to-br from-lavender-100 to-peach-200 blur-2xl opacity-60 group-hover:opacity-90 transition" />
                  <div className="relative w-24 h-24 rounded-full glass shadow-luxe flex items-center justify-center group-hover:-translate-y-1 transition-transform duration-500">
                    <step.icon className="w-7 h-7 text-ink-900" />
                  </div>
                  <div className="absolute -top-2 -right-1 w-8 h-8 rounded-full bg-ink-900 text-cream-50 text-xs flex items-center justify-center font-medium">
                    {step.n}
                  </div>
                </div>
                <h3 className="font-serif text-xl text-ink-900 leading-tight mb-2">{step.title}</h3>
                <p className="text-ink-500 text-sm leading-relaxed max-w-[18ch] mx-auto">{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
