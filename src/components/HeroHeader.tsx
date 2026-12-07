"use client";

import Link from "next/link";
import { Award, BookOpen, ChevronRight, Code2, Layers } from "lucide-react";
import { TOPIC_PILLS } from "@/data/courses";
import { useLanguage } from "./LanguageProvider";

interface HeroHeaderProps {
  totalCount: number;
  freeCount: number;
  selectedTopic: string | null;
  onSelectTopic: (topic: string | null) => void;
}

export function HeroHeader({
  totalCount,
  freeCount,
  selectedTopic,
  onSelectTopic,
}: HeroHeaderProps) {
  const { t } = useLanguage();

  return (
    <section className="hero-grid-pattern border-b border-[#10162F]">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="mb-5">
          <ol className="flex flex-wrap items-center gap-1.5 text-xs sm:text-sm font-medium text-[#4A4F63]">
            <li>
              <Link
                href="/"
                className="hover:text-[#3A10E5] hover:underline underline-offset-4"
              >
                {t.hero.breadcrumbCatalog}
              </Link>
            </li>
            <li aria-hidden="true">
              <ChevronRight className="h-3.5 w-3.5 text-[#5D647D]" />
            </li>
            <li>
              <span className="hover:text-[#3A10E5]">
                {t.hero.breadcrumbLanguages}
              </span>
            </li>
            <li aria-hidden="true">
              <ChevronRight className="h-3.5 w-3.5 text-[#5D647D]" />
            </li>
            <li aria-current="page" className="font-bold text-[#10162F]">
              {t.hero.breadcrumbPython}
            </li>
          </ol>
        </nav>

        <div className="grid gap-6 lg:grid-cols-[1fr_auto] lg:items-end">
          <div className="max-w-3xl">
            <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#10162F] bg-white px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#10162F]">
              <Code2 className="h-3.5 w-3.5 text-[#3A10E5]" />
              {t.hero.languageCatalogBadge}
            </div>

            <h1 className="text-3xl font-extrabold tracking-tight text-[#10162F] sm:text-4xl lg:text-[2.75rem] lg:leading-[1.15]">
              {t.hero.title}
            </h1>

            <p className="mt-3 text-base leading-relaxed text-[#383D52] sm:text-lg">
              {t.hero.summary}
            </p>
          </div>

          {/* Summary Stat Strip */}
          <div className="grid grid-cols-3 gap-2.5 sm:gap-3 lg:w-[360px]">
            <div className="rounded-lg border border-[#10162F] bg-white p-3 shadow-[2px_2px_0px_#10162F]">
              <div className="flex items-center gap-1.5 text-xs font-semibold text-[#5D647D]">
                <BookOpen className="h-3.5 w-3.5 text-[#3A10E5]" />
                {t.hero.statCatalog}
              </div>
              <p className="mt-1 text-xl font-extrabold text-[#10162F]">
                {totalCount}
              </p>
              <p className="text-[11px] text-[#5D647D]">
                {t.hero.statCoursesPaths}
              </p>
            </div>
            <div className="rounded-lg border border-[#10162F] bg-white p-3 shadow-[2px_2px_0px_#10162F]">
              <div className="flex items-center gap-1.5 text-xs font-semibold text-[#5D647D]">
                <Layers className="h-3.5 w-3.5 text-[#15803D]" />
                {t.hero.statFree}
              </div>
              <p className="mt-1 text-xl font-extrabold text-[#10162F]">
                {freeCount}
              </p>
              <p className="text-[11px] text-[#5D647D]">
                {t.hero.statOpenTracks}
              </p>
            </div>
            <div className="rounded-lg border border-[#10162F] bg-white p-3 shadow-[2px_2px_0px_#10162F]">
              <div className="flex items-center gap-1.5 text-xs font-semibold text-[#5D647D]">
                <Award className="h-3.5 w-3.5 text-[#B45309]" />
                {t.hero.statLevels}
              </div>
              <p className="mt-1 text-xl font-extrabold text-[#10162F]">3</p>
              <p className="text-[11px] text-[#5D647D]">
                {t.hero.statBegToAdv}
              </p>
            </div>
          </div>
        </div>

        {/* Topic Quick Filter Pills */}
        <div className="mt-6 flex flex-wrap items-center gap-2">
          <span className="mr-1 text-xs font-bold uppercase tracking-wider text-[#4A4F63]">
            {t.hero.focusLabel}
          </span>
          {TOPIC_PILLS.map((topic) => {
            const isAll = topic === "All Topics";
            const isSelected = isAll
              ? !selectedTopic || selectedTopic === "All Topics"
              : selectedTopic === topic;
            return (
              <button
                key={topic}
                type="button"
                onClick={() => onSelectTopic(isAll ? null : topic)}
                className={`rounded-full border px-3.5 py-1.5 text-xs sm:text-sm font-semibold transition-all ${
                  isSelected
                    ? "border-[#10162F] bg-[#10162F] text-white shadow-[2px_2px_0px_#FFD300]"
                    : "border-[#10162F]/30 bg-white text-[#10162F] hover:border-[#10162F] hover:bg-[#FFD300]/30"
                }`}
              >
                {t.topics[topic] ?? topic}
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
