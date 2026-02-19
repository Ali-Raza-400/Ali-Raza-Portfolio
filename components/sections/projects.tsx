"use client";

import { FolderOpen } from "lucide-react";
import { motion } from "framer-motion";
import { SectionTitle, ProjectCard, FadeUp } from "@/components/ui";
import { projects } from "@/lib/data";

export function Projects() {
  return (
    <section id="projects" className="relative py-20 md:py-32">
      <div className="max-w-6xl mx-auto px-6">
        <FadeUp>
          <SectionTitle
            icon={FolderOpen}
            title="Featured Projects"
            subtitle="Some of my recent work"
          />
        </FadeUp>

        <div className="grid md:grid-cols-2 gap-6">
          {projects.map((project, index) => (
            <FadeUp key={project.title} delay={0.1 * index}>
              <motion.div
                whileHover={{ y: -8 }}
                transition={{ duration: 0.3 }}
              >
                <ProjectCard {...project} />
              </motion.div>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  );
}
