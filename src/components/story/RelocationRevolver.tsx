"use client";

import { useRef, useState, useEffect, useMemo } from "react";
import { motion, AnimatePresence, useScroll, useTransform } from "motion/react";
import Link from "next/link";
import Image from "next/image";
import { CheckCircle2, ArrowRight } from "lucide-react";

interface RevolverStep {
  id: string;
  dayOffset: number;
  title: string;
  subtitle: string;
  image: string;
  angle: number;
  deliverables: string[];
}

const STEPS: RevolverStep[] = [
  {
    id: "01",
    dayOffset: 0,
    title: "Survey & White-Glove Pack",
    subtitle: "Custom timber crating, anti-static electronics wrapping, and barcoded room-by-room inventory.",
    image: "/images/revolver-friday.jpg",
    angle: 0,
    deliverables: [
      "Export-grade 5-ply cartons & wardrobe boxes",
      "Digital barcode inventory manifest",
      "Fine-art & fragile marble custom crating",
    ],
  },
  {
    id: "02",
    dayOffset: 1,
    title: "Climate-Controlled Transit",
    subtitle: "Air-ride GPS-monitored trucks move your sealed load across Emirates or GCC highways.",
    image: "/images/revolver-saturday.jpg",
    angle: 90,
    deliverables: [
      "Dedicated sealed box-truck or 40ft container",
      "Live WhatsApp & portal GPS link",
      "Shock-monitored air-suspension chassis",
    ],
  },
  {
    id: "03",
    dayOffset: 2,
    title: "Customs & Port Clearance",
    subtitle: "In-house Dubai & GCC brokers clear Bayan declarations and marine insurance with zero demurrage.",
    image: "/images/revolver-sunday.jpg",
    angle: 180,
    deliverables: [
      "Pre-filed Dubai Customs & GCC border Bayan",
      "Zero-demurrage bonded staging",
      "Full all-risk transit insurance certificate",
    ],
  },
  {
    id: "04",
    dayOffset: 3,
    title: "Unpack, Reassemble & Handover",
    subtitle: "Furniture reassembly, debris removal, and room-by-room sign-off before noon.",
    image: "/images/revolver-monday.jpg",
    angle: 270,
    deliverables: [
      "Master carpenter furniture reassembly",
      "100% carton & packing-debris removal",
      "Signed zero-damage handover protocol",
    ],
  },
];

const WEEKDAYS = ["SUNDAY", "MONDAY", "TUESDAY", "WEDNESDAY", "THURSDAY", "FRIDAY", "SATURDAY"];

export function RelocationRevolver() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  // Compute today's weekday + next 3 days dynamically
  const dynamicDays = useMemo(() => {
    const todayIdx = new Date().getDay();
    return STEPS.map((s) => WEEKDAYS[(todayIdx + s.dayOffset) % 7]);
  }, []);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const wheelRotation = useTransform(scrollYProgress, [0, 1], [0, -270]);
  const counterRotation = useTransform(scrollYProgress, [0, 1], [0, 270]);

  useEffect(() => {
    return scrollYProgress.on("change", (latest) => {
      const idx = Math.min(STEPS.length - 1, Math.max(0, Math.floor(latest * STEPS.length)));
      setActive(idx);
    });
  }, [scrollYProgress]);

  const current = STEPS[active];
  const currentDay = dynamicDays[active];

  return (
    <div ref={containerRef} className="relative h-[280dvh] bg-[#0F172A] text-[#F8FAFC]">
      <div className="sticky top-0 flex h-[100dvh] items-center overflow-hidden pt-16 pb-6">
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-1 md:flex-row md:items-end">
            <div>
              <p className="font-mono text-[11px] font-bold uppercase tracking-[0.25em] text-[#F59E0B]">
                02 / SCROLL-DRIVEN REVOLVER
              </p>
              <h2 className="mt-1 text-2xl font-extrabold tracking-tight sm:text-4xl">
                {dynamicDays[0]} Pack to{" "}
                <span className="text-[#F59E0B]">{dynamicDays[3]} Handover.</span>
              </h2>
            </div>
            <p className="font-mono text-[11px] uppercase tracking-widest text-[#F8FAFC]/60">
              Scroll to revolve ({active + 1} / {STEPS.length})
            </p>
          </div>

          <div className="mt-6 grid grid-cols-1 items-center gap-6 lg:grid-cols-12">
            {/* Left: Pure Scroll-Driven Revolver Dial */}
            <div className="flex flex-col items-center gap-4 lg:col-span-5">
              <div className="relative hidden h-52 w-52 items-center justify-center lg:flex xl:h-60 xl:w-60">
                <motion.div
                  style={{ rotate: wheelRotation }}
                  className="absolute inset-0 rounded-full border-2 border-dashed border-[#F8FAFC]/25"
                >
                  {STEPS.map((step, i) => {
                    const rad = (step.angle - 90) * (Math.PI / 180);
                    const x = 50 + 48 * Math.cos(rad);
                    const y = 50 + 48 * Math.sin(rad);
                    const isSelected = i === active;
                    return (
                      <div
                        key={step.id}
                        style={{ left: `${x}%`, top: `${y}%` }}
                        className={`absolute -translate-x-1/2 -translate-y-1/2 flex h-12 w-12 items-center justify-center rounded-full font-mono text-xs font-extrabold transition-colors duration-300 ${
                          isSelected
                            ? "scale-115 bg-[#D97706] text-[#F8FAFC] shadow-[0_0_24px_rgba(217,119,6,0.65)]"
                            : "border border-[#F8FAFC]/25 bg-[#0F172A] text-[#F8FAFC]/60"
                        }`}
                      >
                        <motion.span style={{ rotate: counterRotation }}>
                          {step.id}
                        </motion.span>
                      </div>
                    );
                  })}
                </motion.div>

                {/* Center Hub Readout */}
                <div className="relative z-10 flex h-36 w-36 flex-col items-center justify-center rounded-full border border-[#F8FAFC]/15 bg-[#1E293B] text-center shadow-inner">
                  <span className="font-mono text-[10px] font-bold tracking-[0.2em] text-[#F59E0B]">
                    STAGE {current.id}
                  </span>
                  <span className="mt-1 text-base font-extrabold tracking-tight text-[#F8FAFC]">
                    {currentDay}
                  </span>
                </div>
              </div>

              {/* Dynamic Day Progress Strip */}
              <div className="grid w-full grid-cols-4 gap-2">
                {STEPS.map((step, i) => (
                  <div
                    key={step.id}
                    className={`rounded-lg border px-2.5 py-2 text-center transition-all ${
                      i === active
                        ? "border-[#D97706] bg-[#D97706]/20 text-[#F8FAFC]"
                        : "border-[#F8FAFC]/10 bg-[#F8FAFC]/5 text-[#F8FAFC]/50"
                    }`}
                  >
                    <div className="font-mono text-[10px] font-bold text-[#F59E0B]">
                      {step.id}
                    </div>
                    <div className="truncate text-[11px] font-bold">
                      {dynamicDays[i].slice(0, 3)}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right: Dedicated HD Image + Active Step Specs */}
            <div className="lg:col-span-7">
              <AnimatePresence mode="wait">
                <motion.div
                  key={current.id}
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -18 }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  className="overflow-hidden rounded-2xl border border-[#F8FAFC]/12 bg-[#1E293B]"
                >
                  <div className="relative aspect-[21/9] w-full overflow-hidden bg-[#F8FAFC]">
                    <Image
                      src={current.image}
                      alt={current.title}
                      fill
                      sizes="(min-width: 1024px) 640px, 100vw"
                      className="object-cover"
                    />
                    <div className="absolute left-4 top-3 rounded-full bg-[#0F172A]/90 px-3 py-1 font-mono text-[11px] font-bold text-[#F59E0B]">
                      {current.id} · {currentDay}
                    </div>
                  </div>
                  <div className="p-5 sm:p-6">
                    <h3 className="text-xl font-extrabold text-[#F8FAFC]">
                      {current.title}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#F8FAFC]/75 sm:text-sm">
                      {current.subtitle}
                    </p>
                    <ul className="mt-3.5 space-y-1.5">
                      {current.deliverables.map((item) => (
                        <li
                          key={item}
                          className="flex items-center gap-2 text-xs text-[#F8FAFC]/90 sm:text-sm"
                        >
                          <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#F59E0B]" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                    <Link
                      href={`/contact?service=${encodeURIComponent(`Relocation ${currentDay} Plan`)}#quote-form`}
                      className="mt-4 inline-flex items-center gap-2 rounded-md bg-[#D97706] px-4 py-2 text-xs font-bold text-[#F8FAFC] transition-colors hover:bg-[#B45309] sm:text-sm"
                    >
                      <span>Book This Relocation Window</span>
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
