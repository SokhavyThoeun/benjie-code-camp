import { DURATION_BUCKETS } from "@/data/courses";
import { getLocalizedCourse } from "@/i18n/courseTranslations";
import { Language } from "@/i18n/translations";
import {
  Course,
  CourseLevel,
  CourseTier,
  CourseType,
  DurationBucket,
  FilterState,
} from "@/types/course";

export const DEFAULT_FILTERS: FilterState = {
  search: "",
  levels: [],
  types: [],
  durations: [],
  tiers: [],
  topic: null,
  sortBy: "popular",
};

function matchesSearch(course: Course, query: string, lang: Language): boolean {
  const q = query.trim().toLowerCase();
  if (!q) return true;
  const localized = lang === "en" ? course : getLocalizedCourse(course, lang);
  return (
    course.title.toLowerCase().includes(q) ||
    course.subtitle.toLowerCase().includes(q) ||
    course.description.toLowerCase().includes(q) ||
    localized.title.toLowerCase().includes(q) ||
    localized.subtitle.toLowerCase().includes(q) ||
    localized.description.toLowerCase().includes(q) ||
    course.type.toLowerCase().includes(q) ||
    course.topics.some((t) => t.toLowerCase().includes(q))
  );
}

function matchesDurations(course: Course, durations: DurationBucket[]): boolean {
  if (durations.length === 0) return true;
  return durations.some((bucketId) => {
    const bucket = DURATION_BUCKETS.find((b) => b.id === bucketId);
    return bucket ? bucket.matches(course.durationHours) : false;
  });
}

export function filterCourses(
  courses: Course[],
  filters: FilterState,
  ignoreFacet?: keyof Pick<FilterState, "levels" | "types" | "durations" | "tiers">,
  language: Language = "en"
): Course[] {
  const filtered = courses.filter((course) => {
    if (!matchesSearch(course, filters.search, language)) return false;

    if (filters.topic && filters.topic !== "All Topics") {
      if (!course.topics.includes(filters.topic)) return false;
    }

    if (
      ignoreFacet !== "levels" &&
      filters.levels.length > 0 &&
      !filters.levels.includes(course.level)
    ) {
      return false;
    }

    if (
      ignoreFacet !== "types" &&
      filters.types.length > 0 &&
      !filters.types.includes(course.type)
    ) {
      return false;
    }

    if (
      ignoreFacet !== "durations" &&
      !matchesDurations(course, filters.durations)
    ) {
      return false;
    }

    if (
      ignoreFacet !== "tiers" &&
      filters.tiers.length > 0 &&
      !filters.tiers.includes(course.tier)
    ) {
      return false;
    }

    return true;
  });

  return [...filtered].sort((a, b) => {
    switch (filters.sortBy) {
      case "rating":
        return b.rating - a.rating || b.reviewCount - a.reviewCount;
      case "shortest":
        return a.durationHours - b.durationHours;
      case "newest": {
        const aNew = a.badge === "New" ? 1 : 0;
        const bNew = b.badge === "New" ? 1 : 0;
        return bNew - aNew || b.reviewCount - a.reviewCount;
      }
      case "popular":
      default:
        return b.reviewCount - a.reviewCount;
    }
  });
}

export function computeFacetCounts(
  courses: Course[],
  filters: FilterState,
  language: Language = "en"
) {
  const baseForTier = filterCourses(courses, filters, "tiers", language);
  const baseForLevel = filterCourses(courses, filters, "levels", language);
  const baseForType = filterCourses(courses, filters, "types", language);
  const baseForDuration = filterCourses(courses, filters, "durations", language);

  const tiers: Record<CourseTier, number> = {
    Free: baseForTier.filter((c) => c.tier === "Free").length,
    Pro: baseForTier.filter((c) => c.tier === "Pro").length,
  };

  const levels: Record<CourseLevel, number> = {
    Beginner: baseForLevel.filter((c) => c.level === "Beginner").length,
    Intermediate: baseForLevel.filter((c) => c.level === "Intermediate").length,
    Advanced: baseForLevel.filter((c) => c.level === "Advanced").length,
  };

  const types: Record<CourseType, number> = {
    Course: baseForType.filter((c) => c.type === "Course").length,
    "Skill Path": baseForType.filter((c) => c.type === "Skill Path").length,
    "Career Path": baseForType.filter((c) => c.type === "Career Path").length,
    "Guided Project": baseForType.filter((c) => c.type === "Guided Project").length,
  };

  const durations: Record<DurationBucket, number> = {
    "under-5": baseForDuration.filter((c) =>
      DURATION_BUCKETS[0].matches(c.durationHours)
    ).length,
    "5-10": baseForDuration.filter((c) =>
      DURATION_BUCKETS[1].matches(c.durationHours)
    ).length,
    "10-20": baseForDuration.filter((c) =>
      DURATION_BUCKETS[2].matches(c.durationHours)
    ).length,
    "20-plus": baseForDuration.filter((c) =>
      DURATION_BUCKETS[3].matches(c.durationHours)
    ).length,
  };

  return { tiers, levels, types, durations };
}

export function countActiveFilters(filters: FilterState): number {
  return (
    filters.levels.length +
    filters.types.length +
    filters.durations.length +
    filters.tiers.length +
    (filters.topic && filters.topic !== "All Topics" ? 1 : 0) +
    (filters.search.trim() ? 1 : 0)
  );
}
