"use client";

import { useState, useEffect } from "react";
import { Mail, Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { navItems, personalInfo } from "@/lib/data";
import { ThemeToggle, Magnetic } from "@/components/ui";

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.nav
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.25, 0.1, 0.25, 1] }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? "glass shadow-lg" : "bg-transparent"
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Magnetic>
            <a
              href="#"
              className="font-display text-xl text-[var(--text-primary)] hover:text-[var(--accent-emerald)] transition-colors"
            >
              AR<span className="text-[var(--accent-emerald)]">.</span>
            </a>
          </Magnetic>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            {navItems.map((item, index) => (
              <motion.a
                key={item}
                href={`#${item.toLowerCase()}`}
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 * index, duration: 0.5 }}
                className="text-sm text-[var(--text-secondary)] hover:text-[var(--text-primary)] link-underline transition-colors"
              >
                {item}
              </motion.a>
            ))}
          </div>

          {/* Right side: Theme Toggle + CTA */}
          <div className="hidden md:flex items-center gap-4">
            <ThemeToggle />
            <motion.a
              href={`mailto:${personalInfo.email}`}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="flex items-center gap-2 text-sm font-medium text-white bg-[var(--accent-emerald)] px-4 py-2 rounded-full hover:bg-[var(--accent-emerald-dim)] transition-colors"
            >
              <Mail className="w-4 h-4" />
              Hire Me
            </motion.a>
          </div>

          {/* Mobile: Theme Toggle + Menu Button */}
          <div className="flex md:hidden items-center gap-3">
            <ThemeToggle />
            <motion.button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              whileTap={{ scale: 0.9 }}
              className="p-2 text-[var(--text-primary)] rounded-lg hover:bg-[var(--bg-tertiary)] transition-colors"
              aria-label="Toggle menu"
            >
              {isMobileMenuOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </motion.button>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
              className="md:hidden overflow-hidden"
            >
              <div className="pt-4 pb-2 border-t border-[var(--border-subtle)] mt-4">
                <div className="flex flex-col gap-2">
                  {navItems.map((item, index) => (
                    <motion.a
                      key={item}
                      href={`#${item.toLowerCase()}`}
                      onClick={() => setIsMobileMenuOpen(false)}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.05 * index }}
                      className="py-2 text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors"
                    >
                      {item}
                    </motion.a>
                  ))}
                  <motion.a
                    href={`mailto:${personalInfo.email}`}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.05 * navItems.length }}
                    className="inline-flex items-center justify-center gap-2 text-sm font-medium text-white bg-[var(--accent-emerald)] px-4 py-3 rounded-full hover:bg-[var(--accent-emerald-dim)] transition-colors mt-2"
                  >
                    <Mail className="w-4 h-4" />
                    Hire Me
                  </motion.a>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.nav>
  );
}
