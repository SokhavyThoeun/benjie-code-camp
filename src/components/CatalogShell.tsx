"use client";

import { useMemo, useState } from "react";
import { ArrowUpDown, SearchX, SlidersHorizontal, X } from "lucide-react";
import {
  computeFacetCounts,
  countActiveFilters,
  DEFAULT_FILTERS,
  filterCourses,
} from "@/lib/filterCourses";
import {
  Course,
  CourseLevel,
  CourseTier,
  CourseType,
  DurationBucket,
  FilterState,
} from "@/types/course";
import { CourseCard } from "./CourseCard";
import { CourseDetailModal } from "./CourseDetailModal";
import { FilterSidebar } from "./FilterSidebar";
import { HeroHeader } from "./HeroHeader";
import { useLanguage } from "./LanguageProvider";
import { Navbar } from "./Navbar";

interface CatalogShellProps {
  courses: Course[];
}

function toggleItem<T>(list: T[], item: T): T[] {
  return list.includes(item)
    ? list.filter((i) => i !== item)
    : [...list, item];
}

export function CatalogShell({ courses }: CatalogShellProps) {
  const [filters, setFilters] = useState<FilterState>(DEFAULT_FILTERS);
  const [selectedCourse, setSelectedCourse] = useState<Course | null>(null);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
  const [enrolledIds, setEnrolledIds] = useState<Record<string, boolean>>({});
  const { language, t } = useLanguage();

  const handleToggleEnroll = (courseId: string) => {
    setEnrolledIds((prev) => ({ ...prev, [courseId]: !prev[courseId] }));
  };

  const filteredCourses = useMemo(
    () => filterCourses(courses, filters, undefined, language),
    [courses, filters, language]
  );

  const facetCounts = useMemo(
    () => computeFacetCounts(courses, filters, language),
    [courses, filters, language]
  );

  const activeFilterCount = useMemo(
    () => countActiveFilters(filters),
    [filters]
  );

  const freeCount = useMemo(
    () => courses.filter((c) => c.tier === "Free").length,
    [courses]
  );

  const handleQuickTypeFilter = (type: CourseType | null) => {
    setFilters((prev) => ({
      ...prev,
      types: type ? [type] : [],
    }));
  };

  const activeNavType = filters.types.length === 1 ? filters.types[0] : null;

  const activeChips: { key: string; label: string; onRemove: () => void }[] = [
    ...filters.tiers.map((tier) => ({
      key: `tier-${tier}`,
      label: `${t.filters.priceChipPrefix} ${t.tiers[tier]}`,
      onRemove: () =>
        setFilters((prev) => ({
          ...prev,
          tiers: prev.tiers.filter((tItem) => tItem !== tier),
        })),
    })),
    ...filters.levels.map((level) => ({
      key: `level-${level}`,
      label: `${t.filters.levelChipPrefix} ${t.levels[level]}`,
      onRemove: () =>
        setFilters((prev) => ({
          ...prev,
          levels: prev.levels.filter((l) => l !== level),
        })),
    })),
    ...filters.types.map((type) => ({
      key: `type-${type}`,
      label: `${t.filters.typeChipPrefix} ${t.types[type]}`,
      onRemove: () =>
        setFilters((prev) => ({
          ...prev,
          types: prev.types.filter((tItem) => tItem !== type),
        })),
    })),
    ...filters.durations.map((dur) => ({
      key: `dur-${dur}`,
      label: t.durations[dur],
      onRemove: () =>
        setFilters((prev) => ({
          ...prev,
          durations: prev.durations.filter((d) => d !== dur),
        })),
    })),
    ...(filters.topic
      ? [
          {
            key: `topic-${filters.topic}`,
            label: `${t.filters.topicChipPrefix} ${
              t.topics[filters.topic] ?? filters.topic
            }`,
            onRemove: () => setFilters((prev) => ({ ...prev, topic: null })),
          },
        ]
      : []),
    ...(filters.search.trim()
      ? [
          {
            key: "search",
            label: `${t.filters.searchChipPrefix} "${filters.search.trim()}"`,
            onRemove: () => setFilters((prev) => ({ ...prev, search: "" })),
          },
        ]
      : []),
  ];

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar
        search={filters.search}
        onSearchChange={(search) => setFilters((prev) => ({ ...prev, search }))}
        onQuickTypeFilter={handleQuickTypeFilter}
        activeType={activeNavType}
      />

      <HeroHeader
        totalCount={courses.length}
        freeCount={freeCount}
        selectedTopic={filters.topic}
        onSelectTopic={(topic) => setFilters((prev) => ({ ...prev, topic }))}
      />

      <main
        id="catalog-grid"
        className="mx-auto w-full max-w-7xl flex-1 px-4 py-8 sm:px-6 lg:px-8"
      >
        <div className="flex flex-col gap-8 lg:flex-row">
          <FilterSidebar
            filters={filters}
            facetCounts={facetCounts}
            activeFilterCount={activeFilterCount}
            onToggleTier={(tier: CourseTier) =>
              setFilters((prev) => ({
                ...prev,
                tiers: toggleItem(prev.tiers, tier),
              }))
            }
            onToggleLevel={(level: CourseLevel) =>
              setFilters((prev) => ({
                ...prev,
                levels: toggleItem(prev.levels, level),
              }))
            }
            onToggleType={(type: CourseType) =>
              setFilters((prev) => ({
                ...prev,
                types: toggleItem(prev.types, type),
              }))
            }
            onToggleDuration={(duration: DurationBucket) =>
              setFilters((prev) => ({
                ...prev,
                durations: toggleItem(prev.durations, duration),
              }))
            }
            onClearAll={() => setFilters(DEFAULT_FILTERS)}
            mobileOpen={mobileFiltersOpen}
            onCloseMobile={() => setMobileFiltersOpen(false)}
          />

          {/* Main Grid Column */}
          <div className="min-w-0 flex-1">
            {/* Toolbar: Result count + Mobile Filter Button + Sort */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E5E7EB] pb-4">
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => setMobileFiltersOpen(true)}
                  className="inline-flex items-center gap-2 rounded-md border border-[#10162F] bg-white px-3.5 py-2 text-sm font-bold text-[#10162F] shadow-[2px_2px_0px_#10162F] lg:hidden"
                >
                  <SlidersHorizontal className="h-4 w-4 text-[#3A10E5]" />
                  {t.filters.title}
                  {activeFilterCount > 0 && (
                    <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-[#3A10E5] px-1.5 text-[11px] font-bold text-white">
                      {activeFilterCount}
                    </span>
                  )}
                </button>

                <p className="text-sm font-semibold text-[#383D52]">
                  {t.filters.showingPrefix}{" "}
                  <span className="font-extrabold text-[#10162F]">
                    {filteredCourses.length}
                  </span>{" "}
                  {t.filters.showingOf} {courses.length}{" "}
                  {t.filters.showingSuffix}
                </p>
              </div>

              <div className="flex items-center gap-2">
                <label
                  htmlFor="sort-catalog"
                  className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#5D647D]"
                >
                  <ArrowUpDown className="h-3.5 w-3.5" />
                  {t.filters.sortLabel}
                </label>
                <select
                  id="sort-catalog"
                  value={filters.sortBy}
                  onChange={(e) =>
                    setFilters((prev) => ({
                      ...prev,
                      sortBy: e.target.value as FilterState["sortBy"],
                    }))
                  }
                  className="rounded-md border border-[#10162F] bg-white px-3 py-1.5 text-sm font-semibold text-[#10162F] focus:outline-none focus:ring-2 focus:ring-[#3A10E5]"
                >
                  <option value="popular">{t.filters.sortPopular}</option>
                  <option value="rating">{t.filters.sortRating}</option>
                  <option value="shortest">{t.filters.sortShortest}</option>
                  <option value="newest">{t.filters.sortNewest}</option>
                </select>
              </div>
            </div>

            {/* Active Filter Chips */}
            {activeChips.length > 0 && (
              <div className="mt-4 flex flex-wrap items-center gap-2">
                {activeChips.map((chip) => (
                  <button
                    key={chip.key}
                    type="button"
                    onClick={chip.onRemove}
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#10162F] bg-[#FFF0E5] px-3 py-1 text-xs font-bold text-[#10162F] hover:bg-[#FFD300] transition-colors"
                  >
                    {chip.label}
                    <X className="h-3.5 w-3.5" />
                  </button>
                ))}
                <button
                  type="button"
                  onClick={() => setFilters(DEFAULT_FILTERS)}
                  className="ml-1 text-xs font-bold text-[#3A10E5] hover:underline"
                >
                  {t.filters.clearAll}
                </button>
              </div>
            )}

            {/* Cards Grid or Empty State */}
            {filteredCourses.length > 0 ? (
              <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
                {filteredCourses.map((course) => (
                  <CourseCard
                    key={course.id}
                    course={course}
                    onSelect={setSelectedCourse}
                  />
                ))}
              </div>
            ) : (
              <div className="mt-8 flex flex-col items-center justify-center rounded-xl border border-dashed border-[#10162F] bg-white px-6 py-14 text-center">
                <span className="flex h-12 w-12 items-center justify-center rounded-full border border-[#10162F] bg-[#FFF0E5]">
                  <SearchX className="h-6 w-6 text-[#10162F]" />
                </span>
                <h3 className="mt-4 text-lg font-extrabold text-[#10162F]">
                  {t.filters.emptyTitle}
                </h3>
                <p className="mt-1.5 max-w-md text-sm text-[#4A4F63]">
                  {t.filters.emptyBody}
                </p>
                <button
                  type="button"
                  onClick={() => setFilters(DEFAULT_FILTERS)}
                  className="mt-5 rounded-md border border-[#10162F] bg-[#FFD300] px-5 py-2.5 text-sm font-bold text-[#10162F] shadow-[3px_3px_0px_#10162F] hover:-translate-y-0.5 transition-transform"
                >
                  {t.filters.resetAll}
                </button>
              </div>
            )}
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="mt-12 border-t border-[#10162F] bg-white">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-4 px-4 py-6 text-xs text-[#4A4F63] sm:flex-row sm:items-center sm:px-6 lg:px-8">
          <p className="font-semibold text-[#10162F]">{t.footer.tagline}</p>
          <p>{t.footer.note}</p>
        </div>
      </footer>

      <CourseDetailModal
        key={selectedCourse?.id ?? "closed"}
        course={selectedCourse}
        enrolledIds={enrolledIds}
        onToggleEnroll={handleToggleEnroll}
        onClose={() => setSelectedCourse(null)}
      />
    </div>
  );
}
