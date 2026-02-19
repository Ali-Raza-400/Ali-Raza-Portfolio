"use client";

import { Briefcase } from "lucide-react";
import { SectionTitle, ExperienceCard, FadeUp, SlideIn } from "@/components/ui";
import { experiences } from "@/lib/data";

export function Experience() {
  return (
    <section id="experience" className="relative py-20 md:py-32">
      <div className="max-w-6xl mx-auto px-6">
        <FadeUp>
          <SectionTitle
            icon={Briefcase}
            title="Work Experience"
            subtitle="My professional journey"
          />
        </FadeUp>

        <div className="max-w-3xl">
          {experiences.map((exp, index) => (
            <SlideIn key={exp.company} delay={0.2 * index} direction="left">
              <ExperienceCard {...exp} />
            </SlideIn>
          ))}
        </div>
      </div>
    </section>
  );
}
