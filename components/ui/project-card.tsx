import { ExternalLink, Sparkles } from "lucide-react";

interface ProjectCardProps {
  title: string;
  description: string;
  tags: string[];
  url?: string;
  featured?: boolean;
}

export function ProjectCard({
  title,
  description,
  tags,
  url,
  featured,
}: ProjectCardProps) {
  return (
    <div className={`project-card p-6 ${featured ? "md:col-span-2" : ""}`}>
      <div className="flex items-start justify-between gap-4 mb-4">
        <h3 className="font-display text-xl text-[var(--text-primary)] min-w-0 flex-1 pr-2">
          {title}
        </h3>
        <div className="flex items-center gap-2 shrink-0">
          {url && (
            <a
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[var(--text-muted)] hover:text-[var(--accent-emerald)] transition-colors"
              aria-label={`Visit ${title}`}
            >
              <ExternalLink className="w-5 h-5" />
            </a>
          )}
          {featured && (
            <span className="flex items-center gap-1 text-xs font-medium text-[var(--accent-gold)] bg-[var(--accent-gold)]/10 px-2 py-1 rounded-full border border-[var(--accent-gold)]/20">
              <Sparkles className="w-3 h-3" />
              Featured
            </span>
          )}
        </div>
      </div>
      <p className="text-[var(--text-secondary)] mb-4 leading-relaxed">
        {description}
      </p>
      <div className="flex flex-wrap gap-2">
        {tags.map((tag) => (
          <span
            key={tag}
            className="text-xs px-2 py-1 rounded-md bg-[var(--bg-tertiary)] text-[var(--text-muted)] border border-[var(--border-subtle)] hover:border-[var(--accent-emerald)]/50 transition-colors"
          >
            {tag}
          </span>
        ))}
      </div>
    </div>
  );
}
