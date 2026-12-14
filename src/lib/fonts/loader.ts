import type { FontFamilyRecord } from "@/types/fonts";

const inFlightOrLoaded = new Map<string, Promise<void>>();
const resolvedStatuses = new Map<string, "loaded" | "error">();

export function getFontFaceKey(fontId: string, weight: number): string {
  return `${fontId}:${weight}`;
}

export function getCachedFontStatus(
  fontId: string,
  weight: number
): "loaded" | "error" | null {
  return resolvedStatuses.get(getFontFaceKey(fontId, weight)) ?? null;
}

/**
 * Lazily loads a single weight of a font family using `FontFace` with `font-display: swap`.
 * Deduplicates concurrent calls and caches outcomes cleanly.
 */
export function loadFontWeight(
  font: FontFamilyRecord,
  weight: number
): Promise<void> {
  if (typeof window === "undefined") {
    return Promise.resolve();
  }

  const key = getFontFaceKey(font.id, weight);
  const existing = inFlightOrLoaded.get(key);
  if (existing) {
    return existing;
  }

  const woff2Url = font.woff2Files[weight];
  if (!woff2Url) {
    const missingErr = new Error(
      `Weight ${weight} is not available for ${font.name}.`
    );
    resolvedStatuses.set(key, "error");
    return Promise.reject(missingErr);
  }

  const promise = (async () => {
    try {
      if (typeof FontFace !== "undefined" && document.fonts) {
        const face = new FontFace(
          font.fontFamily,
          `url("${woff2Url}") format("woff2")`,
          {
            weight: String(weight),
            style: "normal",
            display: "swap",
          }
        );
        const loadedFace = await face.load();
        document.fonts.add(loadedFace);
      } else {
        injectFallbackStyleTag(font, weight, woff2Url, key);
      }
      resolvedStatuses.set(key, "loaded");
    } catch (error) {
      resolvedStatuses.set(key, "error");
      inFlightOrLoaded.delete(key);
      throw error;
    }
  })();

  inFlightOrLoaded.set(key, promise);
  return promise;
}

function injectFallbackStyleTag(
  font: FontFamilyRecord,
  weight: number,
  woff2Url: string,
  key: string
): void {
  const existingTag = document.querySelector(
    `style[data-fontora-face="${key}"]`
  );
  if (existingTag) return;

  const style = document.createElement("style");
  style.setAttribute("data-fontora-face", key);
  style.textContent = `
@font-face {
  font-family: "${font.fontFamily}";
  src: url("${woff2Url}") format("woff2");
  font-weight: ${weight};
  font-style: normal;
  font-display: swap;
}`;
  document.head.appendChild(style);
}
