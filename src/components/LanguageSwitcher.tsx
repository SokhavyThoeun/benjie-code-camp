"use client";

import { Globe } from "lucide-react";
import { LANGUAGE_OPTIONS, Language } from "@/i18n/translations";
import { useLanguage } from "./LanguageProvider";

export function LanguageSwitcher({ compact = false }: { compact?: boolean }) {
  const { language, setLanguage, t } = useLanguage();

  return (
    <div
      className="inline-flex items-center gap-1 rounded-md border border-[#10162F] bg-[#FAF9F6] p-0.5"
      role="group"
      aria-label={t.nav.translateLabel}
      title={t.nav.autoDetectedHint}
    >
      <Globe
        className="ml-1.5 hidden h-3.5 w-3.5 text-[#3A10E5] sm:block"
        aria-hidden="true"
      />
      {LANGUAGE_OPTIONS.map((option) => {
        const active = language === option.code;
        return (
          <button
            key={option.code}
            type="button"
            onClick={() => setLanguage(option.code as Language)}
            aria-pressed={active}
            title={option.nativeName}
            className={`rounded px-2 py-1 text-xs font-bold transition-colors ${
              active
                ? "bg-[#10162F] text-[#FFD300]"
                : "text-[#10162F] hover:bg-[#FFF0E5]"
            }`}
          >
            {compact ? option.shortLabel : option.nativeName}
          </button>
        );
      })}
    </div>
  );
}
