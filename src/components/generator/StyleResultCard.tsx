"use client";

import { Check, Copy, Heart } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import type { UnicodeStyleDefinition } from "@/types/generator";

interface StyleResultCardProps {
  style: UnicodeStyleDefinition;
  output: string;
  hasInput: boolean;
  isCopied: boolean;
  isFavorite: boolean;
  isHighlighted?: boolean;
  onCopy: (style: UnicodeStyleDefinition, value: string) => void;
  onToggleFavorite: (styleId: string) => void;
}

export function StyleResultCard({
  style,
  output,
  hasInput,
  isCopied,
  isFavorite,
  isHighlighted = false,
  onCopy,
  onToggleFavorite,
}: StyleResultCardProps) {
  const displayOutput = hasInput ? output : style.specimen;

  return (
    <Card
      padding="md"
      className={`flex flex-col justify-between gap-4 transition-colors duration-150 ${
        isHighlighted
          ? "border-accent bg-accent-subtle/20"
          : "hover:border-border-strong"
      }`}
    >
      <div>
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <h3 className="text-sm font-medium text-ink">{style.name}</h3>
              <Badge>{style.category}</Badge>
              {!hasInput ? (
                <span className="font-mono text-[11px] text-ink-muted">
                  Specimen
                </span>
              ) : null}
            </div>
            <p className="mt-1 text-xs leading-5 text-ink-muted">
              {style.description}
            </p>
          </div>

          <div className="flex shrink-0 items-center gap-1.5">
            <button
              type="button"
              onClick={() => onToggleFavorite(style.id)}
              aria-pressed={isFavorite}
              aria-label={
                isFavorite
                  ? `Remove ${style.name} from favorites`
                  : `Add ${style.name} to favorites`
              }
              className={`inline-flex h-8 w-8 items-center justify-center rounded-lg border transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${
                isFavorite
                  ? "border-accent/40 bg-accent-subtle text-accent"
                  : "border-border bg-canvas text-ink-muted hover:border-border-strong hover:text-ink"
              }`}
            >
              <Heart
                className="h-3.5 w-3.5"
                strokeWidth={1.75}
                fill={isFavorite ? "currentColor" : "none"}
              />
            </button>

            <button
              type="button"
              disabled={!hasInput}
              onClick={() => onCopy(style, output)}
              aria-label={`Copy ${style.name} result`}
              className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-border bg-canvas px-2.5 text-xs font-medium text-ink-secondary transition-colors duration-150 hover:border-border-strong hover:text-ink disabled:cursor-not-allowed disabled:opacity-45 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              {isCopied ? (
                <>
                  <Check
                    className="h-3.5 w-3.5 text-accent"
                    strokeWidth={1.75}
                  />
                  <span className="text-accent">Copied</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" strokeWidth={1.5} />
                  <span>Copy</span>
                </>
              )}
            </button>
          </div>
        </div>

        <div
          className={`mt-4 rounded-lg border border-border bg-canvas px-4 py-3.5 ${
            hasInput ? "text-ink" : "text-ink-muted"
          }`}
        >
          <p className="whitespace-pre-wrap break-words text-base leading-7 sm:text-lg">
            {displayOutput}
          </p>
        </div>
      </div>
    </Card>
  );
}
