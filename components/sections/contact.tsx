"use client";

import { useState } from "react";
import { Mail, Phone, Linkedin, Github, Send, Loader2 } from "lucide-react";
import { motion } from "framer-motion";
import { SectionTitle, ContactLink, FadeUp, SlideIn } from "@/components/ui";
import { personalInfo } from "@/lib/data";

export function Contact() {
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate form submission
    await new Promise((resolve) => setTimeout(resolve, 1000));

    setIsSubmitting(false);
    alert("Thank you for your message! I'll get back to you soon.");
    (e.target as HTMLFormElement).reset();
  };

  return (
    <section id="contact" className="relative py-20 md:py-32">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-12 items-start">
          <div>
            <FadeUp>
              <SectionTitle
                icon={Mail}
                title="Let's Connect"
                subtitle="I'm always open to new opportunities"
              />
            </FadeUp>

            <FadeUp delay={0.1}>
              <p className="text-[var(--text-secondary)] mb-8 max-w-md">
                Whether you have a project in mind, a question, or just want to
                say hello, I&apos;d love to hear from you. Let&apos;s build something
                amazing together.
              </p>
            </FadeUp>

            <div className="space-y-4">
              <SlideIn delay={0.2} direction="left">
                <ContactLink
                  href={`mailto:${personalInfo.email}`}
                  icon={Mail}
                  label="Email"
                  value={personalInfo.email}
                />
              </SlideIn>

              <SlideIn delay={0.3} direction="left">
                <ContactLink
                  href={`tel:${personalInfo.phone.replace(/[^+\d]/g, "")}`}
                  icon={Phone}
                  label="Phone"
                  value={personalInfo.phone}
                />
              </SlideIn>

              <SlideIn delay={0.4} direction="left">
                <ContactLink
                  href={personalInfo.linkedin}
                  icon={Linkedin}
                  label="LinkedIn"
                  value={personalInfo.linkedin.replace(/^https?:\/\/(www\.)?/, "")}
                  external
                />
              </SlideIn>

              <SlideIn delay={0.5} direction="left">
                <ContactLink
                  href={personalInfo.github}
                  icon={Github}
                  label="GitHub"
                  value={personalInfo.github ? personalInfo.github.replace(/^https?:\/\/(www\.)?/, "") : ""}
                  external
                />
              </SlideIn>
            </div>
          </div>

          <FadeUp delay={0.3}>
            <motion.div
              whileHover={{ y: -5 }}
              transition={{ duration: 0.3 }}
              className="glass rounded-2xl p-8"
            >
              <h3 className="font-display text-2xl text-[var(--text-primary)] mb-6">
                Quick Message
              </h3>
              <form onSubmit={handleSubmit} className="space-y-4">
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 }}
                >
                  <label
                    htmlFor="name"
                    className="block text-sm text-[var(--text-muted)] mb-2"
                  >
                    Your Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    className="w-full px-4 py-3 bg-[var(--bg-tertiary)] border border-[var(--border-subtle)] rounded-lg text-[var(--text-primary)] placeholder-[var(--text-muted)] focus:outline-none focus:border-[var(--accent-emerald)] focus:ring-1 focus:ring-[var(--accent-emerald)] transition-all"
                    placeholder="John Doe"
                  />
                </motion.div>
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 }}
                >
                  <label
                    htmlFor="email"
                    className="block text-sm text-[var(--text-muted)] mb-2"
                  >
                    Email Address
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    className="w-full px-4 py-3 bg-[var(--bg-tertiary)] border border-[var(--border-subtle)] rounded-lg text-[var(--text-primary)] placeholder-[var(--text-muted)] focus:outline-none focus:border-[var(--accent-emerald)] focus:ring-1 focus:ring-[var(--accent-emerald)] transition-all"
                    placeholder="john@example.com"
                  />
                </motion.div>
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.6 }}
                >
                  <label
                    htmlFor="message"
                    className="block text-sm text-[var(--text-muted)] mb-2"
                  >
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={4}
                    required
                    className="w-full px-4 py-3 bg-[var(--bg-tertiary)] border border-[var(--border-subtle)] rounded-lg text-[var(--text-primary)] placeholder-[var(--text-muted)] focus:outline-none focus:border-[var(--accent-emerald)] focus:ring-1 focus:ring-[var(--accent-emerald)] transition-all resize-none"
                    placeholder="Tell me about your project..."
                  />
                </motion.div>
                <motion.button
                  type="submit"
                  disabled={isSubmitting}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full py-3 bg-[var(--accent-emerald)] text-white font-medium rounded-lg hover:bg-[var(--accent-emerald-dim)] transition-colors flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      Sending...
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      Send Message
                    </>
                  )}
                </motion.button>
              </form>
            </motion.div>
          </FadeUp>
        </div>
      </div>
    </section>
  );
}
