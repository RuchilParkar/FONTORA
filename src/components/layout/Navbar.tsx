"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu, X } from "lucide-react";
import { BrandMark } from "@/components/layout/BrandMark";
import { Container } from "@/components/ui/Container";
import { PRIMARY_NAV_ITEMS, TOOL_NAV_ITEMS } from "@/lib/navigation";

export function Navbar() {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [toolsDropdownOpen, setToolsDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLLIElement | null>(null);

  const isToolRouteActive = TOOL_NAV_ITEMS.some((item) =>
    pathname.startsWith(item.href)
  );

  useEffect(() => {
    if (!mobileMenuOpen && !toolsDropdownOpen) return;

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setMobileMenuOpen(false);
        setToolsDropdownOpen(false);
      }
    }

    function handleClickOutside(event: MouseEvent) {
      if (
        toolsDropdownOpen &&
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setToolsDropdownOpen(false);
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("mousedown", handleClickOutside);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("mousedown", handleClickOutside);
    };
  }, [mobileMenuOpen, toolsDropdownOpen]);

  const leadingItems = PRIMARY_NAV_ITEMS.slice(0, 3); // Home, Generator, Fonts
  const trailingItems = PRIMARY_NAV_ITEMS.slice(3); // Favorites, About

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-canvas">
      <Container>
        <div className="flex h-16 items-center justify-between gap-4">
          <BrandMark />

          <nav aria-label="Primary navigation" className="hidden md:block">
            <ul className="flex items-center gap-1">
              {leadingItems.map((item) => {
                const isActive =
                  item.href === "/"
                    ? pathname === "/"
                    : pathname.startsWith(item.href);

                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      aria-current={isActive ? "page" : undefined}
                      className={`inline-flex h-9 items-center rounded-lg px-3.5 text-sm font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${
                        isActive
                          ? "bg-surface-subtle text-ink"
                          : "text-ink-secondary hover:bg-surface-subtle/70 hover:text-ink"
                      }`}
                    >
                      {item.label}
                    </Link>
                  </li>
                );
              })}

              <li
                ref={dropdownRef}
                className="relative"
                onBlur={(event) => {
                  if (
                    toolsDropdownOpen &&
                    !event.currentTarget.contains(event.relatedTarget as Node)
                  ) {
                    setToolsDropdownOpen(false);
                  }
                }}
              >
                <button
                  type="button"
                  onClick={() => setToolsDropdownOpen((prev) => !prev)}
                  aria-expanded={toolsDropdownOpen}
                  aria-haspopup="menu"
                  className={`inline-flex h-9 items-center gap-1.5 rounded-lg px-3.5 text-sm font-medium transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${
                    isToolRouteActive || toolsDropdownOpen
                      ? "bg-surface-subtle text-ink"
                      : "text-ink-secondary hover:bg-surface-subtle/70 hover:text-ink"
                  }`}
                >
                  <span>Tools</span>
                  <ChevronDown
                    className={`h-3.5 w-3.5 transition-transform duration-150 ${
                      toolsDropdownOpen ? "rotate-180" : ""
                    }`}
                    strokeWidth={1.5}
                  />
                </button>

                {toolsDropdownOpen ? (
                  <div
                    role="menu"
                    aria-label="Typography tools"
                    className="absolute right-0 mt-2 w-72 rounded-xl border border-border bg-surface p-2 shadow-sm"
                  >
                    {TOOL_NAV_ITEMS.map((tool) => {
                      const active = pathname.startsWith(tool.href);
                      return (
                        <Link
                          key={tool.href}
                          href={tool.href}
                          role="menuitem"
                          onClick={() => setToolsDropdownOpen(false)}
                          className={`block rounded-lg px-3 py-2.5 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${
                            active
                              ? "bg-surface-subtle text-ink"
                              : "hover:bg-surface-subtle/70"
                          }`}
                        >
                          <p className="text-sm font-medium text-ink">
                            {tool.label}
                          </p>
                          {tool.description ? (
                            <p className="mt-0.5 text-xs text-ink-muted">
                              {tool.description}
                            </p>
                          ) : null}
                        </Link>
                      );
                    })}
                  </div>
                ) : null}
              </li>

              {trailingItems.map((item) => {
                const isActive = pathname.startsWith(item.href);

                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      aria-current={isActive ? "page" : undefined}
                      className={`inline-flex h-9 items-center rounded-lg px-3.5 text-sm font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${
                        isActive
                          ? "bg-surface-subtle text-ink"
                          : "text-ink-secondary hover:bg-surface-subtle/70 hover:text-ink"
                      }`}
                    >
                      {item.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation"
            aria-label={
              mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"
            }
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-border bg-surface text-ink transition-colors duration-150 hover:bg-surface-subtle focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent md:hidden"
          >
            {mobileMenuOpen ? (
              <X className="h-4 w-4" strokeWidth={1.5} />
            ) : (
              <Menu className="h-4 w-4" strokeWidth={1.5} />
            )}
          </button>
        </div>
      </Container>

      {mobileMenuOpen ? (
        <nav
          id="mobile-navigation"
          aria-label="Mobile navigation"
          className="border-t border-border bg-canvas md:hidden"
        >
          <Container className="py-4">
            <ul className="flex flex-col gap-1">
              {PRIMARY_NAV_ITEMS.map((item) => {
                const isActive =
                  item.href === "/"
                    ? pathname === "/"
                    : pathname.startsWith(item.href);

                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      aria-current={isActive ? "page" : undefined}
                      onClick={() => setMobileMenuOpen(false)}
                      className={`flex h-11 items-center justify-between rounded-lg px-3 text-sm font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${
                        isActive
                          ? "bg-surface-subtle text-ink"
                          : "text-ink-secondary hover:bg-surface-subtle/70 hover:text-ink"
                      }`}
                    >
                      <span>{item.label}</span>
                      {isActive ? (
                        <span
                          aria-hidden="true"
                          className="h-1.5 w-1.5 rounded-full bg-accent"
                        />
                      ) : null}
                    </Link>
                  </li>
                );
              })}
            </ul>

            <div className="mt-4 border-t border-border pt-4">
              <p className="px-3 text-xs font-medium text-ink-muted">Tools</p>
              <ul className="mt-2 flex flex-col gap-1">
                {TOOL_NAV_ITEMS.map((tool) => {
                  const isActive = pathname.startsWith(tool.href);
                  return (
                    <li key={tool.href}>
                      <Link
                        href={tool.href}
                        aria-current={isActive ? "page" : undefined}
                        onClick={() => setMobileMenuOpen(false)}
                        className={`flex h-10 items-center justify-between rounded-lg px-3 text-sm font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${
                          isActive
                            ? "bg-surface-subtle text-ink"
                            : "text-ink-secondary hover:bg-surface-subtle/70 hover:text-ink"
                        }`}
                      >
                        <span>{tool.label}</span>
                        {isActive ? (
                          <span
                            aria-hidden="true"
                            className="h-1.5 w-1.5 rounded-full bg-accent"
                          />
                        ) : null}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          </Container>
        </nav>
      ) : null}
    </header>
  );
}
