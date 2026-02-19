import { Sparkles } from "lucide-react";

interface AIBadgeProps {
  text?: string;
}

export function AIBadge({ text = "AI-Native Developer" }: AIBadgeProps) {
  return (
    <span className="ai-badge">
      <span className="ai-badge-glow" />
      <Sparkles className="w-3 h-3 relative z-10" />
      <span className="relative z-10 font-mono text-xs">{text}</span>
    </span>
  );
}
