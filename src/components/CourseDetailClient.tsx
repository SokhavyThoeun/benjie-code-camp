"use client";

import Link from "next/link";
import {
  ArrowLeft,
  Award,
  BookOpen,
  CheckCircle2,
  ChevronRight,
  Clock,
  Star,
  Terminal,
  Users,
} from "lucide-react";
import { getLocalizedCourse } from "@/i18n/courseTranslations";
import { Course } from "@/types/course";
import { EnrollButton } from "./EnrollButton";
import { useLanguage } from "./LanguageProvider";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { SnowToggle } from "./SnowToggle";

interface CourseDetailClientProps {
  course: Course;
  relatedCourses: Course[];
}

export function CourseDetailClient({
  course,
  relatedCourses,
}: CourseDetailClientProps) {
  const { language, t } = useLanguage();
  const localized = getLocalizedCourse(course, language);

  return (
    <div className="min-h-screen bg-[#FAF9F6] text-[#10162F]">
      {/* Top Bar */}
      <header className="border-b border-[#10162F] bg-white">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
          <Link
            href="/"
            className="flex items-center gap-2.5 text-[#10162F] font-extrabold tracking-tight"
          >
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-[#10162F] bg-[#FFD300] shadow-[2px_2px_0px_#10162F]">
              <Terminal className="h-4 w-4 text-[#10162F]" strokeWidth={2.4} />
            </span>
            <span className="whitespace-nowrap text-base sm:text-lg">
              Benjie Code Camp
            </span>
          </Link>

          <div className="flex items-center gap-2">
            <SnowToggle compact />
            <LanguageSwitcher compact />
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 rounded-md border border-[#10162F] bg-white px-3 py-1.5 text-xs sm:text-sm font-bold text-[#10162F] hover:bg-[#FFF0E5]"
            >
              <ArrowLeft className="h-4 w-4" />
              <span className="hidden sm:inline">{t.detail.backToCatalog}</span>
              <span className="sm:hidden">{t.hero.breadcrumbCatalog}</span>
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Band */}
      <section className="hero-grid-pattern border-b border-[#10162F]">
        <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
          <nav aria-label="Breadcrumb" className="mb-5">
            <ol className="flex flex-wrap items-center gap-1.5 text-xs sm:text-sm font-medium text-[#4A4F63]">
              <li>
                <Link href="/" className="hover:text-[#3A10E5] hover:underline">
                  {t.hero.breadcrumbCatalog}
                </Link>
              </li>
              <li aria-hidden="true">
                <ChevronRight className="h-3.5 w-3.5" />
              </li>
              <li>
                <Link href="/" className="hover:text-[#3A10E5] hover:underline">
                  {t.hero.breadcrumbPython}
                </Link>
              </li>
              <li aria-hidden="true">
                <ChevronRight className="h-3.5 w-3.5" />
              </li>
              <li aria-current="page" className="font-bold text-[#10162F]">
                {localized.title}
              </li>
            </ol>
          </nav>

          <div className="grid gap-8 lg:grid-cols-[1fr_320px] lg:items-start">
            <div>
              <div className="mb-3 flex flex-wrap items-center gap-2">
                <span className="rounded border border-[#10162F] bg-white px-2.5 py-0.5 font-mono text-xs font-bold uppercase">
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
                <span className="rounded bg-white/80 px-2.5 py-0.5 text-xs font-semibold">
                  {t.levels[course.level]}
                </span>
              </div>

              <h1 className="text-3xl font-extrabold tracking-tight text-[#10162F] sm:text-4xl">
                {localized.title}
              </h1>
              <p className="mt-3 text-base leading-relaxed text-[#383D52] sm:text-lg">
                {localized.description}
              </p>

              <div className="mt-5 flex flex-wrap items-center gap-5 text-sm font-semibold text-[#10162F]">
                <span className="inline-flex items-center gap-1.5">
                  <Star className="h-4 w-4 fill-[#FFD300] text-[#10162F]" />
                  {course.rating.toFixed(1)} (
                  {course.reviewCount.toLocaleString()})
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Users className="h-4 w-4 text-[#3A10E5]" />
                  {course.enrolledCount} {t.detail.enrolled}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="h-4 w-4 text-[#3A10E5]" />
                  {localized.durationLabel}
                </span>
              </div>
            </div>

            {/* Enroll Card */}
            <aside className="rounded-xl border-2 border-[#10162F] bg-white p-5 shadow-[5px_5px_0px_#10162F]">
              <EnrollButton tier={course.tier} />
              <dl className="mt-5 space-y-3 border-t border-[#E5E7EB] pt-4 text-sm">
                <div className="flex items-center justify-between">
                  <dt className="flex items-center gap-2 text-[#5D647D]">
                    <BookOpen className="h-4 w-4" />
                    {t.card.lessons}
                  </dt>
                  <dd className="font-bold">{course.lessonCount}</dd>
                </div>
                <div className="flex items-center justify-between">
                  <dt className="flex items-center gap-2 text-[#5D647D]">
                    <Clock className="h-4 w-4" />
                    {t.detail.estimatedTime}
                  </dt>
                  <dd className="font-bold">{localized.durationLabel}</dd>
                </div>
                <div className="flex items-center justify-between">
                  <dt className="flex items-center gap-2 text-[#5D647D]">
                    <Award className="h-4 w-4" />
                    {t.detail.certificateLabel}
                  </dt>
                  <dd className="font-bold">
                    {course.certificateIncluded
                      ? t.detail.included
                      : t.detail.notIncluded}
                  </dd>
                </div>
              </dl>
            </aside>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <main className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8 space-y-10">
        {/* Outcomes */}
        <section className="rounded-xl border border-[#10162F] bg-white p-6">
          <h2 className="text-xl font-extrabold text-[#10162F]">
            {t.detail.whatYouWillLearn}
          </h2>
          <ul className="mt-4 grid gap-3 sm:grid-cols-2">
            {localized.learningOutcomes.map((outcome) => (
              <li
                key={outcome}
                className="flex items-start gap-2.5 text-sm text-[#2A3045]"
              >
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#15803D]" />
                <span>{outcome}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* Full Syllabus */}
        <section>
          <div className="flex items-baseline justify-between">
            <h2 className="text-xl font-extrabold text-[#10162F]">
              {t.detail.syllabusTitle}
            </h2>
            <span className="text-xs font-semibold text-[#5D647D]">
              {localized.syllabus.length} {t.detail.modulesCount} ·{" "}
              {course.lessonCount} {t.card.lessons} · {course.projectCount}{" "}
              {t.detail.projects}
            </span>
          </div>

          <div className="mt-4 space-y-3">
            {localized.syllabus.map((mod, idx) => (
              <div
                key={mod.title}
                className="rounded-xl border border-[#10162F] bg-white p-5"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-3">
                    <span className="flex h-7 w-7 items-center justify-center rounded-full border border-[#10162F] bg-[#FFD300] font-mono text-xs font-bold">
                      {idx + 1}
                    </span>
                    <h3 className="text-base font-extrabold text-[#10162F]">
                      {mod.title}
                    </h3>
                  </div>
                  <span className="font-mono text-xs text-[#5D647D]">
                    {mod.lessons} {t.card.lessons} · {mod.duration}
                  </span>
                </div>
                <p className="mt-2.5 text-sm text-[#383D52]">{mod.summary}</p>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {mod.topics.map((topic) => (
                    <span
                      key={topic}
                      className="rounded border border-[#CBD2E0] bg-[#FAF9F6] px-2.5 py-0.5 font-mono text-xs text-[#2A3045]"
                    >
                      {topic}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Related Courses */}
        {relatedCourses.length > 0 && (
          <section>
            <h2 className="text-xl font-extrabold text-[#10162F]">
              {t.detail.relatedTracks}
            </h2>
            <div className="mt-4 grid gap-4 sm:grid-cols-3">
              {relatedCourses.map((rel) => {
                const relLoc = getLocalizedCourse(rel, language);
                return (
                  <Link
                    key={rel.id}
                    href={`/courses/${rel.slug}`}
                    className="card-interactive rounded-lg border border-[#10162F] bg-white p-4"
                  >
                    <span className="font-mono text-[11px] font-bold uppercase text-[#3A10E5]">
                      {t.types[rel.type]} · {t.tiers[rel.tier]}
                    </span>
                    <h3 className="mt-1.5 font-extrabold text-[#10162F]">
                      {relLoc.title}
                    </h3>
                    <p className="mt-1 line-clamp-2 text-xs text-[#4A4F63]">
                      {relLoc.subtitle}
                    </p>
                  </Link>
                );
              })}
            </div>
          </section>
        )}
      </main>
    </div>
  );
}
