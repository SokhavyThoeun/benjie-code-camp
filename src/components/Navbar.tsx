"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Menu, Search, Sparkles, Terminal, X } from "lucide-react";
import { CourseType } from "@/types/course";
import { useLanguage } from "./LanguageProvider";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { SnowToggle } from "./SnowToggle";

interface NavbarProps {
  search: string;
  onSearchChange: (value: string) => void;
  onQuickTypeFilter?: (type: CourseType | null) => void;
  activeType?: CourseType | null;
}

export function Navbar({
  search,
  onSearchChange,
  onQuickTypeFilter,
  activeType = null,
}: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const searchInputRef = useRef<HTMLInputElement>(null);
  const { t } = useLanguage();

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (
        e.key === "/" &&
        document.activeElement?.tagName !== "INPUT" &&
        document.activeElement?.tagName !== "TEXTAREA"
      ) {
        e.preventDefault();
        searchInputRef.current?.focus();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const navItems: { label: string; typeFilter: CourseType | null }[] = [
    { label: t.nav.allCatalog, typeFilter: null },
    { label: t.nav.courses, typeFilter: "Course" },
    { label: t.nav.skillPaths, typeFilter: "Skill Path" },
    { label: t.nav.careerPaths, typeFilter: "Career Path" },
  ];

  const handleNavClick = (typeFilter: CourseType | null) => {
    if (onQuickTypeFilter) {
      onQuickTypeFilter(typeFilter);
    }
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#10162F] bg-white/95 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
        {/* Left: Brand + Nav links */}
        <div className="flex items-center gap-5">
          <Link
            href="/"
            className="flex items-center gap-2.5 text-[#10162F] focus:outline-none group"
          >
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md border border-[#10162F] bg-[#FFD300] shadow-[2px_2px_0px_#10162F] transition-transform group-hover:-translate-y-0.5">
              <Terminal className="h-5 w-5 text-[#10162F]" strokeWidth={2.4} />
            </span>
            <span className="whitespace-nowrap text-base sm:text-lg font-extrabold tracking-tight">
              Benjie Code Camp
            </span>
          </Link>

          <nav
            aria-label="Primary"
            className="hidden xl:flex items-center gap-1"
          >
            {navItems.map((item) => {
              const isActive =
                activeType === item.typeFilter && onQuickTypeFilter;
              return onQuickTypeFilter ? (
                <button
                  key={item.label}
                  type="button"
                  onClick={() => handleNavClick(item.typeFilter)}
                  className={`whitespace-nowrap rounded-md px-2.5 py-1.5 text-sm font-semibold transition-colors ${
                    isActive
                      ? "bg-[#10162F] text-white"
                      : "text-[#10162F] hover:bg-[#FFF0E5]"
                  }`}
                >
                  {item.label}
                </button>
              ) : (
                <Link
                  key={item.label}
                  href="/"
                  className="whitespace-nowrap rounded-md px-2.5 py-1.5 text-sm font-semibold text-[#10162F] hover:bg-[#FFF0E5] transition-colors"
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Center/Right: Search bar + Language Switcher + CTA */}
        <div className="flex flex-1 items-center justify-end gap-2.5 max-w-2xl">
          <div className="relative flex-1 max-w-sm">
            <Search
              className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#5D647D]"
              aria-hidden="true"
            />
            <input
              ref={searchInputRef}
              type="search"
              value={search}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder={t.nav.searchPlaceholder}
              aria-label={t.nav.searchPlaceholder}
              className="w-full rounded-md border border-[#10162F] bg-[#FAF9F6] py-2 pl-9 pr-10 text-sm text-[#10162F] placeholder:text-[#5D647D] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#3A10E5]"
            />
            {search ? (
              <button
                type="button"
                onClick={() => onSearchChange("")}
                aria-label={t.nav.clearSearch}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded p-0.5 text-[#5D647D] hover:bg-[#E5E7EB] hover:text-[#10162F]"
              >
                <X className="h-4 w-4" />
              </button>
            ) : (
              <kbd className="pointer-events-none hidden sm:inline-flex absolute right-2.5 top-1/2 -translate-y-1/2 items-center rounded border border-[#CBD2E0] bg-white px-1.5 py-0.5 font-mono text-[11px] font-medium text-[#5D647D]">
                /
              </kbd>
            )}
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            <SnowToggle compact />
            <div className="hidden sm:block">
              <LanguageSwitcher compact />
            </div>
          </div>

          <div className="hidden md:flex items-center gap-2 shrink-0">
            <Link
              href="#catalog-grid"
              className="whitespace-nowrap rounded-md px-2.5 py-2 text-sm font-semibold text-[#10162F] hover:bg-[#FFF0E5] transition-colors"
            >
              {t.nav.logIn}
            </Link>
            <Link
              href="#catalog-grid"
              className="whitespace-nowrap inline-flex items-center gap-1.5 rounded-md border border-[#10162F] bg-[#3A10E5] px-3.5 py-2 text-sm font-bold text-white shadow-[2px_2px_0px_#10162F] transition-transform hover:-translate-y-0.5 active:translate-y-0"
            >
              <Sparkles className="h-3.5 w-3.5" />
              {t.nav.joinFree}
            </Link>
          </div>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileMenuOpen}
            className="inline-flex items-center justify-center rounded-md border border-[#10162F] p-2 text-[#10162F] hover:bg-[#FFF0E5] xl:hidden"
          >
            {mobileMenuOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Nav Drawer */}
      {mobileMenuOpen && (
        <div className="border-t border-[#10162F] bg-white px-4 py-4 xl:hidden">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2 border-b border-[#E5E7EB] pb-3 sm:hidden">
            <SnowToggle />
            <LanguageSwitcher />
          </div>
          <nav className="flex flex-col gap-1.5" aria-label="Mobile Navigation">
            {navItems.map((item) => {
              const isActive =
                activeType === item.typeFilter && onQuickTypeFilter;
              return onQuickTypeFilter ? (
                <button
                  key={item.label}
                  type="button"
                  onClick={() => handleNavClick(item.typeFilter)}
                  className={`flex items-center justify-between rounded-md px-3 py-2 text-left text-sm font-semibold ${
                    isActive
                      ? "bg-[#10162F] text-white"
                      : "text-[#10162F] hover:bg-[#FFF0E5]"
                  }`}
                >
                  {item.label}
                </button>
              ) : (
                <Link
                  key={item.label}
                  href="/"
                  onClick={() => setMobileMenuOpen(false)}
                  className="rounded-md px-3 py-2 text-sm font-semibold text-[#10162F] hover:bg-[#FFF0E5]"
                >
                  {item.label}
                </Link>
              );
            })}
            <div className="mt-2 flex items-center gap-2 border-t border-[#E5E7EB] pt-3 md:hidden">
              <Link
                href="#catalog-grid"
                onClick={() => setMobileMenuOpen(false)}
                className="flex-1 rounded-md border border-[#10162F] py-2 text-center text-sm font-semibold text-[#10162F]"
              >
                {t.nav.logIn}
              </Link>
              <Link
                href="#catalog-grid"
                onClick={() => setMobileMenuOpen(false)}
                className="flex-1 rounded-md border border-[#10162F] bg-[#3A10E5] py-2 text-center text-sm font-bold text-white"
              >
                {t.nav.joinFree}
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
