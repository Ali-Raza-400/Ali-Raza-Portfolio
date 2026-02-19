import type { LucideIcon } from "lucide-react";

interface ContactLinkProps {
  href: string;
  icon: LucideIcon;
  label: string;
  value: string;
  external?: boolean;
}

export function ContactLink({
  href,
  icon: Icon,
  label,
  value,
  external = false,
}: ContactLinkProps) {
  return (
    <a
      href={href}
      className="contact-link"
      {...(external && { target: "_blank", rel: "noopener noreferrer" })}
    >
      <Icon className="w-5 h-5" />
      <div>
        <div className="text-sm text-[var(--text-muted)]">{label}</div>
        <div>{value}</div>
      </div>
    </a>
  );
}
