"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Check, Copy, RotateCcw } from "lucide-react";
import { Card } from "@/components/ui/Card";
import {
  buildUnicodePreviewList,
  DEFAULT_PREVIEW_TEXT,
  getSpecimenFamily,
  SAMPLE_PREVIEW_PHRASES,
  SPECIMEN_FAMILIES,
} from "@/lib/typography-preview";
import { countUnicodeCharacters } from "@/lib/unicode/grapheme";
import type { SpecimenFamilyId } from "@/types/typography";

type PreviewMode = "specimen" | "unicode";
type SpecimenSize = 24 | 32 | 40;

const SPECIMEN_SIZES: SpecimenSize[] = [24, 32, 40];

export function LiveTypePreview() {
  const [text, setText] = useState<string>(DEFAULT_PREVIEW_TEXT);
  const [mode, setMode] = useState<PreviewMode>("specimen");
  const [selectedFamily, setSelectedFamily] =
    useState<SpecimenFamilyId>("serif");
  const [specimenSize, setSpecimenSize] = useState<SpecimenSize>(32);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [announcement, setAnnouncement] = useState<string>("");

  const activeFamily = getSpecimenFamily(selectedFamily);
  const displayValue = text.trim().length > 0 ? text : DEFAULT_PREVIEW_TEXT;
  const charCount = countUnicodeCharacters(displayValue).graphemes;
  const unicodeResults = buildUnicodePreviewList(text);
  const isCustomText = text !== DEFAULT_PREVIEW_TEXT;

  async function handleCopy(value: string, id: string, label: string) {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedId(id);
      setAnnouncement(`Copied ${label} preview text to clipboard.`);
      window.setTimeout(() => {
        setCopiedId((current) => (current === id ? null : current));
      }, 1800);
    } catch {
      setAnnouncement("Clipboard permission unavailable in this browser.");
    }
  }

  return (
    <Card padding="none" className="overflow-hidden">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border bg-surface-subtle/60 px-5 py-3.5 sm:px-6">
        <div
          role="tablist"
          aria-label="Preview mode"
          className="inline-flex rounded-lg border border-border bg-canvas p-0.5"
        >
          <button
            type="button"
            role="tab"
            aria-selected={mode === "specimen"}
            onClick={() => setMode("specimen")}
            className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${
              mode === "specimen"
                ? "bg-surface text-ink border border-border"
                : "text-ink-secondary hover:text-ink border border-transparent"
            }`}
          >
            Typeface Specimen
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={mode === "unicode"}
            onClick={() => setMode("unicode")}
            className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${
              mode === "unicode"
                ? "bg-surface text-ink border border-border"
                : "text-ink-secondary hover:text-ink border border-transparent"
            }`}
          >
            Unicode Preview
          </button>
        </div>

        <span className="font-mono text-xs text-ink-muted tabular-nums">
          {charCount} chars
        </span>
      </div>

      <div className="sr-only" aria-live="polite" aria-atomic="true">
        {announcement}
      </div>

      <div className="p-5 sm:p-6">
        <div className="flex items-center justify-between gap-2">
          <label
            htmlFor="preview-text-input"
            className="text-xs font-medium text-ink-secondary"
          >
            Preview phrase
          </label>
          {isCustomText ? (
            <button
              type="button"
              onClick={() => setText(DEFAULT_PREVIEW_TEXT)}
              className="inline-flex items-center gap-1 rounded-md px-2 py-1 text-xs text-ink-muted transition-colors duration-150 hover:bg-surface-subtle hover:text-ink cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              <RotateCcw className="h-3 w-3" strokeWidth={1.5} />
              Reset
            </button>
          ) : null}
        </div>

        <input
          id="preview-text-input"
          type="text"
          value={text}
          onChange={(event) => setText(event.target.value)}
          placeholder={DEFAULT_PREVIEW_TEXT}
          maxLength={120}
          className="mt-2 h-11 w-full rounded-lg border border-border-strong bg-canvas px-3.5 text-sm text-ink placeholder:text-ink-muted transition-colors duration-150 focus:border-ink focus:outline-none"
        />

        <div className="mt-3 flex flex-wrap items-center gap-1.5">
          <span className="mr-1 text-xs text-ink-muted">Samples:</span>
          {SAMPLE_PREVIEW_PHRASES.map((phrase, index) => {
            const isSelected = text === phrase;
            return (
              <button
                key={phrase}
                type="button"
                onClick={() => setText(phrase)}
                className={`rounded-md border px-2.5 py-1 text-xs transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${
                  isSelected
                    ? "border-ink bg-ink text-canvas"
                    : "border-border bg-surface-subtle/60 text-ink-secondary hover:border-border-strong hover:text-ink"
                }`}
              >
                Phrase {index + 1}
              </button>
            );
          })}
        </div>

        {mode === "specimen" ? (
          <div className="mt-6">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border pb-4">
              <div className="flex flex-wrap items-center gap-1.5">
                {SPECIMEN_FAMILIES.map((family) => {
                  const active = family.id === selectedFamily;
                  return (
                    <button
                      key={family.id}
                      type="button"
                      onClick={() => setSelectedFamily(family.id)}
                      className={`rounded-md px-2.5 py-1.5 text-xs font-medium transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${
                        active
                          ? "bg-accent-subtle text-accent"
                          : "text-ink-secondary hover:bg-surface-subtle hover:text-ink"
                      }`}
                    >
                      {family.label}
                    </button>
                  );
                })}
              </div>

              <div
                aria-label="Specimen font size"
                className="flex items-center gap-1 rounded-md border border-border bg-canvas p-0.5"
              >
                {SPECIMEN_SIZES.map((size) => (
                  <button
                    key={size}
                    type="button"
                    onClick={() => setSpecimenSize(size)}
                    className={`rounded px-2 py-0.5 font-mono text-xs tabular-nums transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${
                      specimenSize === size
                        ? "bg-surface text-ink border border-border"
                        : "text-ink-muted hover:text-ink border border-transparent"
                    }`}
                  >
                    {size}px
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-5 min-h-[144px] rounded-lg border border-border bg-canvas p-5 sm:p-6 flex flex-col justify-between">
              <p
                style={{ fontSize: `${specimenSize}px` }}
                className={`${activeFamily.cssVariableClass} leading-[1.22] tracking-[-0.015em] text-ink break-words`}
              >
                {displayValue}
              </p>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-2 border-t border-border pt-3 text-xs text-ink-muted">
                <span className="font-mono">{activeFamily.classification}</span>
                <span>{activeFamily.specimenNote}</span>
              </div>
            </div>
          </div>
        ) : (
          <div className="mt-6 space-y-2.5">
            {unicodeResults.map((item) => {
              const isCopied = copiedId === item.id;
              return (
                <div
                  key={item.id}
                  className="flex items-center justify-between gap-3 rounded-lg border border-border bg-canvas px-4 py-3"
                >
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2 text-xs text-ink-muted">
                      <span className="font-medium text-ink-secondary">
                        {item.label}
                      </span>
                      <span className="font-mono">{item.tag}</span>
                    </div>
                    <p className="mt-1 truncate text-base text-ink">
                      {item.output}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleCopy(item.output, item.id, item.label)}
                    aria-label={`Copy ${item.label} preview text`}
                    className="inline-flex h-8 shrink-0 items-center gap-1.5 rounded-md border border-border bg-surface px-2.5 text-xs font-medium text-ink-secondary transition-colors duration-150 hover:border-border-strong hover:text-ink cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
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
              );
            })}
          </div>
        )}

        <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-border pt-4 text-xs text-ink-muted">
          <span>
            {mode === "specimen"
              ? "Live preview across bundled editorial typefaces"
              : "Previewing 5 foundational Unicode character maps"}
          </span>
          <Link
            href={mode === "specimen" ? "/fonts" : "/generator"}
            className="inline-flex items-center gap-1 font-medium text-accent transition-colors duration-150 hover:text-accent-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            {mode === "specimen"
              ? "Open Real Font Explorer"
              : "Open full Generator"}
            <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.5} />
          </Link>
        </div>
      </div>
    </Card>
  );
}
