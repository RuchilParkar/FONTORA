"use client";

import { useMemo, useRef, useState } from "react";
import { Check, Copy, Info, RotateCcw, X } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Container } from "@/components/ui/Container";
import {
  applyBioUnicodeTransform,
  BIO_DECORATIVE_SYMBOLS,
  BIO_PLATFORM_PRESETS,
  BIO_TEMPLATES,
  BIO_UNICODE_STYLES,
  DEFAULT_BIO_HANDLE,
  DEFAULT_BIO_NAME,
  DEFAULT_BIO_TEXT,
  getBioLengthStats,
  insertBioSymbol,
} from "@/lib/tools/bio-styler";

export function BioStylerWorkspace() {
  const [bioText, setBioText] = useState<string>(DEFAULT_BIO_TEXT);
  const [displayName, setDisplayName] = useState<string>(DEFAULT_BIO_NAME);
  const [handle, setHandle] = useState<string>(DEFAULT_BIO_HANDLE);
  const [selectedPlatform, setSelectedPlatform] = useState<string>("instagram");
  const [charLimit, setCharLimit] = useState<number>(150);
  const [copied, setCopied] = useState<boolean>(false);
  const [announcement, setAnnouncement] = useState<string>("");

  const textareaRef = useRef<HTMLTextAreaElement | null>(null);

  const stats = useMemo(
    () => getBioLengthStats(bioText, charLimit),
    [bioText, charLimit]
  );

  function handleSelectPlatform(presetId: string, limit: number) {
    setSelectedPlatform(presetId);
    setCharLimit(limit);
  }

  function handleCustomLimitChange(raw: string) {
    const parsed = Number(raw);
    if (!Number.isNaN(parsed) && parsed >= 10 && parsed <= 1000) {
      setSelectedPlatform("custom");
      setCharLimit(Math.round(parsed));
    }
  }

  function handleApplyUnicodeStyle(styleId: string, styleName: string) {
    const el = textareaRef.current;
    const start = el?.selectionStart ?? 0;
    const end = el?.selectionEnd ?? 0;

    const result = applyBioUnicodeTransform(bioText, start, end, styleId);
    setBioText(result.nextText);
    setAnnouncement(
      result.appliedToSelection
        ? `Applied ${styleName} to selected text.`
        : `Applied ${styleName} to bio.`
    );

    window.requestAnimationFrame(() => {
      if (!textareaRef.current) return;
      textareaRef.current.focus();
      textareaRef.current.setSelectionRange(
        result.nextSelectionStart,
        result.nextSelectionEnd
      );
    });
  }

  function handleInsertSymbol(symbol: string) {
    const el = textareaRef.current;
    const start = el?.selectionStart ?? bioText.length;
    const end = el?.selectionEnd ?? bioText.length;

    const result = insertBioSymbol(bioText, start, end, symbol);
    setBioText(result.nextText);
    setAnnouncement(`Inserted ${symbol}.`);

    window.requestAnimationFrame(() => {
      if (!textareaRef.current) return;
      textareaRef.current.focus();
      textareaRef.current.setSelectionRange(
        result.nextCaretPos,
        result.nextCaretPos
      );
    });
  }

  function handleLoadTemplate(content: string, templateName: string) {
    setBioText(content);
    setAnnouncement(`Loaded ${templateName} bio template.`);
  }

  function handleClear() {
    setBioText("");
    setAnnouncement("Bio editor cleared.");
    textareaRef.current?.focus();
  }

  function handleReset() {
    setBioText(DEFAULT_BIO_TEXT);
    setDisplayName(DEFAULT_BIO_NAME);
    setHandle(DEFAULT_BIO_HANDLE);
    setSelectedPlatform("instagram");
    setCharLimit(150);
    setAnnouncement("Bio editor reset to default.");
  }

  async function handleCopyBio() {
    if (bioText.length === 0) return;
    try {
      await navigator.clipboard.writeText(bioText);
      setCopied(true);
      setAnnouncement("Copied bio text to clipboard.");
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setAnnouncement("Clipboard permission unavailable in this browser.");
    }
  }

  return (
    <section className="py-12 sm:py-16">
      <Container>
        <div className="max-w-3xl">
          <p className="font-mono text-xs font-medium text-accent">
            Typography Utility · Bio Composition
          </p>
          <h1 className="mt-3 font-serif text-4xl font-medium tracking-[-0.02em] text-ink sm:text-5xl leading-[1.08]">
            Instagram Bio Styler
          </h1>
          <p className="mt-4 text-base leading-7 text-ink-secondary sm:text-lg sm:leading-8">
            Compose clean multi-line bios with selective Unicode styling,
            quiet decorative markers, and configurable platform character
            limits.
          </p>
        </div>

        <div className="sr-only" aria-live="polite" aria-atomic="true">
          {announcement}
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left Editor Column */}
          <div className="lg:col-span-7 space-y-6">
            <Card padding="md">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className="text-sm font-medium text-ink">
                  Platform limit
                </span>
                <div className="flex flex-wrap items-center gap-1.5">
                  {BIO_PLATFORM_PRESETS.map((preset) => (
                    <button
                      key={preset.id}
                      type="button"
                      onClick={() =>
                        handleSelectPlatform(preset.id, preset.limit)
                      }
                      className={`rounded-md border px-2.5 py-1 text-xs font-medium transition-colors duration-150 cursor-pointer ${
                        selectedPlatform === preset.id
                          ? "border-ink bg-ink text-canvas"
                          : "border-border bg-canvas text-ink-secondary hover:border-border-strong hover:text-ink"
                      }`}
                    >
                      {preset.label} ({preset.limit})
                    </button>
                  ))}
                  <label
                    htmlFor="custom-bio-limit"
                    className="sr-only"
                  >
                    Custom character limit
                  </label>
                  <input
                    id="custom-bio-limit"
                    type="number"
                    min={10}
                    max={1000}
                    value={charLimit}
                    onChange={(event) =>
                      handleCustomLimitChange(event.target.value)
                    }
                    aria-label="Custom character limit"
                    className="h-7 w-16 rounded-md border border-border-strong bg-canvas px-2 text-center font-mono text-xs text-ink tabular-nums focus:border-ink focus:outline-none"
                  />
                </div>
              </div>

              <div className="mt-5 flex flex-wrap items-center justify-between gap-2">
                <label
                  htmlFor="bio-editor-textarea"
                  className="text-sm font-medium text-ink"
                >
                  Bio editor
                </label>
                <div className="flex items-center gap-3">
                  <span
                    className={`font-mono text-xs tabular-nums ${
                      stats.isOverLimit
                        ? "font-medium text-accent"
                        : "text-ink-muted"
                    }`}
                  >
                    {stats.count} / {charLimit} chars (
                    {stats.isOverLimit
                      ? `${Math.abs(stats.remaining)} over`
                      : `${stats.remaining} left`}
                    )
                  </span>
                </div>
              </div>

              <textarea
                ref={textareaRef}
                id="bio-editor-textarea"
                rows={5}
                value={bioText}
                onChange={(event) => setBioText(event.target.value)}
                placeholder="Write your bio or select a template below. Highlight any text to transform just that selection."
                className="mt-2.5 w-full resize-y rounded-lg border border-border-strong bg-canvas px-4 py-3 text-base leading-7 text-ink placeholder:text-ink-muted focus:border-ink focus:outline-none"
              />

              <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-2">
                  <Button
                    variant="primary"
                    size="md"
                    disabled={bioText.length === 0}
                    onClick={handleCopyBio}
                  >
                    {copied ? (
                      <>
                        <Check className="h-4 w-4" strokeWidth={1.75} />
                        Copied Bio
                      </>
                    ) : (
                      <>
                        <Copy className="h-4 w-4" strokeWidth={1.5} />
                        Copy Bio
                      </>
                    )}
                  </Button>
                  <Button
                    variant="secondary"
                    size="md"
                    disabled={bioText.length === 0}
                    onClick={handleClear}
                  >
                    <X className="h-4 w-4" strokeWidth={1.5} />
                    Clear
                  </Button>
                  <Button variant="ghost" size="md" onClick={handleReset}>
                    <RotateCcw className="h-4 w-4" strokeWidth={1.5} />
                    Reset
                  </Button>
                </div>
              </div>
            </Card>

            {/* Unicode Transforms & Symbol Insertion */}
            <Card padding="md">
              <div>
                <h2 className="text-sm font-medium text-ink">
                  Apply Unicode text style
                </h2>
                <p className="mt-1 text-xs text-ink-muted">
                  Select text inside the editor to style a specific phrase, or
                  click without selection to style the whole bio.
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {BIO_UNICODE_STYLES.map((style) => (
                    <button
                      key={style.id}
                      type="button"
                      disabled={bioText.length === 0}
                      onClick={() =>
                        handleApplyUnicodeStyle(style.id, style.name)
                      }
                      className="inline-flex items-center gap-2 rounded-lg border border-border bg-canvas px-3 py-1.5 text-xs text-ink transition-colors duration-150 hover:border-border-strong hover:bg-surface-subtle disabled:opacity-45 cursor-pointer"
                    >
                      <span className="font-medium">{style.name}</span>
                      <span className="text-ink-muted">{style.specimen}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="mt-6 border-t border-border pt-5">
                <h2 className="text-sm font-medium text-ink">
                  Insert decorative symbol at cursor
                </h2>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {BIO_DECORATIVE_SYMBOLS.map((symbol) => (
                    <button
                      key={symbol}
                      type="button"
                      onClick={() => handleInsertSymbol(symbol)}
                      aria-label={`Insert symbol ${symbol}`}
                      className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-canvas text-sm text-ink transition-colors duration-150 hover:border-border-strong hover:bg-surface-subtle cursor-pointer"
                    >
                      {symbol}
                    </button>
                  ))}
                </div>
              </div>
            </Card>
          </div>

          {/* Right Preview & Templates Column */}
          <div className="lg:col-span-5 space-y-6">
            <Card padding="md">
              <div className="flex items-center justify-between border-b border-border pb-3">
                <span className="text-sm font-medium text-ink">
                  Profile Preview
                </span>
                <Badge variant={stats.isOverLimit ? "accent" : "neutral"}>
                  {stats.isOverLimit ? "Over limit" : "Within limit"}
                </Badge>
              </div>

              <div className="mt-4 grid grid-cols-2 gap-3">
                <div>
                  <label
                    htmlFor="preview-name-input"
                    className="text-xs text-ink-muted"
                  >
                    Display name
                  </label>
                  <input
                    id="preview-name-input"
                    type="text"
                    value={displayName}
                    onChange={(event) => setDisplayName(event.target.value)}
                    className="mt-1 h-9 w-full rounded-md border border-border bg-canvas px-3 text-xs text-ink focus:border-ink focus:outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor="preview-handle-input"
                    className="text-xs text-ink-muted"
                  >
                    Handle
                  </label>
                  <input
                    id="preview-handle-input"
                    type="text"
                    value={handle}
                    onChange={(event) => setHandle(event.target.value)}
                    className="mt-1 h-9 w-full rounded-md border border-border bg-canvas px-3 text-xs text-ink focus:border-ink focus:outline-none"
                  />
                </div>
              </div>

              <div className="mt-4 rounded-xl border border-border bg-canvas p-5">
                <div className="flex items-center gap-3.5">
                  <div
                    aria-hidden="true"
                    className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-border-strong bg-surface font-serif text-lg font-medium text-ink"
                  >
                    {(displayName.trim()[0] ?? "F").toUpperCase()}
                  </div>
                  <div className="min-w-0">
                    <p className="truncate text-sm font-medium text-ink">
                      {displayName.trim() || DEFAULT_BIO_NAME}
                    </p>
                    <p className="truncate font-mono text-xs text-ink-muted">
                      @{handle.trim().replace(/^@/, "") || DEFAULT_BIO_HANDLE}
                    </p>
                  </div>
                </div>

                <div className="mt-4 border-t border-border pt-4">
                  {bioText.trim().length > 0 ? (
                    <p className="whitespace-pre-wrap break-words text-sm leading-6 text-ink">
                      {bioText}
                    </p>
                  ) : (
                    <p className="text-sm text-ink-muted">
                      Your formatted bio preview will appear here as you type.
                    </p>
                  )}
                </div>
              </div>

              <div className="mt-4 flex items-start gap-2.5 rounded-lg border border-border bg-surface-subtle/60 p-3 text-xs leading-5 text-ink-secondary">
                <Info
                  className="mt-0.5 h-4 w-4 shrink-0 text-accent"
                  strokeWidth={1.5}
                />
                <p>
                  Platform note: Instagram and other social apps do not support
                  every Unicode block uniformly across all devices, and screen
                  readers may read mathematical alphanumeric characters
                  individually. Use stylized Unicode sparingly for short lines.
                </p>
              </div>
            </Card>

            <Card padding="md">
              <h2 className="text-sm font-medium text-ink">
                Prebuilt Bio Layouts
              </h2>
              <p className="mt-1 text-xs text-ink-muted">
                Load a structured starting layout into the editor.
              </p>

              <div className="mt-4 space-y-2.5">
                {BIO_TEMPLATES.map((template) => (
                  <button
                    key={template.id}
                    type="button"
                    onClick={() =>
                      handleLoadTemplate(template.content, template.name)
                    }
                    className="w-full rounded-lg border border-border bg-canvas p-3.5 text-left transition-colors duration-150 hover:border-border-strong hover:bg-surface-subtle/50 cursor-pointer"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-medium text-ink">
                        {template.name}
                      </span>
                      <span className="font-mono text-[11px] text-ink-muted">
                        {template.role}
                      </span>
                    </div>
                    <p className="mt-1.5 whitespace-pre-line text-xs leading-5 text-ink-secondary">
                      {template.content}
                    </p>
                  </button>
                ))}
              </div>
            </Card>
          </div>
        </div>
      </Container>
    </section>
  );
}
