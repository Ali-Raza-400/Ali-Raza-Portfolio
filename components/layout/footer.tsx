"use client";

import { Linkedin, Mail, Github, Heart } from "lucide-react";
import { motion } from "framer-motion";
import { personalInfo } from "@/lib/data";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-[var(--border-subtle)] py-8">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Logo & Copyright */}
          <div className="flex flex-col items-center md:items-start gap-2">
            <div className="font-display text-xl text-[var(--text-primary)]">
              {personalInfo.name}
              <span className="text-[var(--accent-emerald)]">.</span>
            </div>
            <p className="text-xs text-[var(--text-muted)]">
              © {currentYear} All rights reserved.
            </p>
          </div>

          {/* Built with */}
          <p className="text-sm text-[var(--text-muted)] flex items-center gap-1">
            Built with
            <motion.span
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ repeat: Infinity, duration: 1.5 }}
            >
              <Heart className="w-4 h-4 text-red-500 fill-red-500" />
            </motion.span>
            using Next.js & AI
          </p>

          {/* Social Links */}
          <div className="flex items-center gap-2">
            <motion.a
              href={personalInfo.github}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.1, y: -2 }}
              whileTap={{ scale: 0.95 }}
              className="p-2 rounded-lg text-[var(--text-muted)] hover:text-[var(--accent-emerald)] hover:bg-[var(--bg-tertiary)] transition-all"
              aria-label="GitHub"
            >
              <Github className="w-5 h-5" />
            </motion.a>
            <motion.a
              href={personalInfo.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.1, y: -2 }}
              whileTap={{ scale: 0.95 }}
              className="p-2 rounded-lg text-[var(--text-muted)] hover:text-[var(--accent-emerald)] hover:bg-[var(--bg-tertiary)] transition-all"
              aria-label="LinkedIn"
            >
              <Linkedin className="w-5 h-5" />
            </motion.a>
            <motion.a
              href={`mailto:${personalInfo.email}`}
              whileHover={{ scale: 1.1, y: -2 }}
              whileTap={{ scale: 0.95 }}
              className="p-2 rounded-lg text-[var(--text-muted)] hover:text-[var(--accent-emerald)] hover:bg-[var(--bg-tertiary)] transition-all"
              aria-label="Email"
            >
              <Mail className="w-5 h-5" />
            </motion.a>
          </div>
        </div>
      </div>
    </footer>
  );
}
