"use client";

import { Snowflake } from "lucide-react";
import { useLanguage } from "./LanguageProvider";
import { useSnow } from "./SnowProvider";

export function SnowToggle({ compact = false }: { compact?: boolean }) {
  const { snowEnabled, toggleSnow } = useSnow();
  const { t } = useLanguage();

  return (
    <button
      type="button"
      onClick={toggleSnow}
      aria-pressed={snowEnabled}
      title={snowEnabled ? t.nav.snowOn : t.nav.snowOff}
      className={`inline-flex items-center gap-1.5 rounded-md border border-[#10162F] px-2.5 py-1.5 text-xs font-bold transition-colors ${
        snowEnabled
          ? "bg-[#E0F2FE] text-[#0369A1] shadow-[1px_1px_0px_#10162F]"
          : "bg-[#FAF9F6] text-[#5D647D] hover:bg-[#FFF0E5]"
      }`}
    >
      <Snowflake
        className={`h-3.5 w-3.5 ${snowEnabled ? "text-[#0284C7]" : "text-[#5D647D]"}`}
        aria-hidden="true"
      />
      {!compact && (
        <span className="whitespace-nowrap">
          {snowEnabled ? t.nav.snowOn : t.nav.snowOff}
        </span>
      )}
    </button>
  );
}
