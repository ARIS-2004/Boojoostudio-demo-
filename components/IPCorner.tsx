'use client';

import { motion, useScroll, useTransform } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { Play, ArrowUpRight } from 'lucide-react';

const ips = [
  {
    id: 'ria',
    title: 'Rhythora',
    sub: 'Ria & The Dancing Shoes',
    genre: 'Musical · Adventure',
    format: 'Feature Film · 90 min',
    audience: 'Family & Young Audiences',
    desc: 'A young girl discovers the power of rhythm and dance — a celebration of dreams, passion, and perseverance.',
    img: 'https://images.unsplash.com/photo-1519682337058-a94d519337bc?q=80&w=1400&auto=format&fit=crop',
    accent: 'from-lavender-300 to-peach-300',
  },
  {
    id: 'funny-monsters',
    title: 'Funny Monsters',
    sub: 'Boo & Joo',
    genre: 'Comedy · Adventure',
    format: '90 episodes · 2 min each',
    audience: 'Kids & Family',
    desc: 'Two mischievous yet lovable monsters dive into playful chaos, solving silly problems with quirky friends.',
    img: 'https://images.unsplash.com/photo-1635805737707-575885ab0820?q=80&w=1400&auto=format&fit=crop',
    accent: 'from-peach-300 to-gold-300',
  },
  {
    id: 'little-pops',
    title: 'Little Pops',
    sub: 'Music · Rhythm · Imagination',
    genre: 'Musical · Adventure',
    format: '46 songs · 1m30s–2m each',
    audience: 'Preschool & Early Childhood',
    desc: 'A heartwarming, song-led series exploring the world through music, friendship, and the magic of imagination.',
    img: 'https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?q=80&w=1400&auto=format&fit=crop',
    accent: 'from-lavender-200 to-lavender-400',
  },
  {
    id: 'coming-soon',
    title: 'Many More Stories…',
    sub: 'In our universe',
    genre: 'Coming Soon',
    format: 'Various formats',
    audience: 'Global audiences',
    desc: 'New worlds, new characters, new music — quietly cooking in the BooJoo kitchen. Stay tuned.',
    img: 'https://images.unsplash.com/photo-1518709268805-4e9042af2176?q=80&w=1400&auto=format&fit=crop',
    accent: 'from-gold-200 to-lavender-200',
  },
];

export default function IPCorner() {
  const containerRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [maxX, setMaxX] = useState(0);

  useEffect(() => {
    const measure = () => {
      const track = trackRef.current;
      if (!track) return;
      const distance = track.scrollWidth - window.innerWidth;
      setMaxX(distance > 0 ? distance : 0);
    };
    measure();
    window.addEventListener('resize', measure);
    return () => window.removeEventListener('resize', measure);
  }, []);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  const x = useTransform(scrollYProgress, [0, 1], [0, -maxX]);

  return (
    <section
      id="ip-corner"
      ref={containerRef}
      className="relative bg-cream-100"
      style={{ height: '380vh' }}
    >
      <div className="sticky top-0 h-screen overflow-hidden flex flex-col justify-center">
        <div className="absolute inset-0 bg-gradient-to-b from-cream-100 via-cream-50 to-cream-100" />
        <div className="absolute top-20 left-0 w-[600px] h-[600px] rounded-full blur-3xl bg-lavender-100/50" />
        <div className="absolute bottom-20 right-0 w-[600px] h-[600px] rounded-full blur-3xl bg-peach-200/40" />

        <div className="relative max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-10 mb-10">
          <div className="flex items-end justify-between gap-6">
            <div>
              <div className="text-[11px] tracking-[0.42em] uppercase text-ink-500 mb-4 flex items-center gap-3">
                <span className="w-8 h-px bg-ink-500" />
                Our Original IP Universe
              </div>
              <h2 className="font-serif text-[clamp(2.2rem,5vw,4.5rem)] leading-[1.02] tracking-tightest max-w-3xl text-balance">
                <em className="gradient-text-luxe not-italic">Original worlds.</em>
                <br />Unforgettable characters.
              </h2>
            </div>
            <div className="hidden md:block max-w-xs text-ink-500 leading-relaxed">
              Cinematic stories crafted with heart, designed to entertain — and to last.
            </div>
          </div>
        </div>

        <motion.div ref={trackRef} style={{ x }} className="flex gap-6 px-[8vw] will-change-transform">
          {ips.map((ip) => (
            <article
              key={ip.id}
              id={ip.id}
              className="group relative shrink-0 w-[78vw] md:w-[58vw] lg:w-[44vw] aspect-[4/5] rounded-[2.2rem] overflow-hidden ring-luxe"
            >
              <Image
                src={ip.img}
                alt={ip.title}
                fill
                className="object-cover transition-transform duration-[1.2s] group-hover:scale-105"
                sizes="(max-width: 1024px) 80vw, 45vw"
              />
              <div className={`absolute inset-0 bg-gradient-to-tr ${ip.accent} opacity-30 mix-blend-soft-light`} />
              <div className="absolute inset-0 bg-gradient-to-t from-ink-900/85 via-ink-900/30 to-transparent" />

              {/* Top label */}
              <div className="absolute top-6 left-6 right-6 flex justify-between items-start text-cream-50">
                <div className="flex items-center gap-2 text-[10px] tracking-[0.42em] uppercase">
                  <span className="w-1.5 h-1.5 rounded-full bg-gold-300" />
                  Featured IP
                </div>
                <div className="text-[10px] tracking-[0.32em] uppercase opacity-70">{ip.format}</div>
              </div>

              {/* Bottom content */}
              <div className="absolute bottom-0 left-0 right-0 p-7 md:p-9 text-cream-50">
                <div className="text-[11px] tracking-[0.42em] uppercase opacity-80">{ip.sub}</div>
                <h3 className="font-serif text-[clamp(2.2rem,4vw,3.6rem)] leading-[1.02] mt-2 tracking-tight">
                  {ip.title}
                </h3>
                <p className="mt-4 max-w-md text-cream-100/80 leading-relaxed text-[15px]">{ip.desc}</p>
                <div className="mt-6 flex items-center gap-4 text-[11px] tracking-[0.2em] uppercase opacity-80">
                  <span>{ip.genre}</span>
                  <span className="w-1 h-1 rounded-full bg-cream-50/50" />
                  <span>{ip.audience}</span>
                </div>
                <div className="mt-7 flex items-center gap-3">
                  <button className="group/btn inline-flex items-center gap-2 rounded-full bg-cream-50 text-ink-900 px-5 py-2.5 text-sm font-medium hover:bg-gold-300 transition-colors">
                    <Play className="w-3.5 h-3.5 fill-ink-900" /> Watch trailer
                  </button>
                  <button className="inline-flex items-center gap-2 rounded-full glass-soft text-cream-50 px-5 py-2.5 text-sm font-medium border-cream-50/30">
                    Read more <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
