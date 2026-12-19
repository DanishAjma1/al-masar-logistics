"use client";

import { Languages } from "lucide-react";
import { useLang } from "@/components/LanguageContext";

export function LanguageToggle() {
  const { lang, setLang } = useLang();

  return (
    <button
      type="button"
      onClick={() => setLang(lang === "en" ? "ar" : "en")}
      aria-label={lang === "en" ? "Switch to Arabic" : "Switch to English"}
      title={lang === "en" ? "التبديل إلى العربية" : "Switch to English"}
      className="inline-flex h-8 items-center gap-1.5 rounded-full border border-[#F8FAFC]/20 px-2.5 text-xs font-bold text-[#F8FAFC] transition-colors hover:border-[#F59E0B] hover:text-[#F59E0B]"
    >
      <Languages className="h-3.5 w-3.5 text-[#F59E0B]" />
      <span>{lang === "en" ? "العربية" : "EN"}</span>
    </button>
  );
}
