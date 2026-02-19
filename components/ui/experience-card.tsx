import { ChevronRight } from "lucide-react";

interface ExperienceCardProps {
  company: string;
  location: string;
  role: string;
  period: string;
  highlights: string[];
}

export function ExperienceCard({
  company,
  location,
  role,
  period,
  highlights,
}: ExperienceCardProps) {
  return (
    <div className="timeline-item pb-12">
      <div className="glass rounded-xl p-6">
        <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-2 mb-4">
          <div>
            <h3 className="font-display text-xl text-[var(--text-primary)]">
              {role}
            </h3>
            <p className="text-[var(--accent-emerald)] font-medium">{company}</p>
            <p className="text-sm text-[var(--text-muted)]">{location}</p>
          </div>
          <span className="text-sm text-[var(--text-muted)] bg-[var(--bg-tertiary)] px-3 py-1 rounded-full whitespace-nowrap self-start border border-[var(--border-subtle)]">
            {period}
          </span>
        </div>
        <ul className="space-y-2">
          {highlights.map((highlight, i) => (
            <li
              key={i}
              className="flex items-start gap-2 text-[var(--text-secondary)]"
            >
              <ChevronRight className="w-4 h-4 text-[var(--accent-emerald)] mt-1 flex-shrink-0" />
              <span>{highlight}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
