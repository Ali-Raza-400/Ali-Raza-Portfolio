interface SkillTagProps {
  name: string;
  years: number;
  variant?: "default" | "ai";
}

export function SkillTag({ name, years, variant = "default" }: SkillTagProps) {
  const isAI = variant === "ai";

  return (
    <span
      className={`skill-tag group ${isAI ? "ai-skill-tag" : ""}`}
    >
      {isAI && (
        <span className="ai-glow" />
      )}
      <span className="relative z-10">{name}</span>
      <span
        className={`relative z-10 text-xs ${
          isAI
            ? "text-[var(--accent-cyan)] group-hover:text-[var(--accent-cyan)]"
            : "text-[var(--text-muted)] group-hover:text-[var(--accent-emerald-dim)]"
        }`}
      >
        {years}y
      </span>
    </span>
  );
}
