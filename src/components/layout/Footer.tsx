"use client";

import Link from "next/link";
import { ArrowUpRight, MapPin, Phone, Mail, ShieldCheck } from "lucide-react";
import { BrandLogo } from "@/components/BrandLogo";
import { useLang } from "@/components/LanguageContext";

export function Footer() {
  const { t } = useLang();

  return (
    <footer className="bg-[#0F172A] text-[#F8FAFC]">
      {/* Footer-B: Split CTA Conversion Banner */}
      <div className="border-b border-[#F8FAFC]/10 bg-[#D97706] text-[#F8FAFC]">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-4 py-10 sm:px-6 md:flex-row md:items-center lg:px-8">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#0F172A]">
              {t("foot.desk")}
            </p>
            <h2 className="mt-1 text-2xl font-extrabold tracking-tight text-[#0F172A] sm:text-3xl">
              {t("foot.banner")}
            </h2>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <Link
              href="/contact#quote-form"
              className="inline-flex items-center gap-2 rounded-md bg-[#0F172A] px-6 py-3.5 text-sm font-bold text-[#F8FAFC] transition-transform hover:scale-[1.02]"
            >
              <span>{t("foot.quote")}</span>
              <ArrowUpRight className="h-4 w-4 text-[#F59E0B]" />
            </Link>
            <Link
              href="/tracking"
              className="inline-flex items-center gap-2 rounded-md border border-[#0F172A]/30 bg-[#F8FAFC]/15 px-5 py-3.5 text-sm font-bold text-[#0F172A] transition-colors hover:bg-[#0F172A]/10"
            >
              <span>{t("foot.track")}</span>
            </Link>
          </div>
        </div>
      </div>

      {/* Compact 3-Column Operational Directory */}
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 py-14 sm:px-6 md:grid-cols-12 lg:px-8">
        <div className="md:col-span-5">
          <BrandLogo inverted />
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#F8FAFC]/70">
            {t("foot.about")}
          </p>
          <div className="mt-6 inline-flex items-center gap-2 rounded-md border border-[#F8FAFC]/15 bg-[#F8FAFC]/5 px-3 py-2 text-xs text-[#F8FAFC]/80">
            <ShieldCheck className="h-4 w-4 text-[#F59E0B]" />
            <span>Dubai Customs Licensed Broker · JAFZA Bonded</span>
          </div>
        </div>

        <div className="md:col-span-3">
          <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-[#F59E0B]">
            {t("foot.ops")}
          </h3>
          <ul className="mt-4 space-y-2.5 text-sm text-[#F8FAFC]/75">
            <li>
              <Link href="/services" className="hover:text-[#F8FAFC]">
                Freight &amp; Customs Services
              </Link>
            </li>
            <li>
              <Link href="/relocations" className="hover:text-[#F8FAFC]">
                UAE Villa &amp; Office Relocations
              </Link>
            </li>
            <li>
              <Link href="/fleet" className="hover:text-[#F8FAFC]">
                GCC Fleet &amp; Cold-Chain
              </Link>
            </li>
            <li>
              <Link href="/tracking" className="hover:text-[#F8FAFC]">
                Live AWB &amp; Container Tracking
              </Link>
            </li>
            <li>
              <Link href="/contact" className="hover:text-[#F8FAFC]">
                Dispatch &amp; Hub Locations
              </Link>
            </li>
          </ul>
        </div>

        <div className="md:col-span-4">
          <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-[#F59E0B]">
            {t("foot.hubs")}
          </h3>
          <ul className="mt-4 space-y-3 text-sm text-[#F8FAFC]/75">
            <li className="flex items-start gap-2.5">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#F59E0B]" />
              <span>Jebel Ali Free Zone (JAFZA South), Plot S204, Dubai, UAE</span>
            </li>
            <li className="flex items-center gap-2.5">
              <Phone className="h-4 w-4 shrink-0 text-[#F59E0B]" />
              <span>+971 4 880 4200 (24/7 Control Tower)</span>
            </li>
            <li className="flex items-center gap-2.5">
              <Mail className="h-4 w-4 shrink-0 text-[#F59E0B]" />
              <span>dispatch@almasarlogistics.ae</span>
            </li>
          </ul>
        </div>
      </div>

      {/* Live Hub Status Bottom Bar */}
      <div className="border-t border-[#F8FAFC]/10 bg-[#0B1120]">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-4 py-5 text-xs text-[#F8FAFC]/55 sm:flex-row sm:px-6 lg:px-8">
          <span>
            © {new Date().getFullYear()} Al-Masar Logistics UAE. {t("foot.rights")}
          </span>
          <div className="flex flex-wrap items-center gap-4">
            <span>Dubai (JAFZA)</span>
            <span>·</span>
            <span>Abu Dhabi (KIZAD)</span>
            <span>·</span>
            <span>Sharjah (SAIF)</span>
            <span>·</span>
            <span>Riyadh &amp; Doha Corridors</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
