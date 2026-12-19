"use client";

import React, { useState } from "react";
import { Search, CheckCircle2, Clock } from "lucide-react";
import { SAMPLE_TRACKING } from "@/data/logistics";
import { EaseHeading } from "@/components/story/EaseHeading";
import { RevealSection } from "@/components/story/RevealSection";

export default function TrackingPage() {
  const [input, setInput] = useState("ALM-9042");
  const [activeId, setActiveId] = useState("ALM-9042");

  const record = SAMPLE_TRACKING[activeId.toUpperCase()];

  return (
    <div className="bg-[#F8FAFC] text-[#0F172A] pb-24">
      <section className="relative flex min-h-[62dvh] items-center overflow-hidden bg-[#0F172A] pt-24 pb-16 text-[#F8FAFC]">
        <video
          src="/videos/dubai-skyline.mp4"
          autoPlay
          muted
          loop
          playsInline
          className="absolute inset-0 h-full w-full object-cover opacity-55"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0F172A]/95 via-[#0F172A]/75 to-[#0F172A]/35" />

        <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="font-mono text-xs font-bold uppercase tracking-[0.25em] text-[#F59E0B]">
            01 / LIVE TELEMETRY
          </p>
          <EaseHeading className="mt-3 text-4xl font-extrabold leading-[1.02] tracking-tight sm:text-6xl">
            Track Your <span className="text-[#F59E0B]">Shipment.</span>
          </EaseHeading>
          <p className="mt-4 max-w-2xl text-base text-[#F8FAFC]/80">
            Enter your Al-Masar Waybill ID (try{" "}
            <strong className="text-[#F8FAFC]">ALM-9042</strong> or{" "}
            <strong className="text-[#F8FAFC]">ALM-7718</strong>) for live GPS
            and customs clearance milestones.
          </p>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              setActiveId(input.trim());
            }}
            className="mt-8 flex max-w-xl gap-3"
          >
            <div className="relative flex-1">
              <Search className="pointer-events-none absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2 text-[#0F172A]/50" />
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="e.g. ALM-9042"
                className="w-full rounded-full border border-[#F8FAFC]/25 bg-[#F8FAFC] py-3.5 pr-4 pl-11 text-sm font-semibold text-[#0F172A] focus:border-[#D97706] focus:outline-none"
              />
            </div>
          <button
            type="submit"
            className="rounded-full bg-[#D97706] px-7 py-3.5 text-xs font-bold uppercase tracking-wider text-[#F8FAFC] hover:bg-[#B45309]"
          >
            Track
          </button>
        </form>
        </div>
      </section>

      <RevealSection className="mx-auto mt-12 max-w-7xl px-4 sm:px-6 lg:px-8">
        {record ? (
          <div className="rounded-3xl border border-[var(--border-strong)] bg-[var(--surface-1)] p-8 sm:p-10">
            <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[var(--border-subtle)] pb-6">
              <div>
                <span className="eyebrow-index">Waybill {record.id}</span>
                <h2 className="mt-1 text-2xl font-extrabold text-[var(--fg)]">
                  {record.origin} to {record.destination}
                </h2>
                <p className="mt-1 text-sm text-[var(--fg-muted)]">
                  Status: <strong className="text-[var(--fg)]">{record.status}</strong>
                </p>
              </div>
              <span className="rounded-full bg-[var(--action-soft)] px-4 py-2 text-xs font-bold text-[var(--action)]">
                ETA: {record.eta}
              </span>
            </div>

            <div className="mt-6 h-2.5 w-full overflow-hidden rounded-full bg-[var(--bg)]">
              <div
                className="h-full rounded-full bg-[var(--action)]"
                style={{ width: `${record.progress}%` }}
              />
            </div>

            <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-4">
              {record.steps.map((s) => (
                <div
                  key={s.label}
                  className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg)] p-5"
                >
                  {s.done ? (
                    <CheckCircle2 className="h-5 w-5 text-[var(--action)]" />
                  ) : (
                    <Clock className="h-5 w-5 text-[var(--fg-muted)]" />
                  )}
                  <h3 className="mt-3 text-sm font-bold text-[var(--fg)]">
                    {s.label}
                  </h3>
                  <p className="mt-1 text-xs text-[var(--fg-muted)]">{s.time}</p>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--surface-1)] p-8 text-center">
            <p className="text-sm font-semibold text-[var(--fg)]">
              No active shipment found for “{activeId}”. Try ALM-9042 or ALM-7718.
            </p>
          </div>
        )}
      </RevealSection>
      {/* 03 / Telemetry & Sensor Capabilities */}
      <RevealSection className="mx-auto mt-16 max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--surface-1)] p-6">
            <p className="eyebrow-index">03 / GPS Ping</p>
            <h3 className="mt-2 text-lg font-bold text-[var(--fg)]">30-Second Intervals</h3>
            <p className="mt-2 text-sm text-[var(--fg-muted)]">Continuous corridor tracking along E11, E311, and GCC border crossings.</p>
          </div>
          <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--surface-1)] p-6">
            <p className="eyebrow-index">04 / Cold-Chain</p>
            <h3 className="mt-2 text-lg font-bold text-[var(--fg)]">Live Thermal Logs</h3>
            <p className="mt-2 text-sm text-[var(--fg-muted)]">Automated alerts if cabin temperature drifts outside 18°C-22°C.</p>
          </div>
          <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--surface-1)] p-6">
            <p className="eyebrow-index">05 / Digital POD</p>
            <h3 className="mt-2 text-lg font-bold text-[var(--fg)]">Instant Signed Receipt</h3>
            <p className="mt-2 text-sm text-[var(--fg-muted)]">Photo-verified proof of delivery emailed immediately on offloading.</p>
          </div>
        </div>
      </RevealSection>

      {/* 06 / Customs Milestone Guide (Deep Navy Band) */}
      <RevealSection className="mx-auto mt-16 max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl border border-[var(--border-strong)] bg-[var(--fg)] p-8 text-[var(--bg)] sm:p-12">
          <p className="eyebrow-index">06 / Mirsal-2 Transparency</p>
          <h2 className="heading-chapter mt-2 text-[var(--bg)]">
            Every Customs Stamp Visible in Real Time.
          </h2>
          <p className="mt-3 max-w-2xl text-sm text-[var(--bg)]/80">
            Track Bill of Entry filing, Dubai Trade inspection clearance, and
            gate-out timestamps without calling a single broker.
          </p>
        </div>
      </RevealSection>

      {/* 07 & 08 / Dispatch Support */}
      <RevealSection className="mx-auto mt-16 max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-4 rounded-2xl border border-[var(--border-strong)] bg-[var(--surface-1)] p-8 sm:flex-row sm:items-center">
          <div>
            <p className="eyebrow-index">07 / 24/7 Control Tower</p>
            <h2 className="mt-1 text-2xl font-extrabold text-[var(--fg)]">
              Need Live Assistance With a Waybill?
            </h2>
          </div>
          <a
            href="tel:+97148804200"
            className="rounded-full bg-[var(--action)] px-6 py-3 text-xs font-bold uppercase tracking-wider text-[var(--action-fg)]"
          >
            Call +971 4 880 4200
          </a>
        </div>
      </RevealSection>
    </div>
  );
}
