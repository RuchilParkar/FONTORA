import Link from "next/link";

interface BrandMarkProps {
  showTagline?: boolean;
}

export function BrandMark({ showTagline = false }: BrandMarkProps) {
  return (
    <Link
      href="/"
      className="group inline-flex items-center gap-2.5 rounded-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
      aria-label="FONTORA Home"
    >
      <span
        aria-hidden="true"
        className="flex h-8 w-8 items-center justify-center rounded-lg border border-border-strong bg-surface transition-colors duration-150 group-hover:border-ink"
      >
        <svg
          width="16"
          height="16"
          viewBox="0 0 16 16"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="text-ink"
        >
          <path
            d="M4 3H12.5V4.5H5.75V7.5H11V9H5.75V13.5H4V3Z"
            fill="currentColor"
          />
          <circle cx="11.75" cy="12.25" r="1.25" fill="#9A3D22" />
        </svg>
      </span>
      <span className="flex flex-col">
        <span className="font-serif text-lg font-medium tracking-[-0.02em] text-ink leading-none">
          FONTORA
        </span>
        {showTagline ? (
          <span className="mt-1 text-xs text-ink-muted leading-none">
            Your words. Your typography. Your style.
          </span>
        ) : null}
      </span>
    </Link>
  );
}
