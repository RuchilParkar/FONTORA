"use client";

import Link from "next/link";
import { ArrowRight, Heart, RefreshCw } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import { useLazyFont } from "@/hooks/useLazyFont";
import { getWeightLabel } from "@/lib/fonts/registry";
import type { FontFamilyRecord } from "@/types/fonts";

interface FontPreviewCardProps {
  font: FontFamilyRecord;
  previewText: string;
  fontSize: number;
  desiredWeight: number;
  letterSpacing: number;
  lineHeight: number;
  isFavorite: boolean;
  onToggleFavorite: (fontId: string) => void;
}

export function FontPreviewCard({
  font,
  previewText,
  fontSize,
  desiredWeight,
  letterSpacing,
  lineHeight,
  isFavorite,
  onToggleFavorite,
}: FontPreviewCardProps) {
  const { containerRef, resolvedWeight, loadState, retry } = useLazyFont(
    font,
    desiredWeight
  );

  const effectiveFamily =
    loadState === "error"
      ? font.fallbackStack
      : `"${font.fontFamily}", ${font.fallbackStack}`;

  const displayPhrase =
    previewText.trim().length > 0
      ? previewText
      : "Make every word feel different.";

  return (
    <div ref={containerRef} className="h-full">
      <Card
        padding="md"
        className="flex h-full flex-col justify-between gap-5 transition-colors duration-150 hover:border-border-strong"
      >
        <div>
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <Link
                  href={`/fonts/${font.id}`}
                  className="font-serif text-xl font-medium text-ink transition-colors duration-150 hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                >
                  {font.name}
                </Link>
                <Badge>{font.category}</Badge>
              </div>
              <p className="mt-1 text-xs text-ink-muted">
                {font.designers.length > 0
                  ? font.designers.join(", ")
                  : "Open-source foundry"}{" "}
                ·{" "}
                <span className="font-mono tabular-nums">
                  {font.availableWeights.length}{" "}
                  {font.availableWeights.length === 1 ? "weight" : "weights"}
                </span>
              </p>
            </div>

            <button
              type="button"
              onClick={() => onToggleFavorite(font.id)}
              aria-pressed={isFavorite}
              aria-label={
                isFavorite
                  ? `Remove ${font.name} from favorites`
                  : `Add ${font.name} to favorites`
              }
              className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${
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
          </div>

          <div className="mt-4 min-h-[112px] rounded-lg border border-border bg-canvas px-4 py-4 flex items-center">
            <p
              style={{
                fontFamily: effectiveFamily,
                fontWeight: resolvedWeight,
                fontSize: `${fontSize}px`,
                letterSpacing: `${letterSpacing}em`,
                lineHeight,
              }}
              className="w-full break-words text-ink transition-opacity duration-150"
            >
              {displayPhrase}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-border pt-3.5 text-xs">
          <div className="flex items-center gap-2 text-ink-muted">
            <span className="font-mono tabular-nums">
              {resolvedWeight} {getWeightLabel(resolvedWeight)}
            </span>
            {resolvedWeight !== desiredWeight ? (
              <span className="text-ink-muted">(closest)</span>
            ) : null}
            {loadState === "loading" ? (
              <span className="font-mono text-[11px] text-ink-muted">
                · Loading…
              </span>
            ) : null}
            {loadState === "error" ? (
              <button
                type="button"
                onClick={retry}
                className="inline-flex items-center gap-1 text-accent hover:text-accent-hover cursor-pointer"
              >
                <RefreshCw className="h-3 w-3" strokeWidth={1.5} />
                Fallback active · Retry
              </button>
            ) : null}
          </div>

          <Link
            href={`/fonts/${font.id}`}
            className="inline-flex items-center gap-1.5 font-medium text-ink transition-colors duration-150 hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            <span>View details</span>
            <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.5} />
          </Link>
        </div>
      </Card>
    </div>
  );
}
