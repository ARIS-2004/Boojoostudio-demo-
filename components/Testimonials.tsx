'use client';

import { motion } from 'framer-motion';
import { Quote, Star } from 'lucide-react';

const items = [
  {
    quote: 'BooJoo brought a soul to our brand world — the kind of magic that takes a hundred meetings to articulate, delivered in the first cut.',
    name: 'Anaya Mehta',
    role: 'VP, Family Content · Streaming Network',
    accent: 'from-lavender-200 to-peach-200',
  },
  {
    quote: 'Their AI-assisted pipeline turned 12 weeks of post into 4 — without a single shortcut on craft. Genuinely unmatched.',
    name: 'Liam Park',
    role: 'Executive Producer · Feature Animation',
    accent: 'from-gold-200 to-lavender-200',
  },
  {
    quote: 'A studio with the heart of Pixar and the cadence of a modern tech team. Rare combination, exceptional outcome.',
    name: 'Sara Nakamura',
    role: 'Head of IP · Global Media Group',
    accent: 'from-peach-200 to-gold-200',
  },
];

export default function Testimonials() {
  return (
    <section className="relative py-28 lg:py-36 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-cream-100 via-cream-50 to-cream-100" />
      <div className="absolute -top-20 right-0 w-[400px] h-[400px] rounded-full blur-3xl bg-lavender-100/50" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        <div className="grid lg:grid-cols-12 gap-10 mb-16 items-end">
          <div className="lg:col-span-7">
            <div className="text-[11px] tracking-[0.42em] uppercase text-ink-500 mb-6 flex items-center gap-3">
              <span className="w-8 h-px bg-ink-500" /> Voices
            </div>
            <h2 className="font-serif text-[clamp(2.2rem,5vw,4.5rem)] leading-[1.02] tracking-tightest text-balance">
              Words from <em className="gradient-text-luxe not-italic">collaborators</em> who've built worlds with us.
            </h2>
          </div>
          <div className="lg:col-span-4 lg:col-start-9">
            <div className="flex items-center gap-2 text-gold-400 mb-2">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-current" />
              ))}
            </div>
            <p className="text-ink-500">A 4.9 average across 200+ collaborations.</p>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {items.map((t, i) => (
            <motion.figure
              key={t.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.7, delay: i * 0.12 }}
              className="relative rounded-3xl glass p-7 shadow-glass overflow-hidden"
            >
              <div className={`absolute -top-16 -right-16 w-44 h-44 rounded-full bg-gradient-to-br ${t.accent} blur-3xl opacity-50`} />
              <Quote className="relative w-7 h-7 text-lavender-500 mb-5" />
              <blockquote className="relative font-serif text-xl leading-snug text-ink-900 tracking-tight text-pretty">
                "{t.quote}"
              </blockquote>
              <figcaption className="relative mt-7 pt-5 border-t border-ink-900/10">
                <div className="text-ink-900 font-medium">{t.name}</div>
                <div className="text-xs text-ink-500 mt-0.5">{t.role}</div>
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  );
}
