"use client";

import Link from "next/link";
import { ArrowUpRight, Award, BookOpen, Clock, Star } from "lucide-react";
import { getLocalizedCourse } from "@/i18n/courseTranslations";
import { Course, CourseLevel, CourseType } from "@/types/course";
import { useLanguage } from "./LanguageProvider";

interface CourseCardProps {
  course: Course;
  onSelect: (course: Course) => void;
}

const TYPE_STYLES: Record<
  CourseType,
  { stripBg: string; stripText: string; border: string }
> = {
  Course: {
    stripBg: "bg-[#F3F4F8]",
    stripText: "text-[#10162F]",
    border: "border-[#CBD2E0]",
  },
  "Skill Path": {
    stripBg: "bg-[#EDE9FE]",
    stripText: "text-[#3A10E5]",
    border: "border-[#C4B5FD]",
  },
  "Career Path": {
    stripBg: "bg-[#10162F]",
    stripText: "text-[#FFD300]",
    border: "border-[#10162F]",
  },
  "Guided Project": {
    stripBg: "bg-[#DCFCE7]",
    stripText: "text-[#166534]",
    border: "border-[#86EFAC]",
  },
};

function LevelBars({ level }: { level: CourseLevel }) {
  const filledCount =
    level === "Beginner" ? 1 : level === "Intermediate" ? 2 : 3;
  return (
    <span className="inline-flex items-end gap-[2px]" aria-hidden="true">
      {[1, 2, 3].map((bar) => (
        <span
          key={bar}
          className={`w-[3px] rounded-xs ${
            bar === 1 ? "h-2" : bar === 2 ? "h-2.5" : "h-3.5"
          } ${bar <= filledCount ? "bg-[#10162F]" : "bg-[#CBD2E0]"}`}
        />
      ))}
    </span>
  );
}

function formatReviewCount(count: number): string {
  if (count >= 1000) {
    return `${(count / 1000).toFixed(1)}k`;
  }
  return String(count);
}

export function CourseCard({ course, onSelect }: CourseCardProps) {
  const { language, t } = useLanguage();
  const localized = getLocalizedCourse(course, language);
  const typeStyle = TYPE_STYLES[course.type];

  return (
    <article className="card-interactive group flex flex-col overflow-hidden rounded-lg border border-[#10162F] bg-white">
      {/* Top Type Strip */}
      <div
        className={`flex items-center justify-between border-b border-[#10162F]/15 px-4 py-2 ${typeStyle.stripBg}`}
      >
        <span
          className={`font-mono text-[11px] font-bold uppercase tracking-wider ${typeStyle.stripText}`}
        >
          {t.types[course.type]}
        </span>
        <div className="flex items-center gap-1.5">
          {course.badge && (
            <span
              className={`rounded px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide ${
                course.badge === "New"
                  ? "bg-[#3A10E5] text-white"
                  : course.badge === "Certificate"
                  ? "bg-[#FFD300] text-[#10162F]"
                  : "bg-white text-[#10162F] border border-[#10162F]/25"
              }`}
            >
              {t.badges[course.badge]}
            </span>
          )}
          <span
            className={`rounded px-2 py-0.5 text-[11px] font-bold ${
              course.tier === "Free"
                ? "bg-[#EAFDC6] text-[#14532D] border border-[#14532D]/20"
                : "bg-[#10162F] text-white border border-white/20"
            }`}
          >
            {t.tiers[course.tier]}
          </span>
        </div>
      </div>

      {/* Main Clickable Card Body */}
      <button
        type="button"
        onClick={() => onSelect(course)}
        className="flex flex-1 flex-col p-5 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#3A10E5]"
      >
        <h3 className="text-lg font-extrabold leading-snug text-[#10162F] group-hover:text-[#3A10E5] transition-colors">
          {localized.title}
        </h3>

        <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-[#4A4F63]">
          {localized.subtitle}
        </p>

        {/* Topics */}
        <div className="mt-4 flex flex-wrap gap-1.5">
          {course.topics.map((topic) => (
            <span
              key={topic}
              className="rounded-md bg-[#FAF9F6] border border-[#E2E5EE] px-2 py-0.5 text-[11px] font-semibold text-[#4A4F63]"
            >
              {t.topics[topic] ?? topic}
            </span>
          ))}
        </div>

        {/* Bottom Metadata pushed to bottom */}
        <div className="mt-auto pt-5">
          <div className="flex flex-wrap items-center justify-between gap-2 border-t border-dashed border-[#D6DAE6] pt-3.5 text-xs font-semibold text-[#2A3045]">
            <div className="flex items-center gap-3">
              <span className="inline-flex items-center gap-1.5">
                <LevelBars level={course.level} />
                <span>{t.levels[course.level]}</span>
              </span>
              <span className="inline-flex items-center gap-1 text-[#4A4F63]">
                <BookOpen className="h-3.5 w-3.5" />
                {course.lessonCount} {t.card.lessons}
              </span>
            </div>

            <span className="inline-flex items-center gap-1 text-[#4A4F63]">
              <Clock className="h-3.5 w-3.5" />
              {localized.durationLabel}
            </span>
          </div>

          <div className="mt-3 flex items-center justify-between text-xs">
            <div className="flex items-center gap-1">
              <Star className="h-3.5 w-3.5 fill-[#FFD300] text-[#10162F]" />
              <span className="font-bold text-[#10162F]">
                {course.rating.toFixed(1)}
              </span>
              <span className="text-[#5D647D]">
                ({formatReviewCount(course.reviewCount)})
              </span>
            </div>

            <div className="flex items-center gap-2">
              {course.certificateIncluded && (
                <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#3A10E5]">
                  <Award className="h-3.5 w-3.5" />
                  {t.card.certificate}
                </span>
              )}
            </div>
          </div>
        </div>
      </button>

      {/* Subtle Footer Action Row */}
      <div className="flex items-center justify-between border-t border-[#E5E7EB] bg-[#FAF9F6] px-5 py-2.5 text-xs font-bold">
        <button
          type="button"
          onClick={() => onSelect(course)}
          className="text-[#3A10E5] hover:underline"
        >
          {t.card.quickPreview}
        </button>
        <Link
          href={`/courses/${course.slug}`}
          className="inline-flex items-center gap-1 text-[#10162F] hover:text-[#3A10E5]"
        >
          {t.card.fullSyllabus}
          <ArrowUpRight className="h-3.5 w-3.5" />
        </Link>
      </div>
    </article>
  );
}
