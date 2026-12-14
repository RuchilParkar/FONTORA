import type { ReactNode } from "react";

interface CardProps {
  children: ReactNode;
  padding?: "none" | "sm" | "md" | "lg";
  className?: string;
}

const PADDING_CLASSES = {
  none: "",
  sm: "p-4 sm:p-5",
  md: "p-6 sm:p-7",
  lg: "p-7 sm:p-9",
};

export function Card({
  children,
  padding = "md",
  className = "",
}: CardProps) {
  return (
    <div
      className={`rounded-xl border border-border bg-surface ${PADDING_CLASSES[padding]} ${className}`.trim()}
    >
      {children}
    </div>
  );
}
