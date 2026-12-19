"use client";

import { LetterReveal } from "@/components/story/LetterReveal";
import { useLang } from "@/components/LanguageContext";

export function HeroHeadline({ className = "" }: { className?: string }) {
  const { t } = useLang();
  return <LetterReveal key={t("hero.title")} text={t("hero.title")} className={className} />;
}
