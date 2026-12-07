"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  Award,
  BookOpen,
  CheckCircle2,
  Clock,
  Layers,
  Play,
  Star,
  Users,
  X,
} from "lucide-react";
import { getLocalizedCourse } from "@/i18n/courseTranslations";
import { Course } from "@/types/course";
import { useLanguage } from "./LanguageProvider";

interface CourseDetailModalProps {
  course: Course | null;
  enrolledIds: Record<string, boolean>;
  onToggleEnroll: (courseId: string) => void;
  onClose: () => void;
}

export function CourseDetailModal({
  course,
  enrolledIds,
  onToggleEnroll,
  onClose,
}: CourseDetailModalProps) {
  const [expandedModule, setExpandedModule] = useState<number>(0);
  const { language, t } = useLanguage();

  useEffect(() => {
    if (!course) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [course, onClose]);

  if (!course) return null;

  const localized = getLocalizedCourse(course, language);
  const isEnrolled = Boolean(enrolledIds[course.id]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-course-title"
    >
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-[#10162F]/65 backdrop-blur-xs"
        onClick={onClose}
      />

      {/* Modal Container */}
      <div className="relative z-10 flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-xl border-2 border-[#10162F] bg-white shadow-[8px_8px_0px_#10162F]">
        {/* Header */}
        <div className="flex items-start justify-between gap-4 border-b border-[#10162F] bg-[#FFF0E5] px-5 py-5 sm:px-7">
          <div>
            <div className="mb-2 flex flex-wrap items-center gap-2">
              <span className="rounded border border-[#10162F] bg-white px-2.5 py-0.5 font-mono text-[11px] font-bold uppercase text-[#10162F]">
                {t.types[course.type]}
              </span>
              <span
                className={`rounded px-2.5 py-0.5 text-xs font-bold ${
                  course.tier === "Free"
                    ? "bg-[#EAFDC6] text-[#14532D] border border-[#14532D]/30"
                    : "bg-[#10162F] text-[#FFD300]"
                }`}
              >
                {t.tiers[course.tier]}
              </span>
              <span className="rounded bg-white/80 px-2.5 py-0.5 text-xs font-semibold text-[#2A3045]">
                {t.levels[course.level]}
              </span>
              {course.certificateIncluded && (
                <span className="inline-flex items-center gap-1 rounded bg-[#EDE9FE] px-2.5 py-0.5 text-xs font-bold text-[#3A10E5]">
                  <Award className="h-3.5 w-3.5" />
                  {t.detail.certificateIncluded}
                </span>
              )}
            </div>

            <h2
              id="modal-course-title"
              className="text-xl font-extrabold text-[#10162F] sm:text-2xl"
            >
              {localized.title}
            </h2>
            <p className="mt-1.5 text-sm text-[#383D52]">
              {localized.subtitle}
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label={t.detail.close}
            className="shrink-0 rounded-md border border-[#10162F] bg-white p-1.5 text-[#10162F] hover:bg-[#FFD300] transition-colors"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Scrollable Body */}
        <div className="flex-1 overflow-y-auto px-5 py-6 sm:px-7 space-y-6">
          {/* Quick Stats Bar */}
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            <div className="rounded-lg border border-[#E2E5EE] bg-[#FAF9F6] p-3">
              <div className="flex items-center gap-1.5 text-xs text-[#5D647D]">
                <Star className="h-3.5 w-3.5 fill-[#FFD300] text-[#10162F]" />
                {t.detail.rating}
              </div>
              <p className="mt-1 text-sm font-extrabold text-[#10162F]">
                {course.rating.toFixed(1)}{" "}
                <span className="font-normal text-[#5D647D]">
                  ({course.reviewCount.toLocaleString()})
                </span>
              </p>
            </div>
            <div className="rounded-lg border border-[#E2E5EE] bg-[#FAF9F6] p-3">
              <div className="flex items-center gap-1.5 text-xs text-[#5D647D]">
                <Clock className="h-3.5 w-3.5 text-[#3A10E5]" />
                {t.detail.duration}
              </div>
              <p className="mt-1 text-sm font-extrabold text-[#10162F]">
                {localized.durationLabel}
              </p>
            </div>
            <div className="rounded-lg border border-[#E2E5EE] bg-[#FAF9F6] p-3">
              <div className="flex items-center gap-1.5 text-xs text-[#5D647D]">
                <BookOpen className="h-3.5 w-3.5 text-[#3A10E5]" />
                {t.detail.content}
              </div>
              <p className="mt-1 text-sm font-extrabold text-[#10162F]">
                {course.lessonCount} {t.card.lessons} · {course.projectCount}{" "}
                {t.detail.projects}
              </p>
            </div>
            <div className="rounded-lg border border-[#E2E5EE] bg-[#FAF9F6] p-3">
              <div className="flex items-center gap-1.5 text-xs text-[#5D647D]">
                <Users className="h-3.5 w-3.5 text-[#3A10E5]" />
                {t.detail.learners}
              </div>
              <p className="mt-1 text-sm font-extrabold text-[#10162F]">
                {course.enrolledCount} {t.detail.enrolled}
              </p>
            </div>
          </div>

          {/* Overview */}
          <div>
            <h3 className="text-sm font-extrabold uppercase tracking-wider text-[#10162F]">
              {t.detail.aboutPrefix} {t.types[course.type].toLowerCase()}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#383D52]">
              {localized.description}
            </p>
          </div>

          {/* What you'll learn */}
          <div className="rounded-lg border border-[#10162F]/20 bg-[#FAF9F6] p-4 sm:p-5">
            <h3 className="text-sm font-extrabold uppercase tracking-wider text-[#10162F]">
              {t.detail.skillsTitle}
            </h3>
            <ul className="mt-3 grid gap-2.5 sm:grid-cols-2">
              {localized.learningOutcomes.map((outcome) => (
                <li
                  key={outcome}
                  className="flex items-start gap-2 text-sm text-[#2A3045]"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#15803D]" />
                  <span>{outcome}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Syllabus */}
          <div>
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-extrabold uppercase tracking-wider text-[#10162F]">
                {t.detail.syllabusTitle} ({localized.syllabus.length}{" "}
                {t.detail.modulesCount})
              </h3>
              <span className="text-xs text-[#5D647D]">
                {localized.updatedLabel}
              </span>
            </div>

            <div className="mt-3 divide-y divide-[#E5E7EB] overflow-hidden rounded-lg border border-[#10162F]">
              {localized.syllabus.map((mod, idx) => {
                const isOpen = expandedModule === idx;
                return (
                  <div key={mod.title} className="bg-white">
                    <button
                      type="button"
                      onClick={() => setExpandedModule(isOpen ? -1 : idx)}
                      className="flex w-full items-center justify-between gap-3 px-4 py-3.5 text-left hover:bg-[#FFF0E5]/50 transition-colors"
                      aria-expanded={isOpen}
                    >
                      <div className="flex items-center gap-3">
                        <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-[#10162F] bg-[#FFD300] font-mono text-xs font-bold text-[#10162F]">
                          {idx + 1}
                        </span>
                        <div>
                          <p className="text-sm font-bold text-[#10162F]">
                            {mod.title}
                          </p>
                          <p className="text-xs text-[#5D647D]">
                            {mod.lessons} {t.card.lessons} · {mod.duration}
                          </p>
                        </div>
                      </div>
                      <Layers className="h-4 w-4 shrink-0 text-[#5D647D]" />
                    </button>

                    {isOpen && (
                      <div className="border-t border-[#E5E7EB] bg-[#FAF9F6] px-4 py-3 pl-13">
                        <p className="text-sm text-[#383D52]">{mod.summary}</p>
                        <div className="mt-2.5 flex flex-wrap gap-1.5">
                          {mod.topics.map((topic) => (
                            <span
                              key={topic}
                              className="rounded border border-[#CBD2E0] bg-white px-2 py-0.5 font-mono text-[11px] text-[#2A3045]"
                            >
                              {topic}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Prerequisites & Instructor */}
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-lg border border-[#E2E5EE] p-4">
              <h4 className="text-xs font-extrabold uppercase tracking-wider text-[#5D647D]">
                {t.detail.prerequisites}
              </h4>
              <ul className="mt-2 space-y-1 text-sm text-[#10162F]">
                {localized.prerequisites.map((pre) => (
                  <li key={pre}>• {pre}</li>
                ))}
              </ul>
            </div>
            <div className="rounded-lg border border-[#E2E5EE] p-4">
              <h4 className="text-xs font-extrabold uppercase tracking-wider text-[#5D647D]">
                {t.detail.curriculumAuthor}
              </h4>
              <p className="mt-2 text-sm font-bold text-[#10162F]">
                {localized.instructor.name}
              </p>
              <p className="text-xs text-[#5D647D]">
                {localized.instructor.role}
              </p>
            </div>
          </div>
        </div>

        {/* Sticky Footer CTA */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#10162F] bg-[#FAF9F6] px-5 py-4 sm:px-7">
          <Link
            href={`/courses/${course.slug}`}
            className="inline-flex items-center gap-1.5 text-sm font-bold text-[#10162F] hover:text-[#3A10E5]"
          >
            {t.detail.openDedicatedPage}
            <ArrowUpRight className="h-4 w-4" />
          </Link>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={onClose}
              className="rounded-md border border-[#10162F] bg-white px-4 py-2 text-sm font-bold text-[#10162F] hover:bg-[#E5E7EB]"
            >
              {t.detail.close}
            </button>
            <button
              type="button"
              onClick={() => onToggleEnroll(course.id)}
              className={`inline-flex items-center gap-2 rounded-md border border-[#10162F] px-5 py-2 text-sm font-bold shadow-[3px_3px_0px_#10162F] transition-transform hover:-translate-y-0.5 ${
                isEnrolled
                  ? "bg-[#EAFDC6] text-[#14532D]"
                  : "bg-[#3A10E5] text-white"
              }`}
            >
              {isEnrolled ? (
                <>
                  <CheckCircle2 className="h-4 w-4" />
                  {t.detail.addedToLearning}
                </>
              ) : (
                <>
                  <Play className="h-4 w-4 fill-current" />
                  {course.tier === "Free"
                    ? t.detail.startFree
                    : t.detail.startWithPro}
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
