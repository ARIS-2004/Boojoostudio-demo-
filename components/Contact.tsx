'use client';

import { motion } from 'framer-motion';
import { ArrowUpRight, MessageCircle, Mail, Sparkles } from 'lucide-react';
import { useState } from 'react';

export default function Contact({ embedded = false }: { embedded?: boolean }) {
  const [submitted, setSubmitted] = useState(false);

  return (
    <section
      id="contact"
      className={`relative ${embedded ? 'py-28 lg:py-40' : 'py-24 lg:py-32'} overflow-hidden`}
    >
      <div className="absolute inset-0 premium-bg" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] rounded-full blur-3xl bg-lavender-100/50" />
      <div className="absolute bottom-0 right-1/4 w-[400px] h-[400px] rounded-full blur-3xl bg-peach-200/40" />

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-10">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="text-[11px] tracking-[0.42em] uppercase text-ink-500 mb-6 flex items-center gap-3"
            >
              <span className="w-8 h-px bg-ink-500" />
              Contact Us
            </motion.div>
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="font-serif text-[clamp(2.4rem,5.4vw,4.8rem)] leading-[1.02] tracking-tightest text-balance"
            >
              Tell us about your project.<br />
              <em className="gradient-text-luxe not-italic">Let's create worlds</em> together.
            </motion.h2>
            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="mt-6 text-lg text-ink-500 leading-relaxed max-w-md"
            >
              Whether it's a feature film, a brand universe, or a tiny 90-second song — we'd love to make it shine.
            </motion.p>

            <div className="mt-10 space-y-3">
              <a
                href="mailto:mani@boojoostudios.com"
                className="group flex items-center gap-4 p-4 rounded-2xl glass hover:shadow-luxe transition-all"
              >
                <div className="w-11 h-11 rounded-xl bg-white flex items-center justify-center shadow">
                  <Mail className="w-4 h-4 text-ink-900" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-[11px] tracking-[0.32em] uppercase text-ink-500">Email</div>
                  <div className="text-ink-900 truncate">mani@boojoostudios.com</div>
                </div>
                <ArrowUpRight className="w-4 h-4 text-ink-500 group-hover:text-ink-900 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 transition-all" />
              </a>
              <a
                href="#"
                className="group flex items-center gap-4 p-4 rounded-2xl glass hover:shadow-luxe transition-all"
              >
                <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-lavender-200 to-lavender-300 flex items-center justify-center shadow">
                  <MessageCircle className="w-4 h-4 text-ink-900" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-[11px] tracking-[0.32em] uppercase text-ink-500">WhatsApp</div>
                  <div className="text-ink-900">Chat with the studio</div>
                </div>
                <ArrowUpRight className="w-4 h-4 text-ink-500 group-hover:text-ink-900 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 transition-all" />
              </a>
            </div>
          </div>

          {/* Form */}
          <motion.form
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9 }}
            onSubmit={(e) => {
              e.preventDefault();
              setSubmitted(true);
            }}
            className="relative rounded-3xl glass p-7 lg:p-9 shadow-luxe"
          >
            <div className="absolute -top-3 left-7 px-3 py-1 rounded-full bg-ink-900 text-cream-50 text-[10px] tracking-[0.32em] uppercase">
              Start a Project
            </div>

            <div className="grid grid-cols-2 gap-4 mt-3">
              <Field label="First name" placeholder="Mani" />
              <Field label="Last name" placeholder="Krishnan" />
            </div>
            <div className="mt-4">
              <Field label="Email" type="email" placeholder="you@studio.com" />
            </div>
            <div className="mt-4">
              <Field label="Project type" placeholder="Animation · VFX · Music · Game · IP" />
            </div>
            <div className="mt-4">
              <label className="block text-[11px] tracking-[0.32em] uppercase text-ink-500 mb-2">Tell us your story</label>
              <textarea
                rows={4}
                placeholder="A whisper of an idea, a fully fleshed-out brief — share whatever you have."
                className="w-full bg-white/60 border border-white/80 rounded-2xl px-5 py-4 text-ink-900 placeholder:text-ink-400 focus:outline-none focus:ring-2 focus:ring-lavender-300 transition resize-none"
              />
            </div>

            <button
              type="submit"
              disabled={submitted}
              className="mt-6 group w-full inline-flex items-center justify-center gap-3 rounded-full bg-ink-900 text-cream-50 px-7 py-4 text-sm font-medium tracking-wide shadow-luxe hover:bg-ink-700 transition-all disabled:opacity-70"
            >
              <Sparkles className="w-4 h-4 text-gold-300" />
              {submitted ? 'Message sent — we\'ll be in touch.' : "Let's Create Magic"}
              {!submitted && <ArrowUpRight className="w-4 h-4 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 transition" />}
            </button>
            <p className="mt-4 text-center text-[11px] text-ink-500">
              Typical reply within 24 hours.
            </p>
          </motion.form>
        </div>
      </div>
    </section>
  );
}

function Field({
  label,
  placeholder,
  type = 'text',
}: {
  label: string;
  placeholder: string;
  type?: string;
}) {
  return (
    <div>
      <label className="block text-[11px] tracking-[0.32em] uppercase text-ink-500 mb-2">{label}</label>
      <input
        type={type}
        placeholder={placeholder}
        className="w-full bg-white/60 border border-white/80 rounded-2xl px-5 py-3.5 text-ink-900 placeholder:text-ink-400 focus:outline-none focus:ring-2 focus:ring-lavender-300 transition"
      />
    </div>
  );
}
