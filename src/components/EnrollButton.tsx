"use client";

import { useState } from "react";
import { CheckCircle2, Play } from "lucide-react";
import { CourseTier } from "@/types/course";
import { useLanguage } from "./LanguageProvider";

export function EnrollButton({ tier }: { tier: CourseTier }) {
  const [enrolled, setEnrolled] = useState(false);
  const { t } = useLanguage();

  return (
    <button
      type="button"
      onClick={() => setEnrolled((prev) => !prev)}
      className={`inline-flex w-full items-center justify-center gap-2 rounded-md border border-[#10162F] px-5 py-3 text-sm font-bold shadow-[3px_3px_0px_#10162F] transition-transform hover:-translate-y-0.5 ${
        enrolled ? "bg-[#EAFDC6] text-[#14532D]" : "bg-[#3A10E5] text-white"
      }`}
    >
      {enrolled ? (
        <>
          <CheckCircle2 className="h-4 w-4" />
          {t.detail.addedToLearning}
        </>
      ) : (
        <>
          <Play className="h-4 w-4 fill-current" />
          {tier === "Free" ? t.detail.startFreeCourse : t.detail.startWithPro}
        </>
      )}
    </button>
  );
}
