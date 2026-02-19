"use client";

import { MapPin, GraduationCap, ChevronRight, Terminal, ArrowDown } from "lucide-react";
import { motion } from "framer-motion";
import { AIBadge, Counter, Floating, TextReveal } from "@/components/ui";
import { personalInfo } from "@/lib/data";

export function Hero() {
  return (
    <section
      id="about"
      className="relative min-h-screen flex flex-col justify-center py-20 pt-28 md:pt-32"
    >
      <div className="max-w-6xl mx-auto px-6 w-full">
        <div className="grid lg:grid-cols-5 gap-8 lg:gap-12 items-center">
          <div className="lg:col-span-3 space-y-5">
            {/* Status badges */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="flex flex-wrap items-center gap-3"
            >
              <span className="inline-flex items-center gap-2 text-sm font-medium text-[var(--accent-emerald)]">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[var(--accent-emerald)] opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-[var(--accent-emerald)]"></span>
                </span>
                Available for opportunities
              </span>
              <AIBadge />
            </motion.div>

            {/* Name */}
            <div className="overflow-hidden">
              <motion.span
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="block text-[var(--text-muted)] text-lg md:text-xl mb-2"
              >
                Hello, I&apos;m
              </motion.span>
              <motion.h1
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2, ease: [0.25, 0.1, 0.25, 1] }}
                className="font-display text-5xl md:text-7xl lg:text-8xl text-gradient leading-tight"
              >
                {personalInfo.name}
              </motion.h1>
            </div>

            {/* Tagline */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="text-xl md:text-2xl text-[var(--text-secondary)] font-light flex flex-wrap items-baseline gap-x-1.5"
            >
              <span className="text-[var(--text-primary)] font-medium">
                {personalInfo.title}
              </span>
              <TextReveal
                text="crafting pixel-perfect, scalable web experiences"
                delay={0.5}
              />
            </motion.p>

            {/* Bio */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="text-[var(--text-muted)] max-w-xl leading-relaxed"
            >
              {personalInfo.bio}
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="flex flex-wrap gap-4 pt-4"
            >
              <motion.a
                href="#projects"
                whileHover={{ scale: 1.02, x: 5 }}
                whileTap={{ scale: 0.98 }}
                className="btn-primary"
              >
                View Projects
                <motion.span
                  animate={{ x: [0, 4, 0] }}
                  transition={{ repeat: Infinity, duration: 1.5 }}
                >
                  <ChevronRight className="w-4 h-4" />
                </motion.span>
              </motion.a>
              <motion.a
                href="#contact"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="btn-secondary"
              >
                Get in Touch
              </motion.a>
            </motion.div>
          </div>

          {/* Stats Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, x: 50 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4, ease: [0.25, 0.1, 0.25, 1] }}
            className="lg:col-span-2"
          >
            <div className="relative">
              {/* Decorative elements */}
              <Floating duration={4} y={15}>
                <div className="absolute -top-8 -right-8 w-32 h-32 border border-[var(--border-subtle)] rounded-full opacity-50" />
              </Floating>
              <div className="absolute -bottom-4 -left-4 w-20 h-20 bg-[var(--accent-emerald)]/10 rounded-full blur-xl animate-pulse" />
              <div className="absolute top-1/2 right-0 w-16 h-16 bg-[var(--accent-cyan)]/10 rounded-full blur-xl animate-pulse delay-500" />

              {/* Stats card */}
              <motion.div
                whileHover={{ y: -5 }}
                transition={{ duration: 0.3 }}
                className="glass rounded-2xl p-8 space-y-6"
              >
                {/* Terminal header decoration */}
                <div className="flex items-center gap-2 pb-4 border-b border-[var(--border-subtle)]">
                  <div className="flex gap-1.5">
                    <motion.span
                      animate={{ scale: [1, 1.2, 1] }}
                      transition={{ repeat: Infinity, duration: 2, delay: 0 }}
                      className="w-3 h-3 rounded-full bg-red-500/80"
                    />
                    <motion.span
                      animate={{ scale: [1, 1.2, 1] }}
                      transition={{ repeat: Infinity, duration: 2, delay: 0.2 }}
                      className="w-3 h-3 rounded-full bg-yellow-500/80"
                    />
                    <motion.span
                      animate={{ scale: [1, 1.2, 1] }}
                      transition={{ repeat: Infinity, duration: 2, delay: 0.4 }}
                      className="w-3 h-3 rounded-full bg-green-500/80"
                    />
                  </div>
                  <span className="ml-2 text-xs font-mono text-[var(--text-muted)]">
                    ~/ali-raza
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <motion.div
                    whileHover={{ scale: 1.05 }}
                    className="text-center p-4 bg-[var(--bg-tertiary)] rounded-xl border border-[var(--border-subtle)]"
                  >
                    <div className="font-display text-4xl text-[var(--accent-emerald)]">
                      <Counter to={personalInfo.yearsExperience} duration={2} suffix="+" />
                    </div>
                    <div className="text-sm text-[var(--text-muted)]">
                      Years Experience
                    </div>
                  </motion.div>
                  <motion.div
                    whileHover={{ scale: 1.05 }}
                    className="text-center p-4 bg-[var(--bg-tertiary)] rounded-xl border border-[var(--border-subtle)]"
                  >
                    <div className="font-display text-4xl text-[var(--accent-gold)]">
                      <Counter to={personalInfo.projectsCount} duration={2} suffix="+" />
                    </div>
                    <div className="text-sm text-[var(--text-muted)]">
                      Major Projects
                    </div>
                  </motion.div>
                </div>

                {/* Code snippet style info */}
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 1 }}
                  className="space-y-2 font-mono text-sm"
                >
                  <div className="flex items-center gap-3">
                    <Terminal className="w-4 h-4 text-[var(--accent-cyan)]" />
                    <span className="text-[var(--text-muted)]">const</span>
                    <span className="text-[var(--accent-emerald)]">stack</span>
                    <span className="text-[var(--text-muted)]">=</span>
                    <motion.span
                      animate={{ opacity: [1, 0.5, 1] }}
                      transition={{ repeat: Infinity, duration: 2 }}
                      className="text-[var(--accent-gold)]"
                    >
                      &quot;Full stack developer&quot;
                    </motion.span>
                  </div>
                </motion.div>

                <div className="space-y-3 pt-2">
                  <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.8 }}
                    className="flex items-center gap-3 text-sm"
                  >
                    <MapPin className="w-4 h-4 text-[var(--accent-emerald)]" />
                    <span className="text-[var(--text-secondary)]">
                      {personalInfo.location}
                    </span>
                  </motion.div>
                  <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.9 }}
                    className="flex items-center gap-3 text-sm"
                  >
                    <GraduationCap className="w-4 h-4 text-[var(--accent-emerald)]" />
                    <span className="text-[var(--text-secondary)]">
                      {personalInfo.education}
                    </span>
                  </motion.div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
          className="flex flex-col items-center gap-2 text-[var(--text-muted)]"
        >
          <span className="text-xs tracking-widest uppercase font-mono">
            Scroll
          </span>
          <ArrowDown className="w-4 h-4" />
        </motion.div>
      </motion.div>
    </section>
  );
}
