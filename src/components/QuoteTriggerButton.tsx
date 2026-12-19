"use client";

import Link from "next/link";
import { useLang } from "@/components/LanguageContext";

interface QuoteTriggerButtonProps {
  label?: React.ReactNode;
  service?: string;
  className?: string;
}

export function QuoteTriggerButton({
  label,
  service,
  className = "",
}: QuoteTriggerButtonProps) {
  const { t } = useLang();
  const href = service
    ? `/contact?service=${encodeURIComponent(service)}#quote-form`
    : "/contact#quote-form";

  return (
    <Link href={href} className={className}>
      {label ?? t("hero.cta")}
    </Link>
  );
}
