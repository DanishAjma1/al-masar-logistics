"use client";

import React, { useEffect, useRef } from "react";
import {
  motion,
  useScroll,
  useSpring,
  useTransform,
  useReducedMotion,
} from "motion/react";

const TOTAL_FRAMES = 128;

const JOURNEY_CHAPTERS = [
  {
    index: "01",
    stage: "Container Loading · Jebel Ali",
    title: "Mirsal-2 Pre-Cleared Before Berth.",
    detail: "HS classification and Dubai Trade EDI filed while vessels are still at sea.",
  },
  {
    index: "02",
    stage: "Ocean Transit · FCL & LCL",
    title: "Direct Sea Lanes Into UAE Ports.",
    detail: "Guaranteed container slots into Jebel Ali and Khalifa Port with zero demurrage.",
  },
  {
    index: "03",
    stage: "GCC Highway Fleet · E11 Corridor",
    title: "GPS-Sealed Air-Ride Express.",
    detail: "Dual-driver trucks linking Dubai, Abu Dhabi, Riyadh, Doha, and Muscat.",
  },
  {
    index: "04",
    stage: "JAFZA Bonded Warehouse",
    title: "120,000 sq.ft Climate-Controlled.",
    detail: "18°C-22°C barcode WMS storage ready for same-day pallet fulfillment.",
  },
  {
    index: "05",
    stage: "Final Handover · Dubai & Abu Dhabi",
    title: "White-Glove Delivery On Time.",
    detail: "99.4% SLA verified with digital proof-of-delivery at your office or villa.",
  },
];

export function JourneyScrubber() {
  const trackRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imagesRef = useRef<HTMLImageElement[]>([]);
  const reduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ["start start", "end end"],
  });

  const smooth = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 26,
    mass: 0.25,
  });

  const op0 = useTransform(smooth, [0, 0.08, 0.18, 0.22], [1, 1, 1, 0]);
  const op1 = useTransform(smooth, [0.18, 0.24, 0.38, 0.42], [0, 1, 1, 0]);
  const op2 = useTransform(smooth, [0.38, 0.44, 0.58, 0.62], [0, 1, 1, 0]);
  const op3 = useTransform(smooth, [0.58, 0.64, 0.78, 0.82], [0, 1, 1, 0]);
  const op4 = useTransform(smooth, [0.78, 0.84, 0.96, 1], [0, 1, 1, 1]);
  const ops = [op0, op1, op2, op3, op4];

  useEffect(() => {
    const imgs: HTMLImageElement[] = [];
    for (let i = 1; i <= TOTAL_FRAMES; i++) {
      const img = new Image();
      img.src = `/frames/journey/frame_${String(i).padStart(4, "0")}.webp`;
      imgs.push(img);
    }
    imagesRef.current = imgs;

    const draw = (idx: number) => {
      const canvas = canvasRef.current;
      const img = imagesRef.current[idx];
      if (!canvas || !img || !img.complete) return;
      const ctx = canvas.getContext("2d");
      if (!ctx) return;
      canvas.width = img.naturalWidth || 1080;
      canvas.height = img.naturalHeight || 608;
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
    };

    imgs[0].onload = () => draw(0);

    const unsub = scrollYProgress.on("change", (v) => {
      const idx = Math.min(
        TOTAL_FRAMES - 1,
        Math.max(0, Math.floor(v * (TOTAL_FRAMES - 1)))
      );
      requestAnimationFrame(() => draw(idx));
    });
    return () => unsub();
  }, [scrollYProgress]);

  return (
    <section
      ref={trackRef}
      className={reduced ? "relative bg-[var(--fg)] py-20" : "relative h-[420dvh] bg-[var(--fg)]"}
      aria-label="End-to-End UAE Logistics Journey"
    >
      <div
        className={
          reduced
            ? "relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8"
            : "sticky top-0 flex h-[100dvh] items-center overflow-hidden"
        }
      >
        {/* Full-Bleed Concatenated 5-Clip HD Background Canvas */}
        <canvas
          ref={canvasRef}
          className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-55"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#0F172A]/90 via-[#0F172A]/60 to-[#0F172A]/25"
        />

        <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="relative min-h-[260px] max-w-2xl">
            {JOURNEY_CHAPTERS.map((ch, idx) => (
              <motion.div
                key={ch.index}
                style={reduced ? undefined : { opacity: ops[idx] }}
                className={
                  reduced
                    ? "mb-6 rounded-2xl border border-[var(--bg)]/15 bg-[#0F172A]/75 p-6 backdrop-blur-md"
                    : "absolute inset-0 flex flex-col justify-center"
                }
              >
                <span className="eyebrow-index">
                  {ch.index} / {ch.stage}
                </span>
                <h2 className="heading-chapter mt-3 text-[var(--bg)]">
                  {ch.title}
                </h2>
                <p className="mt-4 max-w-xl text-base leading-relaxed text-[var(--bg)]/85">
                  {ch.detail}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
