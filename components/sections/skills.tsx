"use client";

import { Code2, Cpu, Wrench, Sparkles } from "lucide-react";
import { motion } from "framer-motion";
import { SectionTitle, SkillTag, FadeUp, StaggerContainer, StaggerItem } from "@/components/ui";
import { skills } from "@/lib/data";

export function Skills() {
  return (
    <section id="skills" className="relative py-20 md:py-32">
      <div className="max-w-6xl mx-auto px-6">
        <FadeUp>
          <SectionTitle
            icon={Code2}
            title="Technical Skills"
            subtitle="Technologies I work with daily"
          />
        </FadeUp>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {/* Frontend */}
          <FadeUp delay={0.1}>
            <div className="space-y-4">
              <h3 className="text-lg font-medium text-[var(--text-primary)] flex items-center gap-2">
                <motion.span
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  className="p-1.5 rounded-md bg-[var(--accent-emerald)]/10 border border-[var(--accent-emerald)]/20"
                >
                  <Code2 className="w-4 h-4 text-[var(--accent-emerald)]" />
                </motion.span>
                Frontend
              </h3>
              <StaggerContainer staggerDelay={0.05} className="flex flex-wrap gap-2">
                {skills.frontend.map((skill) => (
                  <StaggerItem key={skill.name}>
                    <SkillTag {...skill} />
                  </StaggerItem>
                ))}
              </StaggerContainer>
            </div>
          </FadeUp>

          {/* Backend */}
          <FadeUp delay={0.2}>
            <div className="space-y-4">
              <h3 className="text-lg font-medium text-[var(--text-primary)] flex items-center gap-2">
                <motion.span
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  className="p-1.5 rounded-md bg-[var(--accent-gold)]/10 border border-[var(--accent-gold)]/20"
                >
                  <Cpu className="w-4 h-4 text-[var(--accent-gold)]" />
                </motion.span>
                Backend
              </h3>
              <StaggerContainer staggerDelay={0.05} className="flex flex-wrap gap-2">
                {skills.backend.map((skill) => (
                  <StaggerItem key={skill.name}>
                    <SkillTag {...skill} />
                  </StaggerItem>
                ))}
              </StaggerContainer>
            </div>
          </FadeUp>

          {/* Tools */}
          <FadeUp delay={0.3}>
            <div className="space-y-4">
              <h3 className="text-lg font-medium text-[var(--text-primary)] flex items-center gap-2">
                <motion.span
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  className="p-1.5 rounded-md bg-[var(--text-muted)]/10 border border-[var(--text-muted)]/20"
                >
                  <Wrench className="w-4 h-4 text-[var(--text-muted)]" />
                </motion.span>
                Tools & Testing
              </h3>
              <StaggerContainer staggerDelay={0.05} className="flex flex-wrap gap-2">
                {skills.tools.map((skill) => (
                  <StaggerItem key={skill.name}>
                    <SkillTag {...skill} />
                  </StaggerItem>
                ))}
              </StaggerContainer>
            </div>
          </FadeUp>

          {/* AI Tools */}
          <FadeUp delay={0.4}>
            <div className="space-y-4">
              <h3 className="text-lg font-medium text-[var(--text-primary)] flex items-center gap-2">
                <motion.span
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  className="p-1.5 rounded-md bg-[var(--accent-cyan)]/10 border border-[var(--accent-cyan)]/20 relative overflow-hidden"
                >
                  <motion.span
                    animate={{ opacity: [0.5, 1, 0.5] }}
                    transition={{ repeat: Infinity, duration: 2 }}
                    className="absolute inset-0 bg-gradient-to-r from-[var(--accent-cyan)]/20 to-[var(--accent-purple)]/20"
                  />
                  <Sparkles className="w-4 h-4 text-[var(--accent-cyan)] relative z-10" />
                </motion.span>
                AI & Copilots
              </h3>
              <StaggerContainer staggerDelay={0.05} className="flex flex-wrap gap-2">
                {skills.ai.map((skill) => (
                  <StaggerItem key={skill.name}>
                    <SkillTag {...skill} variant="ai" />
                  </StaggerItem>
                ))}
              </StaggerContainer>
            </div>
          </FadeUp>
        </div>

        {/* AI Philosophy */}
        <FadeUp delay={0.5}>
          <motion.div
            whileHover={{ scale: 1.01 }}
            transition={{ duration: 0.3 }}
            className="mt-16 p-6 rounded-2xl bg-gradient-to-r from-[var(--accent-cyan)]/5 via-[var(--accent-purple)]/5 to-[var(--accent-emerald)]/5 border border-[var(--border-subtle)] relative overflow-hidden"
          >
            <motion.div
              animate={{
                backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
              }}
              transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
              className="absolute inset-0 bg-gradient-to-r from-transparent via-[var(--accent-cyan)]/5 to-transparent bg-[length:200%_100%]"
            />
            <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center gap-4">
              <motion.div
                animate={{ rotate: [0, 5, -5, 0] }}
                transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
                className="p-3 rounded-xl bg-[var(--bg-tertiary)] border border-[var(--accent-cyan)]/20"
              >
                <Sparkles className="w-6 h-6 text-[var(--accent-cyan)]" />
              </motion.div>
              <div>
                <h4 className="font-display text-lg text-[var(--text-primary)] mb-1">
                  AI-Augmented Development
                </h4>
                <p className="text-[var(--text-secondary)] text-sm max-w-2xl">
                  I leverage AI coding assistants like Claude Code, Cursor, and GitHub Copilot to accelerate development,
                  improve code quality, and focus on architecture and user experience. AI is a force multiplier, not a replacement.
                </p>
              </div>
            </div>
          </motion.div>
        </FadeUp>
      </div>
    </section>
  );
}
