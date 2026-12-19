"use client";

import React, { useRef } from "react";
import { motion, useScroll, useSpring, useReducedMotion } from "motion/react";
import { ArrowUpRight, ShieldCheck, ThermometerSnowflake, Truck } from "lucide-react";
import { CORRIDOR_STOPS } from "@/data/logistics";
import { EaseHeading } from "@/components/story/EaseHeading";
import { RevealSection } from "@/components/story/RevealSection";
import { QuoteTriggerButton } from "@/components/QuoteTriggerButton";

export default function FleetPage() {
  const roadRef = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: roadRef,
    offset: ["start center", "end center"],
  });

  const scaleY = useSpring(scrollYProgress, { stiffness: 120, damping: 26 });

  return (
    <div className="bg-[#F8FAFC] text-[#0F172A]">
      {/* 01 / FULL-BLEED BG VIDEO HERO (Deep Navy) */}
      <section className="relative flex min-h-[78dvh] items-center overflow-hidden bg-[#0F172A] pt-20 text-[#F8FAFC]">
        <video
          src="/videos/fleet-truck.mp4"
          autoPlay
          muted
          loop
          playsInline
          className="absolute inset-0 h-full w-full object-cover opacity-65"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0F172A]/95 via-[#0F172A]/65 to-[#0F172A]/25" />

        <div className="relative z-10 mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-bold uppercase tracking-[0.25em] text-[#F59E0B]">
              01 / FLEET &amp; BONDED HUBS
            </p>
            <EaseHeading className="mt-3 text-4xl font-extrabold leading-[1.02] tracking-tight sm:text-6xl">
              Four Hubs. One <span className="text-[#F59E0B]">Corridor.</span>
            </EaseHeading>
            <p className="mt-5 text-base leading-relaxed text-[#F8FAFC]/80">
              GPS-sealed air-ride trucks and climate-controlled bonded hubs
              linking Jebel Ali, Abu Dhabi, Sharjah, and the GCC highway
              network.
            </p>
            <div className="mt-8">
              <QuoteTriggerButton
                service="Dedicated Fleet Contract"
                label="Reserve Fleet Capacity"
                className="inline-flex items-center gap-2 rounded-md bg-[#D97706] px-6 py-3.5 text-sm font-bold text-[#F8FAFC] transition-colors hover:bg-[#B45309]"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 02 / ASIDE VIDEO + VEHICLE CLASSES (Cloud White) */}
      <RevealSection className="bg-[#F8FAFC] py-20 lg:py-24">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-5">
            <p className="font-mono text-xs font-bold uppercase tracking-[0.25em] text-[#D97706]">
              02 / VEHICLE CLASSES
            </p>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-[#0F172A] sm:text-4xl">
              Built for Cold-Chain &amp; Heavy Linehaul.
            </h2>
            <div className="mt-6 space-y-4">
              <div className="flex items-start gap-3 rounded-xl border border-[#0F172A]/12 bg-white p-4 shadow-sm">
                <Truck className="mt-0.5 h-5 w-5 shrink-0 text-[#D97706]" />
                <div>
                  <h3 className="text-sm font-extrabold text-[#0F172A]">3-Ton Climate Box Vans</h3>
                  <p className="mt-0.5 text-xs text-[#0F172A]/70">Tail-lift equipped for DIFC towers, malls, and executive villas.</p>
                </div>
              </div>
              <div className="flex items-start gap-3 rounded-xl border border-[#0F172A]/12 bg-white p-4 shadow-sm">
                <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-[#D97706]" />
                <div>
                  <h3 className="text-sm font-extrabold text-[#0F172A]">40ft Air-Ride Trailers</h3>
                  <p className="mt-0.5 text-xs text-[#0F172A]/70">Shock-isolated flatbeds &amp; curtain-siders for GCC road freight.</p>
                </div>
              </div>
              <div className="flex items-start gap-3 rounded-xl border border-[#0F172A]/12 bg-white p-4 shadow-sm">
                <ThermometerSnowflake className="mt-0.5 h-5 w-5 shrink-0 text-[#D97706]" />
                <div>
                  <h3 className="text-sm font-extrabold text-[#0F172A]">Reefer Cold-Chain Units</h3>
                  <p className="mt-0.5 text-xs text-[#0F172A]/70">Dual-zone -22°C to +18°C control with live telemetry logs.</p>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="overflow-hidden rounded-2xl border border-[#0F172A]/12 bg-[#0F172A] shadow-xl">
              <video
                src="/videos/warehouse-ops.mp4"
                autoPlay
                muted
                loop
                playsInline
                className="aspect-video w-full object-cover"
              />
            </div>
          </div>
        </div>
      </RevealSection>

      {/* 03 / CORRIDOR TIMELINE (Deep Navy) */}
      <section ref={roadRef} className="bg-[#0F172A] py-20 text-[#F8FAFC] lg:py-24">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="mb-12">
            <p className="font-mono text-xs font-bold uppercase tracking-[0.25em] text-[#F59E0B]">
              03 / LIVE GCC CORRIDOR
            </p>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl">
              Connected Hubs Across the Emirates.
            </h2>
          </div>

          <div className="relative pl-10 sm:pl-16">
            <div className="absolute top-0 bottom-0 left-3.5 w-[4px] rounded-full bg-[#F8FAFC]/15 sm:left-6" />
            <motion.div
              style={reduced ? undefined : { scaleY }}
              className="absolute top-0 bottom-0 left-3.5 w-[4px] origin-top rounded-full bg-[#D97706] shadow-[0_0_16px_rgba(217,119,6,0.7)] sm:left-6"
            />
            <div className="space-y-8">
              {CORRIDOR_STOPS.map((stop) => (
                <article
                  key={stop.stop}
                  className="relative rounded-2xl border border-[#F8FAFC]/15 bg-[#1E293B] p-6 sm:p-8"
                >
                  <span className="absolute top-8 -left-[34px] flex h-5 w-5 items-center justify-center rounded-full border-2 border-[#F59E0B] bg-[#0F172A] sm:-left-[50px]">
                    <span className="h-2 w-2 rounded-full bg-[#F59E0B]" />
                  </span>
                  <span className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-[#F59E0B]">
                    Hub {stop.stop} · {stop.role}
                  </span>
                  <h3 className="mt-2 text-2xl font-extrabold text-[#F8FAFC]">
                    {stop.hub}
                  </h3>
                  <p className="mt-2 text-sm text-[#F8FAFC]/75">{stop.detail}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 04 / SEA & ROAD INTEGRATION BG VIDEO BANNER (Cloud White) */}
      <RevealSection className="bg-[#F8FAFC] py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="overflow-hidden rounded-3xl border border-[#0F172A]/12 bg-[#0F172A] text-[#F8FAFC] shadow-xl">
            <video
              src="/videos/10472290-hd_1920_1080_25fps.mp4"
              autoPlay
              muted
              loop
              playsInline
              className="aspect-video max-h-[60dvh] w-full object-cover"
            />
            <div className="flex flex-col items-start justify-between gap-4 p-8 sm:flex-row sm:items-center">
              <div>
                <p className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-[#F59E0B]">
                  04 / SEA &amp; ROAD INTEGRATION
                </p>
                <h3 className="mt-1 text-2xl font-extrabold text-[#F8FAFC]">
                  Direct Jebel Ali &amp; Khalifa Port Berth Access
                </h3>
              </div>
              <QuoteTriggerButton
                service="Book Container Slot"
                label={
                  <span className="inline-flex items-center gap-1.5">
                    Book Container Slot
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                }
                className="inline-flex items-center gap-2 rounded-md bg-[#D97706] px-6 py-3 text-sm font-bold text-[#F8FAFC] hover:bg-[#B45309]"
              />
            </div>
          </div>
        </div>
      </RevealSection>
    </div>
  );
}
