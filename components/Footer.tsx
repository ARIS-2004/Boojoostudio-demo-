'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { Instagram, Linkedin, Youtube, Mail, ArrowUpRight } from 'lucide-react';
import Logo from './Logo';

const links = {
  studio: [
    { label: 'About', href: '/about' },
    { label: 'What We Do', href: '/what-we-do' },
    { label: 'IP Corner', href: '/ip-corner' },
    { label: 'Contact', href: '/contact' },
  ],
  explore: [
    { label: 'Ria & The Dancing Shoes', href: '/ip-corner#ria' },
    { label: 'Funny Monsters', href: '/ip-corner#funny-monsters' },
    { label: 'Little Pops', href: '/ip-corner#little-pops' },
    { label: 'Rhythora', href: '/ip-corner#rhythora' },
  ],
  socials: [
    { label: 'Instagram', href: '#', icon: Instagram },
    { label: 'LinkedIn', href: '#', icon: Linkedin },
    { label: 'YouTube', href: '#', icon: Youtube },
  ],
};

export default function Footer() {
  return (
    <footer className="relative pt-28 pb-10 px-4 sm:px-6 lg:px-10 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-cream-100 to-cream-200" />
      <div className="absolute -top-20 left-1/4 w-[420px] h-[420px] rounded-full blur-3xl opacity-30 bg-lavender-200" />
      <div className="absolute -bottom-20 right-1/4 w-[420px] h-[420px] rounded-full blur-3xl opacity-30 bg-peach-200" />

      <div className="relative max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.8 }}
          className="flex flex-col items-center text-center mb-20"
        >
          <span className="text-[11px] tracking-[0.42em] uppercase text-ink-500">Let&apos;s Create Worlds Together</span>
          <h2 className="font-serif text-[clamp(2.4rem,6vw,5.5rem)] leading-[1.05] tracking-tightest mt-4 max-w-4xl text-balance">
            Have an <em className="gradient-text-luxe not-italic">unforgettable</em> story to tell?
          </h2>
          <Link
            href="/contact"
            className="mt-10 group inline-flex items-center gap-3 rounded-full bg-ink-900 text-cream-50 px-7 py-4 text-sm font-medium tracking-wide shadow-luxe hover:bg-ink-700 transition-all"
          >
            Start your project
            <span className="w-7 h-7 rounded-full bg-gold-300 flex items-center justify-center text-ink-900 group-hover:rotate-45 transition-transform">
              <ArrowUpRight className="w-3.5 h-3.5" />
            </span>
          </Link>
        </motion.div>

        <div className="luxe-divider h-px mb-14" />

        <div className="grid grid-cols-2 md:grid-cols-12 gap-10 mb-14">
          <div className="col-span-2 md:col-span-5">
            <Logo />
            <p className="mt-5 text-ink-500 max-w-sm leading-relaxed">
              A creative animation, gaming, music & VFX studio crafting original IPs and world-class storytelling.
            </p>
            <div className="mt-6 flex items-center gap-2 text-ink-700 text-sm">
              <Mail className="w-4 h-4" /> mani@boojoostudios.com
            </div>
          </div>
          <div className="col-span-1 md:col-span-3">
            <h4 className="text-[11px] tracking-[0.32em] uppercase text-ink-500 mb-5">Studio</h4>
            <ul className="space-y-3">
              {links.studio.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="text-ink-800 hover:gradient-text-luxe transition-colors">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div className="col-span-1 md:col-span-4">
            <h4 className="text-[11px] tracking-[0.32em] uppercase text-ink-500 mb-5">Original IPs</h4>
            <ul className="space-y-3">
              {links.explore.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="text-ink-800 hover:gradient-text-luxe transition-colors">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="luxe-divider h-px mb-8" />

        <div className="flex flex-col md:flex-row items-center justify-between gap-6 text-sm text-ink-500">
          <div className="flex items-center gap-6">
            {links.socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                aria-label={s.label}
                className="w-10 h-10 rounded-full glass flex items-center justify-center hover:scale-110 transition-transform"
              >
                <s.icon className="w-4 h-4 text-ink-800" />
              </a>
            ))}
          </div>
          <div className="font-serif italic">
            Where Human Creativity & AI Intelligence Animate Together.
          </div>
          <div>© 2026 BooJoo Studios. All Rights Reserved.</div>
        </div>
      </div>
    </footer>
  );
}
