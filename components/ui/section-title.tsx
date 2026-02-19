import type { LucideIcon } from "lucide-react";

interface SectionTitleProps {
  icon: LucideIcon;
  title: string;
  subtitle?: string;
}

export function SectionTitle({ icon: Icon, title, subtitle }: SectionTitleProps) {
  return (
    <div className="mb-12">
      <div className="flex items-center gap-3 mb-2">
        <div className="p-2 rounded-lg bg-[var(--bg-tertiary)] border border-[var(--border-subtle)] group-hover:border-[var(--accent-emerald)] transition-colors">
          <Icon className="w-5 h-5 text-[var(--accent-emerald)]" />
        </div>
        <h2 className="font-display text-3xl md:text-4xl text-[var(--text-primary)]">
          {title}
        </h2>
      </div>
      {subtitle && (
        <p className="text-[var(--text-muted)] ml-14">{subtitle}</p>
      )}
    </div>
  );
}
