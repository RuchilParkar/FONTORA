export const FAVORITE_STYLES_STORAGE_KEY = "fontora:favorite-unicode-styles";
export const FAVORITES_CHANGE_EVENT = "fontora:favorites-change";

const EMPTY_IDS: string[] = [];
let cachedRawValue: string | null = null;
let cachedParsedIds: string[] = EMPTY_IDS;

export function getFavoriteStyleIdsSnapshot(): string[] {
  if (typeof window === "undefined") {
    return EMPTY_IDS;
  }

  try {
    const raw = window.localStorage.getItem(FAVORITE_STYLES_STORAGE_KEY);
    if (raw === cachedRawValue) {
      return cachedParsedIds;
    }

    cachedRawValue = raw;
    if (!raw) {
      cachedParsedIds = EMPTY_IDS;
      return cachedParsedIds;
    }

    const parsed: unknown = JSON.parse(raw);
    if (
      Array.isArray(parsed) &&
      parsed.every((item): item is string => typeof item === "string")
    ) {
      cachedParsedIds = parsed;
    } else {
      cachedParsedIds = EMPTY_IDS;
    }

    return cachedParsedIds;
  } catch {
    return EMPTY_IDS;
  }
}

export function getFavoriteStyleIdsServerSnapshot(): string[] {
  return EMPTY_IDS;
}

export function saveFavoriteStyleIds(ids: string[]): void {
  if (typeof window === "undefined") {
    return;
  }

  try {
    const unique = Array.from(new Set(ids));
    const serialized = JSON.stringify(unique);
    window.localStorage.setItem(FAVORITE_STYLES_STORAGE_KEY, serialized);
    cachedRawValue = serialized;
    cachedParsedIds = unique;
    window.dispatchEvent(new Event(FAVORITES_CHANGE_EVENT));
  } catch {
    // Ignore quota or privacy-mode storage write failures gracefully.
  }
}

export function toggleFavoriteStyleId(styleId: string): string[] {
  const current = getFavoriteStyleIdsSnapshot();
  const exists = current.includes(styleId);
  const next = exists
    ? current.filter((id) => id !== styleId)
    : [...current, styleId];
  saveFavoriteStyleIds(next);
  return next;
}

export function clearFavoriteStyleIds(): void {
  saveFavoriteStyleIds([]);
}
