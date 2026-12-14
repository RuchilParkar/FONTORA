"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  getCachedFontStatus,
  getFontFaceKey,
  loadFontWeight,
} from "@/lib/fonts/loader";
import { getClosestAvailableWeight } from "@/lib/fonts/registry";
import type { FontFamilyRecord } from "@/types/fonts";

export type FontLoadState = "idle" | "loading" | "loaded" | "error";

interface UseLazyFontResult {
  containerRef: React.RefObject<HTMLDivElement | null>;
  resolvedWeight: number;
  loadState: FontLoadState;
  retry: () => void;
}

export function useLazyFont(
  font: FontFamilyRecord,
  desiredWeight: number,
  eager = false
): UseLazyFontResult {
  const resolvedWeight = getClosestAvailableWeight(font, desiredWeight);
  const key = getFontFaceKey(font.id, resolvedWeight);

  const containerRef = useRef<HTMLDivElement | null>(null);
  const [isVisible, setIsVisible] = useState<boolean>(eager);
  const [statusMap, setStatusMap] = useState<Record<string, FontLoadState>>({});

  useEffect(() => {
    if (eager || isVisible) return;

    const element = containerRef.current;
    if (!element || typeof IntersectionObserver === "undefined") {
      const timer = window.setTimeout(() => setIsVisible(true), 0);
      return () => window.clearTimeout(timer);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { rootMargin: "240px 0px" }
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, [eager, isVisible]);

  const triggerLoad = useCallback(() => {
    let active = true;
    const cached = getCachedFontStatus(font.id, resolvedWeight);
    if (cached) {
      Promise.resolve().then(() => {
        if (active) {
          setStatusMap((prev) => ({ ...prev, [key]: cached }));
        }
      });
      return () => {
        active = false;
      };
    }

    Promise.resolve().then(() => {
      if (active) {
        setStatusMap((prev) => ({ ...prev, [key]: "loading" }));
      }
    });

    loadFontWeight(font, resolvedWeight)
      .then(() => {
        if (active) {
          setStatusMap((prev) => ({ ...prev, [key]: "loaded" }));
        }
      })
      .catch(() => {
        if (active) {
          setStatusMap((prev) => ({ ...prev, [key]: "error" }));
        }
      });

    return () => {
      active = false;
    };
  }, [font, resolvedWeight, key]);

  useEffect(() => {
    if (!eager && !isVisible) return;
    return triggerLoad();
  }, [eager, isVisible, triggerLoad]);

  const loadState: FontLoadState =
    statusMap[key] ??
    getCachedFontStatus(font.id, resolvedWeight) ??
    (eager || isVisible ? "loading" : "idle");

  return {
    containerRef,
    resolvedWeight,
    loadState,
    retry: triggerLoad,
  };
}
