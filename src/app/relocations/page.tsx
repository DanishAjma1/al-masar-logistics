import Link from "next/link";
import Image from "next/image";
import {
  ShieldCheck,
  Package,
  Building2,
  Home,
  CheckCircle2,
} from "lucide-react";
import { EaseHeading } from "@/components/story/EaseHeading";
import { RevealSection } from "@/components/story/RevealSection";
import { RelocationRevolver } from "@/components/story/RelocationRevolver";
import { QuoteTriggerButton } from "@/components/QuoteTriggerButton";

const PACKAGES = [
  {
    icon: Home,
    tier: "EXECUTIVE VILLA",
    title: "Dubai, Abu Dhabi & Emirates",
    desc: "Full-home packing, fine-art crating, curtain & chandelier handling, and same-weekend reassembly.",
    specs: ["5-ply export cartons", "Dedicated 2-truck crew", "Zero-debris handover"],
  },
  {
    icon: Building2,
    tier: "CORPORATE HQ",
    title: "Weekend Office Migrations",
    desc: "Anti-static IT server rack transport, modular workstation labeling, and Monday 8 AM desk readiness.",
    specs: ["IT cable mapping", "After-hours building permits", "NDA-cleared crew"],
  },
  {
    icon: Package,
    tier: "INTERNATIONAL GCC",
    title: "Cross-Border & Sea/Air",
    desc: "Door-to-door household goods to KSA, Qatar, UK, Europe, and North America with full customs filing.",
    specs: ["20ft/40ft FCL or LCL", "All-risk marine policy", "Live portal tracking"],
  },
];

export default function RelocationsPage() {
  return (
    <div className="bg-[#F8FAFC] text-[#0F172A]">
      {/* 01 / HERO-D: Crisp Studio Editorial Hero (Cloud White Band) */}
      <section className="relative overflow-hidden bg-[#F8FAFC] py-20 pt-28 text-[#0F172A] lg:py-28 lg:pt-32">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-6">
            <p className="font-mono text-xs font-bold uppercase tracking-[0.25em] text-[#D97706]">
              01 / UAE &amp; GCC RELOCATIONS
            </p>
            <EaseHeading className="mt-3 text-4xl font-extrabold leading-[1.03] tracking-tight sm:text-5xl lg:text-6xl">
              Zero-Stress Villa &amp; Corporate Moves.
            </EaseHeading>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-[#0F172A]/75">
              Engineered for executives, diplomats, and headquarters relocating
              across Dubai, Abu Dhabi, and the wider GCC without losing a single
              workday.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <QuoteTriggerButton
                service="Relocations Hero Survey"
                label="Book Free Video Survey"
                className="inline-flex items-center gap-2 rounded-md bg-[#D97706] px-6 py-3.5 text-sm font-bold text-[#F8FAFC] hover:bg-[#B45309]"
              />
              <Link
                href="/tracking"
                className="inline-flex items-center gap-2 rounded-md border border-[#0F172A]/20 px-5 py-3.5 text-sm font-bold text-[#0F172A] hover:border-[#D97706]"
              >
                <span>Track Active Move</span>
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-2xl border border-[#0F172A]/12 bg-white shadow-xl">
              <Image
                src="/images/relocation-hero.jpg"
                alt="Custom UAE Relocation Crating"
                width={1344}
                height={756}
                sizes="(min-width: 1024px) 560px, 100vw"
                className="aspect-[16/10] w-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 02 / STORY-STEP-REVOLVER: Friday Pack -> Saturday Transit -> Sunday Customs -> Monday Unpack */}
      <RelocationRevolver />

      {/* 03 / SEC-BENTO-MEDIA: Relocation Tiers */}
      <RevealSection className="bg-[#F8FAFC] py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-bold uppercase tracking-[0.25em] text-[#D97706]">
              03 / RELOCATION TIERS
            </p>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight sm:text-5xl">
              Tailored Move Architectures.
            </h2>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3">
            {PACKAGES.map((pkg) => {
              const Icon = pkg.icon;
              return (
                <div
                  key={pkg.title}
                  className="flex flex-col justify-between rounded-2xl border border-[#0F172A]/12 bg-white p-8 shadow-sm"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-xs font-bold tracking-[0.2em] text-[#D97706]">
                        {pkg.tier}
                      </span>
                      <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#0F172A] text-[#F59E0B]">
                        <Icon className="h-5 w-5" />
                      </span>
                    </div>
                    <h3 className="mt-5 text-2xl font-extrabold text-[#0F172A]">
                      {pkg.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-[#0F172A]/75">
                      {pkg.desc}
                    </p>
                    <ul className="mt-6 space-y-2.5">
                      {pkg.specs.map((s) => (
                        <li
                          key={s}
                          className="flex items-center gap-2 text-sm font-semibold text-[#0F172A]"
                        >
                          <CheckCircle2 className="h-4 w-4 text-[#D97706]" />
                          <span>{s}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <QuoteTriggerButton
                    service={`Relocation Tier: ${pkg.tier}`}
                    label={`Request ${pkg.tier} Quote`}
                    className="mt-8 inline-flex w-full items-center justify-center gap-2 rounded-md bg-[#0F172A] px-4 py-3 text-sm font-bold text-[#F8FAFC] transition-colors hover:bg-[#D97706]"
                  />
                </div>
              );
            })}
          </div>
        </div>
      </RevealSection>

      {/* 04 / SEC-SPLIT-PROOF: Bonded Storage & Insurance */}
      <RevealSection className="border-t border-[#0F172A]/10 bg-[#0F172A] py-20 text-[#F8FAFC]">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-2xl border border-[#F8FAFC]/15 bg-[#F8FAFC]">
              <Image
                src="/images/bonded-vault.jpg"
                alt="Climate-Controlled Bonded Storage"
                width={1344}
                height={756}
                sizes="(min-width: 1024px) 560px, 100vw"
                className="aspect-[16/10] w-full object-cover"
              />
            </div>
          </div>
          <div className="lg:col-span-6">
            <p className="font-mono text-xs font-bold uppercase tracking-[0.25em] text-[#F59E0B]">
              04 / CLIMATE-CONTROLLED STORAGE
            </p>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl">
              Short-Term &amp; Long-Term Bonded Vaults in Dubai.
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#F8FAFC]/75 sm:text-base">
              Between villa handovers or office fit-outs, your assets rest in
              24/7 CCTV-monitored, humidity-controlled JAFZA vaults with
              barcoded pallet retrieval on 4-hour notice.
            </p>
            <div className="mt-6 flex items-center gap-3 rounded-xl border border-[#F8FAFC]/15 bg-[#1E293B] p-4 text-sm">
              <ShieldCheck className="h-6 w-6 shrink-0 text-[#F59E0B]" />
              <span>
                All-risk marine &amp; domestic transit insurance up to AED 5M per
                move certificate.
              </span>
            </div>
          </div>
        </div>
      </RevealSection>
    </div>
  );
}
