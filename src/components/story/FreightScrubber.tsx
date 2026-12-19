"use client";

import React, { useEffect, useRef } from "react";
import {
  motion,
  useScroll,
  useSpring,
  useTransform,
  useReducedMotion,
} from "motion/react";

const TOTAL_FRAMES = 70;

const PORT_STEPS = [
  {
    step: "01",
    title: "Mirsal-2 Pre-Clearance",
    detail: "HS classification and Dubai Trade declarations filed before vessel berthing.",
  },
  {
    step: "02",
    title: "JAFZA Bonded De-Consolidation",
    detail: "Container offloading inside our 120,000 sq.ft climate-controlled facility.",
  },
  {
    step: "03",
    title: "GPS-Sealed Dispatch",
    detail: "Real-time telemetry seals applied for Dubai, Abu Dhabi, and GCC corridors.",
  },
  {
    step: "04",
    title: "White-Glove Handover",
    detail: "Digital proof-of-delivery signed on site with zero demurrage.",
  },
];

export function FreightScrubber() {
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

  const op1 = useTransform(smooth, [0, 0.15, 0.28], [1, 1, 0.3]);
  const op2 = useTransform(smooth, [0.22, 0.38, 0.52], [0.3, 1, 0.3]);
  const op3 = useTransform(smooth, [0.48, 0.65, 0.78], [0.3, 1, 0.3]);
  const op4 = useTransform(smooth, [0.72, 0.88, 1], [0.3, 1, 1]);
  const ops = [op1, op2, op3, op4];

  useEffect(() => {
    const imgs: HTMLImageElement[] = [];
    for (let i = 1; i <= TOTAL_FRAMES; i++) {
      const img = new Image();
      img.src = `/frames/freight/frame_${String(i).padStart(4, "0")}.webp`;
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
      className={reduced ? "min-h-[40dvh] py-16" : "relative h-[240dvh]"}
      aria-label="Port-to-Door Freight Choreography"
    >
      <div
        className={
          reduced
            ? "mx-auto max-w-7xl px-4 sm:px-6 lg:px-8"
            : "sticky top-0 flex min-h-[100dvh] items-center overflow-hidden py-16"
        }
      >
        <div className="mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-7">
            <div className="relative overflow-hidden rounded-3xl border border-[var(--border-strong)] bg-[var(--fg)] shadow-2xl">
              <canvas
                ref={canvasRef}
                className="aspect-video w-full object-cover"
              />
              <span className="pointer-events-none absolute bottom-4 left-4 rounded-full bg-[var(--fg)]/85 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-[var(--bg)] backdrop-blur-md">
                Jebel Ali Port · ISO 9001 Ops
              </span>
            </div>
          </div>

          <div className="lg:col-span-5">
            <p className="eyebrow-index">04 / Port-to-Door Chain</p>
            <h2 className="heading-chapter mt-2 text-[var(--fg)]">
              Cleared in Four Steps.
            </h2>
            <div className="mt-6 space-y-3.5">
              {PORT_STEPS.map((item, idx) => (
                <motion.div
                  key={item.step}
                  style={reduced ? undefined : { opacity: ops[idx] }}
                  className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--surface-1)] p-4"
                >
                  <div className="flex items-baseline gap-2.5">
                    <span className="text-xs font-extrabold text-[var(--action)]">
                      {item.step}
                    </span>
                    <h3 className="text-base font-bold text-[var(--fg)]">
                      {item.title}
                    </h3>
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-[var(--fg-muted)]">
                    {item.detail}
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
