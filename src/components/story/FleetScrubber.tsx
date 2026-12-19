"use client";

import React, { useEffect, useRef } from "react";
import {
  motion,
  useScroll,
  useSpring,
  useTransform,
  useReducedMotion,
} from "motion/react";

const TOTAL_FRAMES = 143;

const FLEET_BEATS = [
  {
    index: "01",
    title: "Air-Ride Suspension Fleet",
    detail: "Shock-isolated trucks engineered for server racks, lab gear, and fine art.",
  },
  {
    index: "02",
    title: "Dual-Driver GCC Express",
    detail: "Non-stop E11 & Al Batha highway runs connecting Dubai, Abu Dhabi, and Riyadh.",
  },
  {
    index: "03",
    title: "Live Telemetry & Geofencing",
    detail: "Every vehicle broadcasts temperature, seal status, and live ETA every 30 seconds.",
  },
];

export function FleetScrubber() {
  const trackRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imagesRef = useRef<HTMLImageElement[]>([]);
  const reduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ["start start", "end end"],
  });

  const smooth = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 26,
    mass: 0.25,
  });

  const op1 = useTransform(smooth, [0, 0.2, 0.4], [1, 1, 0.35]);
  const op2 = useTransform(smooth, [0.3, 0.5, 0.72], [0.35, 1, 0.35]);
  const op3 = useTransform(smooth, [0.62, 0.85, 1], [0.35, 1, 1]);
  const ops = [op1, op2, op3];

  useEffect(() => {
    const imgs: HTMLImageElement[] = [];
    for (let i = 1; i <= TOTAL_FRAMES; i++) {
      const img = new Image();
      img.src = `/frames/fleet/frame_${String(i).padStart(4, "0")}.webp`;
      imgs.push(img);
    }
    imagesRef.current = imgs;

    const draw = (idx: number) => {
      const canvas = canvasRef.current;
      const img = imagesRef.current[idx];
      if (!canvas || !img || !img.complete) return;
      const ctx = canvas.getContext("2d");
      if (!ctx) return;
      canvas.width = img.naturalWidth || 960;
      canvas.height = img.naturalHeight || 540;
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
    };

    imgs[0].onload = () => draw(0);

    const unsub = scrollYProgress.on("change", (v) => {
      const idx = Math.min(TOTAL_FRAMES - 1, Math.max(0, Math.floor(v * (TOTAL_FRAMES - 1))));
      requestAnimationFrame(() => draw(idx));
    });
    return () => unsub();
  }, [scrollYProgress]);

  return (
    <section
      ref={trackRef}
      className={reduced ? "relative min-h-[40dvh] py-16" : "relative h-[240dvh]"}
      aria-label="GCC Highway Fleet Scroll Story"
    >
      <div
        className={
          reduced
            ? "relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8"
            : "sticky top-0 flex min-h-[100dvh] items-center overflow-hidden py-16"
        }
      >
        <canvas
          ref={canvasRef}
          className="pointer-events-none absolute inset-0 h-full w-full object-cover"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#0F172A]/90 via-[#0F172A]/55 to-transparent"
        />

        <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-xl">
            <p className="eyebrow-index">05 / GCC Road Telemetry</p>
            <h2 className="heading-chapter mt-2 text-[var(--bg)]">
              Built for the E11 Corridor.
            </h2>
            <div className="mt-6 space-y-3.5">
              {FLEET_BEATS.map((beat, idx) => (
                <motion.div
                  key={beat.index}
                  style={reduced ? undefined : { opacity: ops[idx] }}
                  className="rounded-2xl border border-[var(--bg)]/15 bg-[#0F172A]/55 p-4 backdrop-blur-md"
                >
                  <div className="flex items-baseline gap-2.5">
                    <span className="text-xs font-extrabold text-[var(--action)]">
                      {beat.index}
                    </span>
                    <h3 className="text-base font-bold text-[var(--bg)]">
                      {beat.title}
                    </h3>
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-[var(--bg)]/80">
                    {beat.detail}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
