"use client";

import { useState } from "react";
import {
  ChevronDown,
  ChevronUp,
  RotateCcw,
  SlidersHorizontal,
  X,
} from "lucide-react";
import { DURATION_BUCKETS } from "@/data/courses";
import {
  CourseLevel,
  CourseTier,
  CourseType,
  DurationBucket,
  FilterState,
} from "@/types/course";
import { useLanguage } from "./LanguageProvider";

interface FacetCounts {
  tiers: Record<CourseTier, number>;
  levels: Record<CourseLevel, number>;
  types: Record<CourseType, number>;
  durations: Record<DurationBucket, number>;
}

interface FilterSidebarProps {
  filters: FilterState;
  facetCounts: FacetCounts;
  activeFilterCount: number;
  onToggleTier: (tier: CourseTier) => void;
  onToggleLevel: (level: CourseLevel) => void;
  onToggleType: (type: CourseType) => void;
  onToggleDuration: (duration: DurationBucket) => void;
  onClearAll: () => void;
  mobileOpen: boolean;
  onCloseMobile: () => void;
}

interface FilterGroupProps {
  title: string;
  defaultOpen?: boolean;
  children: React.ReactNode;
}

function FilterGroup({ title, defaultOpen = true, children }: FilterGroupProps) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className="border-b border-[#E5E7EB] py-4 last:border-b-0">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        className="flex w-full items-center justify-between text-left text-sm font-bold text-[#10162F] hover:text-[#3A10E5]"
        aria-expanded={open}
      >
        <span>{title}</span>
        {open ? (
          <ChevronUp className="h-4 w-4 text-[#5D647D]" />
        ) : (
          <ChevronDown className="h-4 w-4 text-[#5D647D]" />
        )}
      </button>
      {open && <div className="mt-3 space-y-2">{children}</div>}
    </div>
  );
}

interface FilterCheckboxRowProps {
  label: string;
  count: number;
  checked: boolean;
  onChange: () => void;
  badgeHint?: string;
}

function FilterCheckboxRow({
  label,
  count,
  checked,
  onChange,
  badgeHint,
}: FilterCheckboxRowProps) {
  return (
    <label className="flex cursor-pointer items-center justify-between rounded-md px-1.5 py-1 text-sm transition-colors hover:bg-[#FFF0E5]/70">
      <span className="flex items-center gap-2.5">
        <input
          type="checkbox"
          checked={checked}
          onChange={onChange}
          className="h-4 w-4 rounded border-[#10162F] text-[#3A10E5] accent-[#3A10E5] focus:ring-[#3A10E5]"
        />
        <span
          className={`${
            checked ? "font-bold text-[#10162F]" : "font-medium text-[#2A3045]"
          }`}
        >
          {label}
        </span>
        {badgeHint && (
          <span className="rounded bg-[#FFD300]/60 px-1.5 py-0.5 text-[10px] font-bold uppercase text-[#10162F]">
            {badgeHint}
          </span>
        )}
      </span>
      <span className="font-mono text-xs text-[#5D647D]">{count}</span>
    </label>
  );
}

const LEVELS: CourseLevel[] = ["Beginner", "Intermediate", "Advanced"];
const TYPES: CourseType[] = [
  "Course",
  "Skill Path",
  "Career Path",
  "Guided Project",
];
const TIERS: CourseTier[] = ["Free", "Pro"];

export function FilterSidebar({
  filters,
  facetCounts,
  activeFilterCount,
  onToggleTier,
  onToggleLevel,
  onToggleType,
  onToggleDuration,
  onClearAll,
  mobileOpen,
  onCloseMobile,
}: FilterSidebarProps) {
  const { t } = useLanguage();

  const sidebarContent = (
    <div className="rounded-lg border border-[#10162F] bg-white p-5 shadow-[3px_3px_0px_#10162F]">
      <div className="flex items-center justify-between border-b border-[#10162F] pb-3.5">
        <div className="flex items-center gap-2">
          <SlidersHorizontal className="h-4 w-4 text-[#3A10E5]" />
          <h2 className="text-base font-extrabold text-[#10162F]">
            {t.filters.title}
          </h2>
          {activeFilterCount > 0 && (
            <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-[#3A10E5] px-1.5 text-[11px] font-bold text-white">
              {activeFilterCount}
            </span>
          )}
        </div>
        {activeFilterCount > 0 && (
          <button
            type="button"
            onClick={onClearAll}
            className="inline-flex items-center gap-1 text-xs font-bold text-[#3A10E5] hover:underline"
          >
            <RotateCcw className="h-3 w-3" />
            {t.filters.clearAll}
          </button>
        )}
      </div>

      {/* Price: Free / Pro */}
      <FilterGroup title={t.filters.price}>
        {TIERS.map((tier) => (
          <FilterCheckboxRow
            key={tier}
            label={t.tiers[tier]}
            count={facetCounts.tiers[tier]}
            checked={filters.tiers.includes(tier)}
            onChange={() => onToggleTier(tier)}
            badgeHint={tier === "Pro" ? t.filters.certHint : undefined}
          />
        ))}
      </FilterGroup>

      {/* Level */}
      <FilterGroup title={t.filters.level}>
        {LEVELS.map((level) => (
          <FilterCheckboxRow
            key={level}
            label={t.levels[level]}
            count={facetCounts.levels[level]}
            checked={filters.levels.includes(level)}
            onChange={() => onToggleLevel(level)}
          />
        ))}
      </FilterGroup>

      {/* Type */}
      <FilterGroup title={t.filters.type}>
        {TYPES.map((type) => (
          <FilterCheckboxRow
            key={type}
            label={t.types[type]}
            count={facetCounts.types[type]}
            checked={filters.types.includes(type)}
            onChange={() => onToggleType(type)}
          />
        ))}
      </FilterGroup>

      {/* Time to complete */}
      <FilterGroup title={t.filters.timeToComplete}>
        {DURATION_BUCKETS.map((bucket) => (
          <FilterCheckboxRow
            key={bucket.id}
            label={t.durations[bucket.id]}
            count={facetCounts.durations[bucket.id]}
            checked={filters.durations.includes(bucket.id)}
            onChange={() => onToggleDuration(bucket.id)}
          />
        ))}
      </FilterGroup>
    </div>
  );

  return (
    <>
      {/* Desktop Sticky Sidebar */}
      <aside
        aria-label={t.filters.title}
        className="hidden lg:block lg:w-64 xl:w-72 shrink-0"
      >
        <div className="sticky top-24">{sidebarContent}</div>
      </aside>

      {/* Mobile / Tablet Slide-over Drawer */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-50 flex lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label={t.filters.title}
        >
          <div
            className="fixed inset-0 bg-[#10162F]/60 backdrop-blur-xs"
            onClick={onCloseMobile}
          />
          <div className="relative z-10 flex h-full w-full max-w-xs flex-col overflow-y-auto bg-[#FAF9F6] p-4 shadow-xl">
            <div className="mb-3 flex items-center justify-between">
              <span className="text-sm font-extrabold uppercase tracking-wider text-[#10162F]">
                {t.filters.mobileTitle}
              </span>
              <button
                type="button"
                onClick={onCloseMobile}
                aria-label={t.detail.close}
                className="rounded-md border border-[#10162F] bg-white p-1.5 text-[#10162F]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            {sidebarContent}
            <button
              type="button"
              onClick={onCloseMobile}
              className="mt-4 w-full rounded-md border border-[#10162F] bg-[#3A10E5] py-2.5 text-sm font-bold text-white shadow-[2px_2px_0px_#10162F]"
            >
              {t.filters.showResults}
            </button>
          </div>
        </div>
      )}
    </>
  );
}
