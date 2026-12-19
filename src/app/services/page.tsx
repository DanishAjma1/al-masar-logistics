"use client";

import React, { useState } from "react";
import { Search } from "lucide-react";
import { SERVICES } from "@/data/logistics";
import { EaseHeading } from "@/components/story/EaseHeading";
import { RevealSection } from "@/components/story/RevealSection";
import { QuoteTriggerButton } from "@/components/QuoteTriggerButton";
import { LogisticsCalculator } from "@/components/LogisticsCalculator";

const CATEGORIES = ["All", "Relocations", "Freight", "Warehousing", "Customs"] as const;

export default function ServicesPage() {
  const [cat, setCat] = useState<string>("All");
  const [query, setQuery] = useState("");

  const filtered = SERVICES.filter((s) => {
    const matchCat = cat === "All" || s.category === cat;
    const matchQ =
      s.title.toLowerCase().includes(query.toLowerCase()) ||
      s.summary.toLowerCase().includes(query.toLowerCase());
    return matchCat && matchQ;
  });

  return (
    <div className="bg-[#F8FAFC] text-[#0F172A] pb-24">
      <section className="relative flex min-h-[60dvh] items-center overflow-hidden bg-[#0F172A] pt-24 pb-16 text-[#F8FAFC]">
        <video
          src="/videos/cargo-port.mp4"
          autoPlay
          muted
          loop
          playsInline
          className="absolute inset-0 h-full w-full object-cover opacity-60"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0F172A]/95 via-[#0F172A]/70 to-[#0F172A]/30" />

        <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="font-mono text-xs font-bold uppercase tracking-[0.25em] text-[#F59E0B]">
            01 / INTEGRATED SERVICES
          </p>
          <EaseHeading className="mt-3 max-w-3xl text-4xl font-extrabold leading-[1.02] tracking-tight sm:text-6xl">
            Built for <span className="text-[#F59E0B]">Zero-Delay</span>{" "}
            Logistics.
          </EaseHeading>
          <p className="mt-4 max-w-2xl text-base text-[#F8FAFC]/80">
            From DIFC office relocations to Jebel Ali FCL freight and Mirsal-2
            customs clearance, every contract is backed by a 99.4% on-time SLA.
          </p>
        </div>
      </section>

      <section className="mx-auto mt-12 max-w-7xl px-4 sm:px-6 lg:px-8">
        <LogisticsCalculator />
      </section>

      <div className="relative">
        <section className="sticky top-4 z-30 mx-auto mt-10 max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-4 rounded-2xl border border-[var(--border-strong)] bg-[color-mix(in_srgb,var(--bg)_92%,transparent)] p-4 shadow-xl backdrop-blur-md sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-wrap gap-2">
              {CATEGORIES.map((c) => (
                <button
                  key={c}
                  onClick={() => setCat(c)}
                  className={`rounded-full px-4 py-2 text-xs font-bold uppercase tracking-wider transition-colors ${
                    cat === c
                      ? "bg-[var(--action)] text-[var(--action-fg)]"
                      : "border border-[var(--border-subtle)] text-[var(--fg-muted)] hover:text-[var(--fg)]"
                  }`}
                >
                  {c}
                </button>
              ))}
            </div>
            <div className="relative w-full sm:w-64">
              <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[var(--fg-muted)]" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search freight, customs..."
                className="w-full rounded-full border border-[var(--border-strong)] bg-[var(--surface-1)] py-2 pr-4 pl-10 text-sm text-[var(--fg)] placeholder:text-[var(--fg-muted)] focus:border-[var(--action)] focus:outline-none"
              />
            </div>
          </div>
        </section>

        <section className="mx-auto mt-10 max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filtered.map((svc) => (
              <article
                key={svc.id}
                className="flex flex-col justify-between overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--surface-1)]"
              >
                <div>
                  <video
                    src={svc.video}
                    autoPlay
                    muted
                    loop
                    playsInline
                    className="aspect-[16/10] w-full object-cover"
                  />
                  <div className="p-6">
                    <span className="eyebrow-index">{svc.sla}</span>
                    <h2 className="mt-2 text-xl font-extrabold text-[var(--fg)]">
                      {svc.title}
                    </h2>
                    <p className="mt-2 text-sm text-[var(--fg-muted)]">
                      {svc.summary}
                    </p>
                    <ul className="mt-4 flex flex-wrap gap-1.5">
                      {svc.specs.map((sp) => (
                        <li
                          key={sp}
                          className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg)] px-2.5 py-1 text-[11px] font-medium text-[var(--fg-muted)]"
                        >
                          {sp}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
                <div className="flex items-center justify-between border-t border-[var(--border-subtle)] px-6 py-4">
                  <span className="text-base font-extrabold text-[var(--fg)]">
                    From AED {svc.startingAed.toLocaleString()}
                  </span>
                  <QuoteTriggerButton
                    label="Get Quote"
                    service={svc.title}
                    className="inline-flex items-center gap-1 rounded-full bg-[var(--action)] px-4 py-2 text-xs font-bold uppercase tracking-wider text-[var(--action-fg)]"
                  />
                </div>
              </article>
            ))}
          </div>
        </section>
      </div>

      {/* 04 / SLA Comparison Matrix */}
      <RevealSection className="mx-auto mt-20 max-w-7xl px-4 sm:px-6 lg:px-8">
        <p className="eyebrow-index">04 / Service Level Matrix</p>
        <h2 className="heading-chapter mt-2 text-[var(--fg)]">
          Guaranteed Turnarounds.
        </h2>
        <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-4">
          {[
            { tier: "Express Road", time: "24h-48h", note: "Dubai, Abu Dhabi & Riyadh lanes" },
            { tier: "Mirsal-2 Customs", time: "Under 4h", note: "Pre-filed HS declarations" },
            { tier: "Weekend Office Move", time: "48h Window", note: "Zero Monday downtime" },
            { tier: "JAFZA Fulfillment", time: "Same Day", note: "Barcode WMS pallet dispatch" },
          ].map((row) => (
            <div key={row.tier} className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--surface-1)] p-6">
              <span className="text-2xl font-extrabold text-[var(--action)]">{row.time}</span>
              <h3 className="mt-2 text-base font-bold text-[var(--fg)]">{row.tier}</h3>
              <p className="mt-1 text-xs text-[var(--fg-muted)]">{row.note}</p>
            </div>
          ))}
        </div>
      </RevealSection>

      {/* 05 / Industries Served */}
      <RevealSection className="mx-auto mt-16 max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl border border-[var(--border-subtle)] bg-[var(--surface-1)] p-8 sm:p-10">
          <p className="eyebrow-index">05 / Industries We Move</p>
          <h2 className="heading-chapter mt-2 text-[var(--fg)]">
            Built for High-Value Sectors.
          </h2>
          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { name: "DIFC Finance & Law", desc: "Encrypted archive & IT rack migrations." },
              { name: "Luxury Retail", desc: "Climate-controlled mall & showroom drops." },
              { name: "Healthcare & Labs", desc: "Shock-isolated diagnostic equipment." },
              { name: "Energy & Industrial", desc: "Heavy flatbed & JAFZA project cargo." },
            ].map((ind) => (
              <div key={ind.name} className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg)] p-5">
                <h3 className="text-sm font-bold text-[var(--fg)]">{ind.name}</h3>
                <p className="mt-1 text-xs text-[var(--fg-muted)]">{ind.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </RevealSection>

      {/* 06 / Insurance & Compliance */}
      <RevealSection className="mx-auto mt-16 max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--surface-1)] p-6">
            <p className="eyebrow-index">06 / Coverage</p>
            <h3 className="mt-2 text-lg font-bold text-[var(--fg)]">AED 2M Transit Cover</h3>
            <p className="mt-2 text-sm text-[var(--fg-muted)]">All-risk marine and road transit insurance certificates issued per shipment.</p>
          </div>
          <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--surface-1)] p-6">
            <p className="eyebrow-index">Certification</p>
            <h3 className="mt-2 text-lg font-bold text-[var(--fg)]">ISO 9001 & ISPM-15</h3>
            <p className="mt-2 text-sm text-[var(--fg-muted)]">Export-grade heat-treated timber crating and audited QA procedures.</p>
          </div>
          <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--surface-1)] p-6">
            <p className="eyebrow-index">Visibility</p>
            <h3 className="mt-2 text-lg font-bold text-[var(--fg)]">30-Second Telemetry</h3>
            <p className="mt-2 text-sm text-[var(--fg-muted)]">Live GPS, door-seal alerts, and digital POD signed on delivery.</p>
          </div>
        </div>
      </RevealSection>

      {/* 07 / Two-Tone Deep Navy Enterprise Band */}
      <RevealSection className="mx-auto mt-16 max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl border border-[var(--border-strong)] bg-[var(--fg)] p-8 text-[var(--bg)] sm:p-12">
          <p className="eyebrow-index">07 / Custom Enterprise SLA</p>
          <h2 className="heading-chapter mt-2 text-[var(--bg)]">
            Need a Dedicated Monthly Fleet?
          </h2>
          <p className="mt-3 max-w-2xl text-sm text-[var(--bg)]/80">
            Lock in fixed AED lane rates across Dubai, Abu Dhabi, and GCC
            corridors with 24/7 dispatch telemetry.
          </p>
          <div className="mt-6">
            <QuoteTriggerButton label="Request Enterprise Rate Card" />
          </div>
        </div>
      </RevealSection>

      {/* 08 / Direct Dispatch CTA */}
      <RevealSection className="mx-auto mt-16 max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-4 rounded-2xl border border-[var(--border-strong)] bg-[var(--surface-1)] p-8 sm:flex-row sm:items-center">
          <div>
            <p className="eyebrow-index">08 / Start Today</p>
            <h2 className="mt-1 text-2xl font-extrabold text-[var(--fg)]">
              Itemized AED Quotes Delivered in 15 Minutes
            </h2>
          </div>
          <QuoteTriggerButton label="Get a Free Quote" />
        </div>
      </RevealSection>
    </div>
  );
}
