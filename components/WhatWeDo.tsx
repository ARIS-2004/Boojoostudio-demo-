'use client';

import { motion } from 'framer-motion';
import {
  Star, Palette, Gamepad2, Film, Music, Tv, Bot, Puzzle, TrendingUp, ArrowUpRight,
} from 'lucide-react';

const services = [
  {
    icon: Star,
    title: 'Original IP Creation',
    desc: 'Series, short films, feature films, and story-driven universes for kids, family, fantasy & mythology.',
    accent: 'from-gold-200 to-gold-300',
    span: 'md:col-span-2',
  },
  {
    icon: Palette,
    title: 'Animation Production',
    desc: 'End-to-end 2D & 3D animation, character design, storyboards, and a full production pipeline.',
    accent: 'from-lavender-100 to-lavender-200',
  },
  {
    icon: Gamepad2,
    title: 'Gaming & Interactive',
    desc: 'Game concept, characters, environments, and cinematic assets for mobile, web, and immersive platforms.',
    accent: 'from-peach-200 to-peach-300',
  },
  {
    icon: Film,
    title: 'VFX for Films & Ads',
    desc: 'Cinematic VFX, CGI, compositing, motion graphics, and visual enhancements for screen.',
    accent: 'from-lavender-200 to-lavender-300',
    span: 'md:col-span-2',
  },
  {
    icon: Music,
    title: 'Music & Audio',
    desc: 'Kids songs, devotional music, meditation tracks, original soundtracks, and background scores.',
    accent: 'from-peach-200 to-gold-200',
  },
  {
    icon: Tv,
    title: 'YouTube & Digital',
    desc: 'Channel creation, reels, shorts, and ongoing digital entertainment programming.',
    accent: 'from-cream-100 to-lavender-100',
  },
  {
    icon: Bot,
    title: 'AI-Assisted Production',
    desc: 'AI workflows for concept art, animatics, animation, and music — faster, smarter, and more magical.',
    accent: 'from-lavender-100 to-peach-200',
    span: 'md:col-span-2',
  },
  {
    icon: Puzzle,
    title: 'Brand Solutions',
    desc: 'Animated ads, brand films, mascots, jingles, and explainer videos for startups to enterprises.',
    accent: 'from-gold-200 to-peach-200',
  },
  {
    icon: TrendingUp,
    title: 'IP Monetization & Distribution',
    desc: 'YouTube monetization, OTT pitching, licensing, merchandising, and worldwide distribution.',
    accent: 'from-lavender-200 to-gold-200',
  },
];

export default function WhatWeDo() {
  return (
    <section id="what-we-do" className="relative py-28 lg:py-40 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-cream-100 via-cream-50 to-cream-100" />
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[700px] h-[700px] rounded-full blur-3xl bg-lavender-100/40" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        <div className="grid lg:grid-cols-12 gap-10 mb-16 items-end">
          <div className="lg:col-span-7">
            <div className="text-[11px] tracking-[0.42em] uppercase text-ink-500 mb-6 flex items-center gap-3">
              <span className="w-8 h-px bg-ink-500" />
              What We Do
            </div>
            <h2 className="font-serif text-[clamp(2.4rem,5.6vw,5rem)] leading-[1.02] tracking-tightest text-balance">
              End-to-end <em className="gradient-text-luxe not-italic">creative solutions</em> from concept to screen.
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-lg text-ink-500 leading-relaxed text-pretty">
              From original story universes to AI-powered production pipelines, we deliver world-class content across every medium audiences love.
            </p>
            <button className="mt-6 group inline-flex items-center gap-2 text-ink-900 hover:gap-3 transition-all">
              <span className="font-serif italic">Explore all services</span>
              <span className="w-9 h-9 rounded-full bg-ink-900 text-cream-50 flex items-center justify-center group-hover:rotate-45 transition-transform">
                <ArrowUpRight className="w-4 h-4" />
              </span>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {services.map((s, i) => (
            <motion.article
              key={s.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.7, delay: i * 0.05, ease: [0.22, 1, 0.36, 1] }}
              className={`group relative overflow-hidden rounded-3xl glass p-7 shadow-glass hover:shadow-luxe transition-all duration-500 ${s.span ?? ''}`}
            >
              <div
                className={`absolute -top-20 -right-20 w-56 h-56 rounded-full bg-gradient-to-br ${s.accent} blur-3xl opacity-50 group-hover:opacity-90 transition-opacity duration-700`}
              />
              <div className="relative flex flex-col h-full min-h-[220px] justify-between">
                <div>
                  <div className="w-12 h-12 rounded-2xl bg-white/80 backdrop-blur flex items-center justify-center shadow-md mb-5 group-hover:-rotate-6 group-hover:scale-110 transition-transform duration-500">
                    <s.icon className="w-5 h-5 text-ink-900" />
                  </div>
                  <h3 className="font-serif text-2xl text-ink-900 leading-tight tracking-tight mb-3">
                    {s.title}
                  </h3>
                  <p className="text-ink-500 leading-relaxed text-[15px]">{s.desc}</p>
                </div>
                <div className="mt-6 flex items-center justify-between">
                  <span className="text-[10px] tracking-[0.32em] uppercase text-ink-500">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <span className="w-8 h-8 rounded-full bg-white/70 border border-white flex items-center justify-center group-hover:bg-ink-900 group-hover:text-cream-50 transition-all">
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
