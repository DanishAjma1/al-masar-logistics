"use client";

import dynamic from "next/dynamic";
import { useRef, useState, useEffect } from "react";
import { useScroll, useReducedMotion, motion } from "motion/react";
import { ThermometerSnowflake, Radar, ShieldCheck } from "lucide-react";

const FleetScene3D = dynamic(() => import("./FleetScene3D"), {
  ssr: false,
  loading: () => (
    <div className="flex h-full w-full items-center justify-center">
      <div className="h-10 w-10 animate-spin rounded-full border-2 border-[#F59E0B] border-t-transparent" />
    </div>
  ),
});

const CHAPTERS = [
  {
    code: "01 / CHASSIS & PAYLOAD",
    title: "Air-Ride GCC Linehaul Architecture",
    desc: "Heavy-duty shock-damped suspension built for high-value electronics, pharma pallets, and fragile corporate relocations across Emirates and Saudi highways.",
    spec: "26-Ton Max Payload · Euro-6 Engine",
    icon: ShieldCheck,
  },
  {
    code: "02 / DETAIL ZOOM · COLD-CHAIN",
    title: "Dual-Zone Thermal Precision",
    desc: "Scroll-zoom inspection: independent refrigeration compartments maintain -22°C frozen and +4°C chilled cargo simultaneously with 15-second sensor logs.",
    spec: "-22°C to +18°C · GDP Certified",
    icon: ThermometerSnowflake,
  },
  {
    code: "03 / LIVE TELEMATICS",
    title: "Satellite GPS & Customs Seal Lock",
    desc: "Every unit streams live coordinates, door-open alerts, and tamper-evident Bayan seal telemetry directly to our 24/7 JAFZA Control Tower.",
    spec: "99.4% On-Time SLA · 140+ Active Units",
    icon: Radar,
  },
];

export function FleetStage3D() {
  const containerRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef(0);
  const [active, setActive] = useState(0);
  const reducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  useEffect(() => {
    return scrollYProgress.on("change", (latest) => {
      progressRef.current = latest;
      const idx = Math.min(CHAPTERS.length - 1, Math.max(0, Math.floor(latest * CHAPTERS.length)));
      setActive(idx);
    });
  }, [scrollYProgress]);

  const current = CHAPTERS[active];
  const Icon = current.icon;

  return (
    <div ref={containerRef} className="relative h-[260dvh] bg-[#0F172A] text-[#F8FAFC]">
      <div className="sticky top-0 flex min-h-[100dvh] items-center overflow-hidden py-16">
        <div className="mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-8 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          {/* Left: Narrative Spec Readout */}
          <div className="lg:col-span-5">
            <p className="font-mono text-xs font-bold uppercase tracking-[0.25em] text-[#F59E0B]">
              INTERACTIVE 3D FLEET INSPECTION
            </p>
            <motion.div
              key={current.code}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35 }}
              className="mt-4"
            >
              <div className="inline-flex items-center gap-2 rounded-full border border-[#F59E0B]/35 bg-[#F59E0B]/10 px-3.5 py-1 text-xs font-bold text-[#F59E0B]">
                <Icon className="h-3.5 w-3.5" />
                <span>{current.code}</span>
              </div>
              <h2 className="mt-4 text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl">
                {current.title}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#F8FAFC]/75 sm:text-base">
                {current.desc}
              </p>
              <div className="mt-5 inline-flex items-center rounded-md border border-[#F8FAFC]/15 bg-[#1E293B] px-4 py-2 font-mono text-xs font-bold text-[#F59E0B]">
                {current.spec}
              </div>
            </motion.div>

            {/* Progress Dots */}
            <div className="mt-8 flex items-center gap-2">
              {CHAPTERS.map((ch, idx) => (
                <div
                  key={ch.code}
                  className={`h-1.5 rounded-full transition-all duration-300 ${
                    idx === active ? "w-10 bg-[#D97706]" : "w-3 bg-[#F8FAFC]/20"
                  }`}
                />
              ))}
              <span className="ml-2 font-mono text-[11px] uppercase tracking-widest text-[#F8FAFC]/50">
                Scroll to orbit &amp; zoom
              </span>
            </div>
          </div>

          {/* Right: Frameless Real-Time 3D .glb Stage (No Box/Border) */}
          <div className="relative h-[44dvh] w-full lg:col-span-7 lg:h-[62dvh]">
            {reducedMotion ? (
              <div className="flex h-full items-center justify-center p-8 text-center text-sm text-[#F8FAFC]/70">
                3D WebGL orbit paused (prefers-reduced-motion active).
              </div>
            ) : (
              <FleetScene3D progressRef={progressRef} />
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
