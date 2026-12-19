import Link from "next/link";
import Image from "next/image";
import {
  ArrowUpRight,
  Clock,
  Globe,
  MapPin,
  Radar,
  CheckCircle2,
} from "lucide-react";
import { HeroHeadline } from "@/components/story/HeroHeadline";
import { T } from "@/components/LanguageContext";
import { RevealSection } from "@/components/story/RevealSection";
import { JourneyScrubber } from "@/components/story/JourneyScrubber";
import { QuoteTriggerButton } from "@/components/QuoteTriggerButton";

const METRICS = [
  { value: "99.4%", key: "metric.ontime" },
  { value: "42 min", key: "metric.gate" },
  { value: "140+", key: "metric.fleet" },
  { value: "24/7", key: "metric.customs" },
] as const;

const SERVICE_BENTO = [
  {
    code: "01 / SEA FREIGHT",
    title: "Jebel Ali FCL & LCL",
    desc: "Direct weekly sailings, bonded staging, and zero-demurrage port clearance.",
    metric: "42 Min Gate Release",
    href: "/services",
  },
  {
    code: "02 / AIR CARGO",
    title: "DXB & DWC Priority Airlift",
    desc: "Next-flight-out charters and 6-hour tarmac clearance for urgent shipments.",
    metric: "6 Hr Tarmac SLA",
    href: "/services",
  },
  {
    code: "03 / GCC FLEET",
    title: "Cold-Chain Road Corridors",
    desc: "Dual-zone refrigerated trailers from -22°C to +18°C across UAE, KSA, Qatar & Oman.",
    metric: "140+ GPS Units",
    href: "/fleet",
  },
  {
    code: "04 / RELOCATIONS",
    title: "Friday-to-Monday Moves",
    desc: "White-glove villa and corporate headquarters relocations with custom crating.",
    metric: "99.4% Zero-Claim",
    href: "/relocations",
  },
];

const HUBS = [
  {
    city: "Dubai (JAFZA)",
    role: "Sea & Bonded Command Hub",
    sla: "Same-Day Gate Release",
  },
  {
    city: "Abu Dhabi (KIZAD)",
    role: "Industrial & Energy Corridor",
    sla: "3-Hr Inter-Emirate Shuttle",
  },
  {
    city: "Sharjah (SAIF Zone)",
    role: "Air-Sea Consolidation",
    sla: "4-Hr Customs Pre-Clear",
  },
  {
    city: "Riyadh & Doha",
    role: "Cross-Border GCC Linehaul",
    sla: "24-48 Hr Border Transit",
  },
];

export default function HomePage() {
  return (
    <div className="bg-[#F8FAFC] text-[#0F172A]">
      {/* 01 / HERO-A: Vivid 100dvh Deep Navy Hero with Crisp HD Video & Zero Asides */}
      <section className="relative flex min-h-[100dvh] items-center overflow-hidden bg-[#0F172A] text-[#F8FAFC]">
        <video
          autoPlay
          muted
          loop
          playsInline
          className="absolute inset-0 h-full w-full object-cover opacity-70"
        >
          <source src="/videos/cargo-port.mp4" type="video/mp4" />
        </video>
        {/* Dark directional scrim keeps the video vivid on the right while text is razor-sharp on the left */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#0F172A]/95 via-[#0F172A]/65 to-[#0F172A]/25" />

        <div className="relative z-10 mx-auto w-full max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="font-mono text-xs font-bold uppercase tracking-[0.28em] text-[#F59E0B]">
              <T k="hero.eyebrow" />
            </p>
            <HeroHeadline className="mt-4 block text-4xl font-extrabold leading-[1.0] tracking-tight text-[#F8FAFC] sm:text-6xl lg:text-7xl" />
            <p className="mt-6 max-w-xl text-base leading-relaxed text-[#F8FAFC]/85 sm:text-lg">
              <T k="hero.body" />
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <QuoteTriggerButton
                service="Hero Primary CTA"
                className="inline-flex items-center gap-2 rounded-md bg-[#D97706] px-6 py-3.5 text-sm font-bold text-[#F8FAFC] shadow-lg transition-all hover:bg-[#B45309]"
              />
              <Link
                href="/tracking"
                className="inline-flex items-center gap-2 rounded-md border border-[#F8FAFC]/30 bg-[#0F172A]/50 px-6 py-3.5 text-sm font-bold text-[#F8FAFC] backdrop-blur-sm transition-colors hover:border-[#F59E0B] hover:text-[#F59E0B]"
              >
                <Radar className="h-4 w-4 text-[#F59E0B]" />
                <span><T k="hero.track" /></span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 02 / LIVE SLA & CONTROL TOWER METRICS (White Band) */}
      <RevealSection className="border-y border-[#0F172A]/10 bg-[#F8FAFC] text-[#0F172A]">
        <div className="mx-auto grid max-w-7xl grid-cols-2 divide-y divide-[#0F172A]/10 px-4 sm:px-6 lg:grid-cols-4 lg:divide-x lg:divide-y-0 lg:px-8">
          {METRICS.map((m) => (
            <div key={m.key} className="px-6 py-10 text-center lg:text-left">
              <div className="text-3xl font-extrabold tracking-tight text-[#D97706] sm:text-4xl">
                {m.value}
              </div>
              <div className="mt-1.5 text-xs font-semibold uppercase tracking-wider text-[#0F172A]/75">
                <T k={m.key} />
              </div>
            </div>
          ))}
        </div>
      </RevealSection>

      {/* 03 / ASYMMETRIC 7/5 BENTO: Core Divisions + Integrated SLA Metrics (Navy Band) */}
      <RevealSection className="bg-[#0F172A] py-20 text-[#F8FAFC] lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="font-mono text-xs font-bold uppercase tracking-[0.25em] text-[#F59E0B]">
                <T k="div.eyebrow" />
              </p>
              <h2 className="mt-2 text-3xl font-extrabold tracking-tight sm:text-5xl">
                <T k="div.title1" /> <span className="text-[#F59E0B]"><T k="div.title2" /></span>
              </h2>
            </div>
            <Link
              href="/services"
              className="inline-flex items-center gap-1.5 text-sm font-bold text-[#F59E0B] hover:underline"
            >
              <span><T k="div.all" /></span>
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-12">
            {/* Left Lead Asymmetric Card (7 cols) + Integrated 4 Metrics */}
            <div className="flex flex-col justify-between rounded-2xl border border-[#F8FAFC]/15 bg-[#1E293B] p-8 lg:col-span-7">
              <div>
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-bold tracking-[0.2em] text-[#F59E0B]">
                    {SERVICE_BENTO[0].code}
                  </span>
                  <span className="rounded-full bg-[#0F172A] px-3 py-1 font-mono text-[11px] font-bold text-[#F59E0B]">
                    {SERVICE_BENTO[0].metric}
                  </span>
                </div>
                <h3 className="mt-4 text-3xl font-extrabold text-[#F8FAFC]">
                  {SERVICE_BENTO[0].title}
                </h3>
                <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#F8FAFC]/75 sm:text-base">
                  {SERVICE_BENTO[0].desc}
                </p>
                <Link
                  href={SERVICE_BENTO[0].href}
                  className="mt-6 inline-flex items-center gap-1.5 text-sm font-bold text-[#F59E0B] hover:underline"
                >
                  <span>Inspect Jebel Ali Berth Specs</span>
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>

              <div className="mt-10 grid grid-cols-2 gap-4 border-t border-[#F8FAFC]/10 pt-8 sm:grid-cols-4">
                {METRICS.map((m) => (
                  <div key={m.key}>
                    <div className="text-2xl font-extrabold tracking-tight text-[#F59E0B]">
                      {m.value}
                    </div>
                    <div className="mt-1 text-[11px] font-medium leading-snug text-[#F8FAFC]/65">
                      <T k={m.key} />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Stacked Asymmetric Column (5 cols) */}
            <div className="flex flex-col gap-4 lg:col-span-5">
              {SERVICE_BENTO.slice(1).map((item) => (
                <Link
                  key={item.title}
                  href={item.href}
                  className="group flex flex-1 flex-col justify-between rounded-2xl border border-[#F8FAFC]/12 bg-[#1E293B]/80 p-6 transition-all hover:border-[#F59E0B]/60"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[11px] font-bold tracking-[0.2em] text-[#F59E0B]">
                      {item.code}
                    </span>
                    <span className="rounded-full bg-[#0F172A] px-2.5 py-0.5 font-mono text-[10px] font-bold text-[#F59E0B]">
                      {item.metric}
                    </span>
                  </div>
                  <h3 className="mt-3 flex items-center justify-between text-xl font-extrabold text-[#F8FAFC]">
                    <span>{item.title}</span>
                    <ArrowUpRight className="h-4 w-4 text-[#F59E0B] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#F8FAFC]/70">
                    {item.desc}
                  </p>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </RevealSection>

      {/* 08 / SEC-ROUTE-CORRIDOR: UAE & GCC Network Hubs */}
      <RevealSection className="bg-[#F8FAFC] py-20 text-[#0F172A] lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-bold uppercase tracking-[0.25em] text-[#D97706]">
              <T k="hubs.eyebrow" />
            </p>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight sm:text-5xl">
              <T k="hubs.title" />
            </h2>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            {HUBS.map((hub, idx) => (
              <div
                key={hub.city}
                className="relative rounded-2xl border border-[#0F172A]/12 bg-white p-6 shadow-sm"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-bold text-[#D97706]">
                    HUB 0{idx + 1}
                  </span>
                  <MapPin className="h-4 w-4 text-[#D97706]" />
                </div>
                <h3 className="mt-4 text-xl font-extrabold text-[#0F172A]">
                  {hub.city}
                </h3>
                <p className="mt-1 text-sm text-[#0F172A]/70">{hub.role}</p>
                <div className="mt-5 inline-flex items-center gap-1.5 rounded-full bg-[#0F172A]/5 px-3 py-1 text-xs font-bold text-[#0F172A]">
                  <Clock className="h-3.5 w-3.5 text-[#D97706]" />
                  <span>{hub.sla}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </RevealSection>

      {/* 05 / STORY-SCRUBBED: 4-Clip Concatenated HD WebP Scroll-Scrubbed Canvas (Navy Band) */}
      <JourneyScrubber />

      {/* 06 / SEC-SPLIT-PROOF: Compliance, Insurance & Telematics (White Band) */}
      <RevealSection className="border-t border-[#0F172A]/10 bg-[#F8FAFC] py-20 lg:py-24">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-6">
            <p className="font-mono text-xs font-bold uppercase tracking-[0.25em] text-[#D97706]">
              <T k="assure.eyebrow" />
            </p>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-[#0F172A] sm:text-4xl">
              <T k="assure.title" />
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#0F172A]/75 sm:text-base">
              <T k="assure.body" />
            </p>
            <ul className="mt-6 space-y-3">
              {[
                "ISO 9001 & GDP-compliant cold-chain telemetry logs",
                "Pre-cleared Bayan declarations before vessel arrival",
                "Dedicated bilingual UAE move & freight coordinators",
              ].map((item) => (
                <li key={item} className="flex items-center gap-2.5 text-sm font-semibold text-[#0F172A]">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-[#D97706]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-wrap gap-3">
              <QuoteTriggerButton
                service="Assurance Section CTA"
                label={<T k="assure.sla" />}
                className="inline-flex items-center gap-2 rounded-md bg-[#0F172A] px-5 py-3 text-sm font-bold text-[#F8FAFC] hover:bg-[#1E293B]"
              />
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-md border border-[#0F172A]/20 px-5 py-3 text-sm font-bold text-[#0F172A] hover:border-[#D97706]"
              >
                <Globe className="h-4 w-4 text-[#D97706]" />
                <span><T k="assure.dispatch" /></span>
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-2xl border border-[#0F172A]/12 bg-white shadow-lg">
              <Image
                src="/images/assurance-warehouse.jpg"
                alt="Al-Masar Automated Logistics Warehouse"
                width={1600}
                height={1067}
                sizes="(min-width: 1024px) 560px, 100vw"
                className="aspect-[16/10] w-full object-cover"
              />
            </div>
          </div>
        </div>
      </RevealSection>
    </div>
  );
}
