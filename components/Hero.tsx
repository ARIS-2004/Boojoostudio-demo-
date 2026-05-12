'use client';

import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { Play, Sparkles, ArrowRight, Star, Zap, Trophy, Wand2 } from 'lucide-react';
import Image from 'next/image';
import MagneticButton from './MagneticButton';

const highlights = [
  { icon: Star, label: 'Original IPs', sub: 'Worlds that inspire' },
  { icon: Zap, label: 'AI-Powered', sub: 'Smarter, faster magic' },
  { icon: Trophy, label: 'World-Class', sub: 'For global audiences' },
  { icon: Wand2, label: 'Endless Magic', sub: 'Moments that linger' },
];

export default function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], [0, 160]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.08]);

  return (
    <section ref={ref} className="relative pt-32 lg:pt-40 pb-20 lg:pb-28 overflow-hidden premium-bg grain">
      {/* Ambient blobs */}
      <div className="blob bg-lavender-200 w-[520px] h-[520px] -top-40 -left-40" />
      <div className="blob bg-peach-200 w-[460px] h-[460px] top-40 -right-40" />
      <div className="blob bg-gold-200 w-[420px] h-[420px] bottom-0 left-1/3 opacity-40" />

      {/* Decorative grid */}
      <div className="pointer-events-none absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            'linear-gradient(to right, #15101F 1px, transparent 1px), linear-gradient(to bottom, #15101F 1px, transparent 1px)',
          backgroundSize: '80px 80px',
        }}
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 z-10">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Left content */}
          <motion.div style={{ y, opacity }} className="lg:col-span-7 relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 2.7 }}
              className="inline-flex items-center gap-2 rounded-full glass px-4 py-2 text-[11px] tracking-[0.32em] uppercase text-ink-700 mb-8"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-lavender-500 animate-pulse" />
              Animation · VFX · Gaming · Music · AI
            </motion.div>

            <h1 className="font-serif tracking-tightest leading-[0.96] text-[clamp(2.8rem,7vw,6.5rem)] text-ink-900">
              <RevealLine delay={2.8}>Where</RevealLine>{' '}
              <RevealLine delay={2.95}>
                <em className="gradient-text-lav not-italic font-light">Human Creativity</em>
              </RevealLine>
              <br />
              <RevealLine delay={3.1}>
                <em className="gradient-text-gold not-italic font-light">& AI Intelligence</em>
              </RevealLine>
              <br />
              <RevealLine delay={3.25}>Animate</RevealLine>{' '}
              <RevealLine delay={3.4}>
                <span className="relative">
                  Together.
                  <motion.svg
                    viewBox="0 0 200 14"
                    className="absolute -bottom-3 left-0 w-full"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ delay: 4.3, duration: 1.4, ease: 'easeInOut' }}
                  >
                    <motion.path
                      d="M2 8 Q 50 -2 100 6 T 198 4"
                      stroke="url(#under)"
                      strokeWidth="3"
                      fill="none"
                      strokeLinecap="round"
                      initial={{ pathLength: 0 }}
                      animate={{ pathLength: 1 }}
                      transition={{ delay: 4.3, duration: 1.4, ease: 'easeInOut' }}
                    />
                    <defs>
                      <linearGradient id="under" x1="0" x2="1">
                        <stop offset="0" stopColor="#7C56F5" />
                        <stop offset="1" stopColor="#E0B26A" />
                      </linearGradient>
                    </defs>
                  </motion.svg>
                </span>
              </RevealLine>
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 3.6 }}
              className="mt-10 text-lg text-ink-500 max-w-xl leading-relaxed text-pretty"
            >
              BooJoo Studios crafts original IPs, animation, gaming, music, and VFX —
              delivering cinematic storytelling and world-class visuals for global audiences and brands.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 3.8 }}
              className="mt-10 flex flex-col sm:flex-row items-start sm:items-center gap-4"
            >
              <MagneticButton variant="primary" href="#showreel">
                <span className="w-7 h-7 rounded-full bg-gold-300 flex items-center justify-center -ml-1">
                  <Play className="w-3 h-3 text-ink-900 fill-ink-900" />
                </span>
                Watch Showreel
              </MagneticButton>
              <MagneticButton variant="ghost" href="/ip-corner">
                Explore Our Worlds
                <ArrowRight className="w-4 h-4" />
              </MagneticButton>
            </motion.div>

            {/* Trusted strip */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 4.2 }}
              className="mt-14 flex items-center gap-6"
            >
              <div className="flex -space-x-3">
                {['from-lavender-300 to-lavender-500', 'from-peach-300 to-peach-400', 'from-gold-300 to-gold-500', 'from-lavender-200 to-lavender-400'].map((g, i) => (
                  <div
                    key={i}
                    className={`w-10 h-10 rounded-full bg-gradient-to-br ${g} ring-2 ring-cream-50 shadow-md`}
                  />
                ))}
              </div>
              <div>
                <div className="flex items-center gap-1 text-gold-400">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 fill-current" />
                  ))}
                </div>
                <div className="text-xs text-ink-500 mt-1">
                  Trusted by creative leaders worldwide
                </div>
              </div>
            </motion.div>
          </motion.div>

          {/* Right visual */}
          <motion.div
            style={{ scale }}
            className="lg:col-span-5 relative"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.92, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1], delay: 2.8 }}
              className="relative"
            >
              <div className="relative aspect-[4/5] rounded-[2.2rem] overflow-hidden ring-luxe">
                <Image
                  src="https://images.unsplash.com/photo-1633113087269-09e7c2ac3614?q=80&w=1200&auto=format&fit=crop"
                  alt="Cinematic animation studio"
                  fill
                  priority
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 40vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink-900/40 via-transparent to-transparent" />

                {/* Floating play badge */}
                <motion.button
                  whileHover={{ scale: 1.06 }}
                  whileTap={{ scale: 0.96 }}
                  className="absolute bottom-6 left-6 right-6 glass rounded-2xl p-4 flex items-center gap-4 text-left"
                >
                  <span className="w-12 h-12 rounded-full bg-ink-900 flex items-center justify-center shrink-0">
                    <Play className="w-4 h-4 text-cream-50 fill-cream-50 ml-0.5" />
                  </span>
                  <div className="flex-1 min-w-0">
                    <div className="text-[10px] tracking-[0.32em] uppercase text-ink-500">Now Playing</div>
                    <div className="text-sm text-ink-900 font-medium truncate">Studio Showreel · 2026</div>
                  </div>
                  <span className="text-xs text-ink-500 tabular-nums">02:14</span>
                </motion.button>
              </div>

              {/* Floating highlights card (right) */}
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 1, delay: 3.6 }}
                className="hidden md:block absolute -right-6 top-12 w-64 glass rounded-2xl p-4 shadow-luxe"
              >
                <div className="text-[10px] tracking-[0.32em] uppercase text-ink-500 mb-3">What we craft</div>
                <div className="space-y-3">
                  {highlights.map((h, i) => (
                    <motion.div
                      key={h.label}
                      initial={{ opacity: 0, x: 10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 3.8 + i * 0.12 }}
                      className="flex items-center gap-3"
                    >
                      <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-lavender-100 to-cream-50 flex items-center justify-center shrink-0">
                        <h.icon className="w-4 h-4 text-lavender-500" />
                      </div>
                      <div className="min-w-0">
                        <div className="text-[13px] text-ink-900 font-medium leading-tight">{h.label}</div>
                        <div className="text-[11px] text-ink-500 truncate">{h.sub}</div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>

              {/* Floating stat (left) */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, delay: 4 }}
                className="hidden md:flex absolute -left-10 bottom-24 glass rounded-2xl p-4 items-center gap-3 shadow-luxe"
              >
                <div className="relative w-12 h-12">
                  <svg viewBox="0 0 36 36" className="w-12 h-12 -rotate-90">
                    <circle cx="18" cy="18" r="15" stroke="#E8DEFF" strokeWidth="3" fill="none" />
                    <motion.circle
                      cx="18" cy="18" r="15"
                      stroke="url(#ringG)"
                      strokeWidth="3" fill="none" strokeLinecap="round"
                      initial={{ pathLength: 0 }}
                      animate={{ pathLength: 0.92 }}
                      transition={{ duration: 1.6, delay: 4.2 }}
                    />
                    <defs>
                      <linearGradient id="ringG" x1="0" x2="1">
                        <stop offset="0" stopColor="#7C56F5" />
                        <stop offset="1" stopColor="#E0B26A" />
                      </linearGradient>
                    </defs>
                  </svg>
                  <Sparkles className="absolute inset-0 m-auto w-4 h-4 text-lavender-500" />
                </div>
                <div>
                  <div className="text-xs text-ink-500">Imagination Index</div>
                  <div className="font-serif text-xl text-ink-900 leading-none">∞</div>
                </div>
              </motion.div>
            </motion.div>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 4.4, duration: 1 }}
          className="hidden md:flex absolute bottom-6 left-1/2 -translate-x-1/2 flex-col items-center gap-2 text-ink-500"
        >
          <span className="text-[10px] tracking-[0.42em] uppercase">Scroll to explore</span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
            className="w-px h-10 bg-gradient-to-b from-ink-700 to-transparent"
          />
        </motion.div>
      </div>
    </section>
  );
}

function RevealLine({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  return (
    <span className="inline-block overflow-hidden align-bottom pb-[0.08em]">
      <motion.span
        initial={{ y: '110%' }}
        animate={{ y: 0 }}
        transition={{ duration: 1, ease: [0.22, 1, 0.36, 1], delay }}
        className="inline-block"
      >
        {children}
      </motion.span>
    </span>
  );
}
