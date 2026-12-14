interface SectionHeaderProps {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  className?: string;
}

export function SectionHeader({
  eyebrow,
  title,
  description,
  align = "left",
  className = "",
}: SectionHeaderProps) {
  const alignment = align === "center" ? "text-center mx-auto" : "text-left";

  return (
    <div className={`max-w-2xl ${alignment} ${className}`.trim()}>
      {eyebrow ? (
        <p className="mb-3 font-mono text-xs font-medium text-accent">
          {eyebrow}
        </p>
      ) : null}
      <h2 className="font-serif text-3xl font-medium tracking-[-0.02em] text-ink sm:text-4xl leading-[1.15]">
        {title}
      </h2>
      {description ? (
        <p className="mt-4 text-base leading-7 text-ink-secondary sm:text-lg sm:leading-8">
          {description}
        </p>
      ) : null}
    </div>
  );
}
