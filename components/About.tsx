'use client';

import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import Image from 'next/image';
import { Quote, MapPin, Sparkles } from 'lucide-react';

export default function About() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const y1 = useTransform(scrollYProgress, [0, 1], [60, -60]);
  const y2 = useTransform(scrollYProgress, [0, 1], [-30, 60]);

  return (
    <section ref={ref} id="about" className="relative py-28 lg:py-40 overflow-hidden">
      <div className="absolute -top-40 -left-20 w-[480px] h-[480px] rounded-full blur-3xl bg-lavender-100 opacity-60" />
      <div className="absolute -bottom-40 -right-20 w-[480px] h-[480px] rounded-full blur-3xl bg-peach-200/60" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        <div className="grid lg:grid-cols-12 gap-14 lg:gap-20">
          {/* Visual column */}
          <div className="lg:col-span-5 relative order-2 lg:order-1">
            <motion.div style={{ y: y1 }} className="relative">
              <div className="relative aspect-[4/5] rounded-[2rem] overflow-hidden ring-luxe">
                <Image
                  src="https://images.unsplash.com/photo-1540569014015-19a7be504e3a?q=80&w=1200&auto=format&fit=crop"
                  alt="Mani — founder portrait"
                  fill
                  className="object-cover grayscale-[0.15]"
                  sizes="(max-width: 1024px) 100vw, 40vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink-900/50 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-6 text-cream-50">
                  <div className="text-[10px] tracking-[0.42em] uppercase opacity-80">Founder</div>
                  <div className="font-serif text-3xl mt-1">Mani</div>
                  <div className="text-xs opacity-80 mt-1 flex items-center gap-1.5">
                    <MapPin className="w-3 h-3" /> India · Singapore · Malaysia · Australia
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div
              style={{ y: y2 }}
              className="absolute -right-6 -bottom-10 w-56 glass rounded-2xl p-5 shadow-luxe hidden md:block"
            >
              <Quote className="w-5 h-5 text-lavender-500 mb-3" />
              <p className="text-sm text-ink-700 italic leading-relaxed">
                Storytelling with soul — powered by experience, driven by passion, turbocharged with tech.
              </p>
              <div className="mt-3 text-[11px] tracking-[0.32em] uppercase text-ink-500">— Mani</div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="absolute -left-6 top-12 hidden md:flex glass rounded-2xl px-4 py-3 items-center gap-3 shadow-luxe"
            >
              <Sparkles className="w-4 h-4 text-gold-400" />
              <div>
                <div className="font-serif text-2xl leading-none text-ink-900">20<span className="text-lavender-500">+</span></div>
                <div className="text-[10px] tracking-widest uppercase text-ink-500 mt-1">Years of magic</div>
              </div>
            </motion.div>
          </div>

          {/* Content */}
          <div className="lg:col-span-7 order-1 lg:order-2">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.8 }}
              className="text-[11px] tracking-[0.42em] uppercase text-ink-500 mb-6 flex items-center gap-3"
            >
              <span className="w-8 h-px bg-ink-500" />
              About BooJoo
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.9 }}
              className="font-serif text-[clamp(2.4rem,5.2vw,4.5rem)] leading-[1.02] tracking-tightest text-ink-900 text-balance"
            >
              Bringing <em className="gradient-text-luxe not-italic">imagination</em> to life — with heart, craft, and code.
            </motion.h2>

            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.9, delay: 0.2 }}
              className="mt-10 space-y-6 text-lg text-ink-500 leading-relaxed max-w-2xl"
            >
              <p>
                Founded by <span className="text-ink-900 font-medium">Mani</span> — a passionate storyteller with two decades of animation across India, Singapore, Malaysia, and Australia — BooJoo is a creative powerhouse for original animated IPs that entertain, inspire, and leave a lasting smile.
              </p>
              <p>
                We blend timeless craft with AI-powered workflows, building beautiful worlds and lovable characters — from <em className="text-ink-900 not-italic">Ria & The Dancing Shoes</em> to <em className="text-ink-900 not-italic">Funny Monsters</em> and <em className="text-ink-900 not-italic">Little Pops</em>.
              </p>
            </motion.div>

            {/* Mini stats */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.9, delay: 0.3 }}
              className="mt-14 grid grid-cols-3 gap-6 max-w-xl"
            >
              {[
                { v: '4', l: 'Continents' },
                { v: '10+', l: 'Original IPs' },
                { v: '∞', l: 'Imagination' },
              ].map((s) => (
                <div key={s.l} className="border-l-2 border-lavender-300 pl-4">
                  <div className="font-serif text-3xl text-ink-900">{s.v}</div>
                  <div className="text-[11px] tracking-[0.32em] uppercase text-ink-500 mt-1">{s.l}</div>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
