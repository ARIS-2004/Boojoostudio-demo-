'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';

const detailedIPs = [
  {
    title: 'Rhythora',
    sub: 'Ria & The Dancing Shoes',
    desc:
      'A young girl gifted with extraordinary rhythm embarks on a journey of self-discovery. Stunning visuals, heartwarming storytelling, and mesmerizing music celebrate dance, dreams, and determination.',
    rows: [
      ['Genre', 'Musical · Adventure'],
      ['Format', 'Feature Film · 90 min'],
      ['Audience', 'Family & Young Audiences'],
      ['Theme', 'Power of rhythm, passion, perseverance'],
    ],
    img: 'https://images.unsplash.com/photo-1519682337058-a94d519337bc?q=80&w=1600&auto=format&fit=crop',
  },
  {
    title: 'Funny Monsters',
    sub: 'A series with Boo & Joo',
    desc:
      'Two mischievous yet lovable monsters dive into playful chaos with quirky friends — solving silly problems and discovering big lessons in tiny adventures.',
    rows: [
      ['Genre', 'Comedy · Adventure'],
      ['Format', '90 episodes × 2 min'],
      ['Audience', 'Kids & Family'],
      ['Theme', 'Friendship, curiosity, kindness'],
    ],
    img: 'https://images.unsplash.com/photo-1635805737707-575885ab0820?q=80&w=1600&auto=format&fit=crop',
  },
  {
    title: 'Little Pops',
    sub: 'Music · Rhythm · Imagination',
    desc:
      'A heartwarming, song-led series that explores the world through music and friendship — blending catchy tunes with valuable life lessons in every episode.',
    rows: [
      ['Genre', 'Musical · Adventure'],
      ['Format', '46 songs × 1m30s–2m'],
      ['Audience', 'Preschool & Early Childhood'],
      ['Theme', 'Fun, friendship, the magic of music'],
    ],
    img: 'https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?q=80&w=1600&auto=format&fit=crop',
  },
];

export default function IPGrid() {
  return (
    <section className="relative py-24 lg:py-36">
      <div className="absolute inset-0 bg-gradient-to-b from-cream-100 via-cream-50 to-cream-100" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        <div className="space-y-28">
          {detailedIPs.map((ip, i) => (
            <motion.article
              key={ip.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.9 }}
              className={`grid lg:grid-cols-12 gap-10 lg:gap-16 items-center ${
                i % 2 === 1 ? 'lg:[&>:first-child]:order-2' : ''
              }`}
            >
              <div className="lg:col-span-7 relative">
                <div className="relative aspect-[5/4] rounded-[2.2rem] overflow-hidden ring-luxe">
                  <Image
                    src={ip.img}
                    alt={ip.title}
                    fill
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 60vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-tr from-ink-900/40 via-transparent to-transparent" />
                  <div className="absolute top-6 left-6 inline-flex items-center gap-2 rounded-full bg-cream-50/90 backdrop-blur px-4 py-1.5 text-[10px] tracking-[0.32em] uppercase text-ink-700">
                    <span className="w-1.5 h-1.5 rounded-full bg-lavender-500" />
                    Featured IP
                  </div>
                </div>
              </div>

              <div className="lg:col-span-5">
                <div className="text-[11px] tracking-[0.42em] uppercase text-ink-500 mb-4">{ip.sub}</div>
                <h3 className="font-serif text-[clamp(2.4rem,4.4vw,4rem)] leading-[1] tracking-tightest text-ink-900">
                  {ip.title}
                </h3>
                <p className="mt-6 text-ink-500 text-lg leading-relaxed text-pretty">{ip.desc}</p>

                <dl className="mt-8 grid grid-cols-2 gap-4">
                  {ip.rows.map(([label, value]) => (
                    <div key={label} className="border-l-2 border-lavender-300 pl-4">
                      <dt className="text-[10px] tracking-[0.32em] uppercase text-ink-500">{label}</dt>
                      <dd className="text-sm text-ink-900 mt-1">{value}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
