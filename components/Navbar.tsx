'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Sparkles, ArrowUpRight } from 'lucide-react';
import Logo from './Logo';

const navItems = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  { label: 'What We Do', href: '/what-we-do' },
  { label: 'IP Corner', href: '/ip-corner' },
  { label: 'Contact', href: '/contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <motion.header
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 2.6 }}
        className="fixed top-0 inset-x-0 z-50"
      >
        <div className="px-4 sm:px-6 lg:px-10 pt-4">
          <div
            className={`mx-auto max-w-7xl transition-all duration-500 rounded-full ${
              scrolled
                ? 'glass shadow-luxe'
                : 'bg-transparent border border-transparent'
            }`}
          >
            <div className="flex items-center justify-between px-5 sm:px-7 py-3">
              <Link href="/" className="shrink-0">
                <Logo />
              </Link>

              <nav className="hidden lg:flex items-center gap-1">
                {navItems.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="relative px-4 py-2 text-sm text-ink-700 hover:text-ink-900 transition-colors group"
                  >
                    <span className="relative">{item.label}</span>
                    <span className="absolute left-4 right-4 -bottom-0.5 h-px bg-gradient-to-r from-lavender-500 to-gold-400 origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-500" />
                  </Link>
                ))}
              </nav>

              <div className="flex items-center gap-3">
                <Link
                  href="/contact"
                  className="hidden sm:inline-flex items-center gap-2 rounded-full bg-ink-900 text-cream-50 px-5 py-2.5 text-sm font-medium hover:bg-ink-700 transition-all duration-300 shadow-luxe group"
                >
                  <Sparkles className="w-3.5 h-3.5 text-gold-300 group-hover:rotate-12 transition-transform" />
                  Let&apos;s Create Magic
                  <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </Link>
                <button
                  aria-label="Open menu"
                  onClick={() => setOpen(true)}
                  className="lg:hidden w-11 h-11 rounded-full glass flex items-center justify-center"
                >
                  <Menu className="w-5 h-5 text-ink-800" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="fixed inset-0 z-[60] lg:hidden"
          >
            <motion.div
              initial={{ y: '-100%' }}
              animate={{ y: 0 }}
              exit={{ y: '-100%' }}
              transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }}
              className="absolute inset-0 premium-bg grain"
            >
              <div className="flex flex-col h-full p-6">
                <div className="flex items-center justify-between">
                  <Logo />
                  <button
                    onClick={() => setOpen(false)}
                    className="w-11 h-11 rounded-full glass flex items-center justify-center"
                    aria-label="Close menu"
                  >
                    <X className="w-5 h-5 text-ink-800" />
                  </button>
                </div>
                <nav className="flex-1 flex flex-col justify-center gap-6">
                  {navItems.map((item, i) => (
                    <motion.div
                      key={item.href}
                      initial={{ opacity: 0, y: 30 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.2 + i * 0.08, duration: 0.6 }}
                    >
                      <Link
                        href={item.href}
                        onClick={() => setOpen(false)}
                        className="block font-serif text-5xl text-ink-900 hover:gradient-text-luxe transition-all"
                      >
                        {item.label}
                      </Link>
                    </motion.div>
                  ))}
                </nav>
                <div className="text-xs text-ink-500 tracking-widest uppercase">
                  hello@boojoostudios.com
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
