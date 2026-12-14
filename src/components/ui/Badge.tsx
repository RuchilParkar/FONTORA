import type { ReactNode } from "react";

interface BadgeProps {
  children: ReactNode;
  variant?: "neutral" | "accent";
  className?: string;
}

export function Badge({
  children,
  variant = "neutral",
  className = "",
}: BadgeProps) {
  const styles =
    variant === "accent"
      ? "bg-accent-subtle text-accent border-accent/20"
      : "bg-surface-subtle text-ink-secondary border-border";

  return (
    <span
      className={`inline-flex items-center rounded-md border px-2.5 py-1 font-mono text-xs leading-none ${styles} ${className}`.trim()}
    >
      {children}
    </span>
  );
}
