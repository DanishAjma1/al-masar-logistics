"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  ChevronDown,
  Menu,
  X,
  ArrowUpRight,
  FileText,
  BookOpen,
  Phone,
  Radar,
} from "lucide-react";
import { BrandLogo } from "@/components/BrandLogo";
import { ThemeToggle } from "@/components/layout/ThemeToggle";
import { LanguageToggle } from "@/components/layout/LanguageToggle";
import { useLang } from "@/components/LanguageContext";
import type { DictKey } from "@/data/i18n";

const PRIMARY_LINKS: { href: string; key: DictKey }[] = [
  { href: "/services", key: "nav.services" },
  { href: "/relocations", key: "nav.relocations" },
  { href: "/fleet", key: "nav.fleet" },
  { href: "/tracking", key: "nav.track" },
  { href: "/contact", key: "nav.contact" },
];

const OPS_DROPDOWN: {
  href: string;
  title: DictKey;
  desc: DictKey;
  icon: typeof BookOpen;
}[] = [
  { href: "/guide", title: "nav.guide", desc: "nav.guideDesc", icon: BookOpen },
  { href: "/terms", title: "nav.terms", desc: "nav.termsDesc", icon: FileText },
];

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [opsOpen, setOpsOpen] = useState(false);
  const { t } = useLang();
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const onScroll = () => {
      const isScrolled = window.scrollY > 80;
      setScrolled(isScrolled);
      if (isScrolled) {
        setOpsOpen(false);
      } else {
        setSidebarOpen(false);
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleMouseEnter = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setOpsOpen(true);
  };

  const handleMouseLeave = () => {
    closeTimer.current = setTimeout(() => setOpsOpen(false), 180);
  };

  return (
    <>
      {/* Static Top Thin Utility Line (scrolls naturally with page) */}
      <div className="relative z-40 border-b border-[#F8FAFC]/10 bg-[#0F172A] text-[#F8FAFC]">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-1.5 text-[11px] sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <span className="inline-flex items-center gap-1.5 font-medium text-[#F8FAFC]/85">
              <span className="h-1.5 w-1.5 rounded-full bg-[#D97706] animate-pulse" />
              {t("top.status")}
            </span>
            <span className="hidden text-[#F8FAFC]/30 md:inline">|</span>
            <span className="hidden text-[#F8FAFC]/65 md:inline">
              {t("top.customs")}
            </span>
          </div>
          <div className="flex items-center gap-4">
            <Link
              href="/tracking"
              className="inline-flex items-center gap-1 font-semibold text-[#F59E0B] hover:text-[#F8FAFC]"
            >
              <Radar className="h-3 w-3" />
              <span>{t("top.track")}</span>
            </Link>
            <a
              href="tel:+97148804200"
              className="hidden items-center gap-1 text-[#F8FAFC]/80 hover:text-[#F8FAFC] sm:inline-flex"
            >
              <Phone className="h-3 w-3 text-[#D97706]" />
              <span>+971 4 880 4200</span>
            </a>
          </div>
        </div>
      </div>

      {/* Top Full Floating Pill (smooth ease-in/out fade + scale, never stair-drops) */}
      <motion.header
        initial={false}
        animate={{
          opacity: scrolled ? 0 : 1,
          scale: scrolled ? 0.96 : 1,
          y: scrolled ? -12 : 0,
        }}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        className={`fixed top-10 left-0 right-0 z-50 px-3 ${
          scrolled ? "pointer-events-none" : "pointer-events-auto"
        }`}
      >
        <nav
          aria-label="Primary Navigation"
          className="mx-auto flex h-13 w-full max-w-5xl items-center justify-between rounded-full border border-[#F8FAFC]/15 bg-[#0F172A]/55 px-3.5 text-[#F8FAFC] shadow-lg backdrop-blur-md"
        >
          <Link
            href="/"
            className="flex shrink-0 items-center focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B]"
          >
            <BrandLogo inverted />
          </Link>

          <div className="hidden items-center gap-0.5 lg:flex">
            {PRIMARY_LINKS.map((link) => {
              const active = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`rounded-full px-3 py-1.5 text-xs font-semibold transition-colors ${
                    active
                      ? "bg-[#D97706] text-[#F8FAFC]"
                      : "text-[#F8FAFC]/85 hover:bg-[#F8FAFC]/10 hover:text-[#F8FAFC]"
                  }`}
                >
                  {t(link.key)}
                </Link>
              );
            })}

            <div
              className="relative"
              onMouseEnter={handleMouseEnter}
              onMouseLeave={handleMouseLeave}
            >
              <button
                type="button"
                onClick={() => setOpsOpen((v) => !v)}
                className="inline-flex items-center gap-1 rounded-full px-3 py-1.5 text-xs font-semibold text-[#F8FAFC]/85 transition-colors hover:bg-[#F8FAFC]/10"
              >
                <span>{t("nav.more")}</span>
                <ChevronDown
                  className={`h-3.5 w-3.5 transition-transform duration-200 ${
                    opsOpen ? "rotate-180 text-[#F59E0B]" : ""
                  }`}
                />
              </button>

              {opsOpen && (
                <div className="absolute right-0 top-full pt-2">
                  <div className="w-72 rounded-2xl border border-[#F8FAFC]/15 bg-[#0F172A]/95 p-2 shadow-2xl backdrop-blur-md">
                    {OPS_DROPDOWN.map((item) => {
                      const Icon = item.icon;
                      return (
                        <Link
                          key={item.href}
                          href={item.href}
                          onClick={() => setOpsOpen(false)}
                          className="flex items-start gap-3 rounded-xl p-2.5 transition-colors hover:bg-[#F8FAFC]/10"
                        >
                          <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-[#D97706]/20 text-[#F59E0B]">
                            <Icon className="h-3.5 w-3.5" />
                          </span>
                          <div>
                            <div className="text-xs font-bold text-[#F8FAFC]">
                              {t(item.title)}
                            </div>
                            <div className="text-[11px] text-[#F8FAFC]/65">
                              {t(item.desc)}
                            </div>
                          </div>
                        </Link>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          </div>

          <div className="flex items-center gap-1.5">
            <LanguageToggle />
            <ThemeToggle />
            <Link
              href="/contact#quote-form"
              className="hidden items-center gap-1 rounded-full bg-[#D97706] px-3.5 py-1.5 text-xs font-bold text-[#F8FAFC] transition-colors hover:bg-[#B45309] sm:inline-flex"
            >
              <span>{t("nav.quote")}</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
            <button
              type="button"
              aria-label="Open Navigation Menu"
              onClick={() => setSidebarOpen((v) => !v)}
              className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#F8FAFC]/20 text-[#F8FAFC] transition-colors hover:border-[#F59E0B] hover:text-[#F59E0B] lg:hidden"
            >
              {sidebarOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </nav>
      </motion.header>

      {/* Scrolled Compact Floating Pill (w-fit Logo + Menu Trigger) */}
      <AnimatePresence>
        {scrolled && (
          <motion.div
            initial={{ opacity: 0, x: -18, scale: 0.94 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: -18, scale: 0.94 }}
            transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
            className="fixed top-3 left-4 z-50"
          >
            <div className="flex w-fit items-center gap-3 rounded-full border border-[#F8FAFC]/15 bg-[#0F172A]/65 px-3.5 py-2 text-[#F8FAFC] shadow-xl backdrop-blur-md">
              <Link href="/" className="flex shrink-0 items-center">
                <BrandLogo inverted />
              </Link>
              <button
                type="button"
                aria-label={sidebarOpen ? "Close Menu" : "Open Vertical Menu"}
                onClick={() => setSidebarOpen((v) => !v)}
                className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#F8FAFC]/20 text-[#F8FAFC] transition-colors hover:border-[#F59E0B] hover:text-[#F59E0B]"
              >
                {sidebarOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Vertical Sidebar Drawer (opens vertically on click with smooth ease-in/stretch) */}
      <AnimatePresence>
        {sidebarOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              onClick={() => setSidebarOpen(false)}
              className="fixed inset-0 z-40 bg-[#0A0B0E]/45 backdrop-blur-[2px]"
            />
            <motion.aside
              initial={{ opacity: 0, x: -24, scaleY: 0.94 }}
              animate={{ opacity: 1, x: 0, scaleY: 1 }}
              exit={{ opacity: 0, x: -24, scaleY: 0.94 }}
              transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
              style={{ transformOrigin: "top left" }}
              className="fixed top-16 left-4 z-50 w-68 rounded-2xl border border-[#F8FAFC]/15 bg-[#0F172A]/95 p-4 text-[#F8FAFC] shadow-2xl backdrop-blur-md"
            >
              <div className="flex flex-col gap-1">
                {PRIMARY_LINKS.map((link) => {
                  const active = pathname === link.href;
                  return (
                    <Link
                      key={link.href}
                      href={link.href}
                      onClick={() => setSidebarOpen(false)}
                      className={`flex items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-semibold transition-colors ${
                        active
                          ? "bg-[#D97706] text-[#F8FAFC]"
                          : "text-[#F8FAFC]/85 hover:bg-[#F8FAFC]/10"
                      }`}
                    >
                      <span>{t(link.key)}</span>
                      <ArrowUpRight className="h-3.5 w-3.5 opacity-60" />
                    </Link>
                  );
                })}
                <div className="my-2 border-t border-[#F8FAFC]/10" />
                {OPS_DROPDOWN.map((item) => {
                  const Icon = item.icon;
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setSidebarOpen(false)}
                      className="flex items-center gap-2.5 rounded-xl px-3.5 py-2 text-xs font-semibold text-[#F8FAFC]/75 transition-colors hover:bg-[#F8FAFC]/10 hover:text-[#F8FAFC]"
                    >
                      <Icon className="h-3.5 w-3.5 text-[#F59E0B]" />
                      <span>{t(item.title)}</span>
                    </Link>
                  );
                })}
                <div className="mt-3 flex items-center justify-between border-t border-[#F8FAFC]/10 pt-3">
                  <div className="flex items-center gap-2">
                    <LanguageToggle />
                    <ThemeToggle />
                  </div>
                  <Link
                    href="/contact#quote-form"
                    onClick={() => setSidebarOpen(false)}
                    className="inline-flex items-center gap-1 rounded-full bg-[#D97706] px-3.5 py-1.5 text-xs font-bold text-[#F8FAFC] hover:bg-[#B45309]"
                  >
                    <span>{t("nav.quote")}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
