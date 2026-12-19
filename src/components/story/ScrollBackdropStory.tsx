"use client";

import { useRef, useState, useEffect } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

interface BackdropStage {
  index: string;
  eyebrow: string;
  headline: string;
  accentWord: string;
  stat: string;
  image: string;
  ctaHref: string;
  ctaLabel: string;
  align: "left" | "right";
}

const STAGES: BackdropStage[] = [
  {
    index: "01",
    eyebrow: "JEBEL ALI TERMINAL",
    headline: "Precision Container",
    accentWord: "Loading.",
    stat: "42 Min Avg Berth-to-Gate",
    image: "/images/container-load.jpg",
    ctaHref: "/services",
    ctaLabel: "Sea Freight Specs",
    align: "left",
  },
  {
    index: "02",
    eyebrow: "DXB PRIORITY AIRLIFT",
    headline: "Direct Wide-Body",
    accentWord: "Air Cargo.",
    stat: "6 Hr Tarmac Clearance",
    image: "/images/air-freight.jpg",
    ctaHref: "/services",
    ctaLabel: "Air Charter Desk",
    align: "right",
  },
  {
    index: "03",
    eyebrow: "GCC HIGHWAY CORRIDOR",
    headline: "Cold-Chain Fleet",
    accentWord: "In Motion.",
    stat: "-22°C to +18°C Telematics",
    image: "/images/fleet-truck.jpg",
    ctaHref: "/fleet",
    ctaLabel: "Inspect Fleet",
    align: "left",
  },
  {
    index: "04",
    eyebrow: "WHITE-GLOVE HANDOVER",
    headline: "Sealed, Crated &",
    accentWord: "Delivered.",
    stat: "99.4% Zero-Claim Record",
    image: "/images/relocation-pack.jpg",
    ctaHref: "/relocations",
    ctaLabel: "UAE Relocations",
    align: "right",
  },
];

export function ScrollBackdropStory() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  useEffect(() => {
    return scrollYProgress.on("change", (latest) => {
      const idx = Math.min(
        STAGES.length - 1,
        Math.max(0, Math.floor(latest * STAGES.length))
      );
      setActiveIndex(idx);
    });
  }, [scrollYProgress]);

  const progressWidth = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <div ref={containerRef} className="relative bg-[#F8FAFC]">
      {/* Seamless studio-isolated backdrop layer inside normal scroll flow */}
      <div className="pointer-events-none sticky top-0 z-0 h-[100dvh] w-full overflow-hidden bg-[#F8FAFC]">
        {STAGES.map((stage, i) => {
          const isActive = i === activeIndex;
          return (
            <motion.div
              key={stage.index}
              initial={false}
              animate={{
                opacity: isActive ? 1 : 0,
                scale: isActive ? 1 : 1.05,
              }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              className="absolute inset-0 flex items-center justify-center"
            >
              <Image
                src={stage.image}
                alt={`${stage.headline} ${stage.accentWord}`}
                fill
                sizes="100vw"
                className="object-cover object-center opacity-85"
              />
              {/* Crisp directional edge fade so minimal text stays high-contrast without hiding the subject */}
              <div
                className={`absolute inset-0 ${
                  stage.align === "left"
                    ? "bg-gradient-to-r from-[#F8FAFC] via-[#F8FAFC]/60 to-transparent"
                    : "bg-gradient-to-l from-[#F8FAFC] via-[#F8FAFC]/60 to-transparent"
                }`}
              />
            </motion.div>
          );
        })}

        {/* Slim bottom progress hairline */}
        <div className="absolute bottom-0 left-0 right-0 h-1 bg-[#0F172A]/10">
          <motion.div
            style={{ width: progressWidth }}
            className="h-full bg-[#D97706]"
          />
        </div>
      </div>

      {/* Normal upward-scrolling foreground beats - minimal, razor-sharp, zero bulky cards */}
      <div className="relative z-10 -mt-[100dvh]">
        {STAGES.map((stage) => (
          <section
            key={stage.index}
            className="mx-auto flex min-h-[92dvh] max-w-7xl items-center px-4 sm:px-6 lg:px-8"
          >
            <motion.div
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className={`max-w-lg ${
                stage.align === "right" ? "ml-auto text-right" : "mr-auto text-left"
              }`}
            >
              <p className="font-mono text-xs font-bold uppercase tracking-[0.25em] text-[#D97706]">
                {stage.index} / {stage.eyebrow}
              </p>
              <h2 className="mt-3 text-4xl font-extrabold leading-[1.02] tracking-tight text-[#0F172A] sm:text-5xl lg:text-6xl">
                {stage.headline}{" "}
                <span className="text-[#D97706]">{stage.accentWord}</span>
              </h2>
              <div
                className={`mt-6 flex flex-wrap items-center gap-4 ${
                  stage.align === "right" ? "justify-end" : "justify-start"
                }`}
              >
                <span className="inline-flex items-center rounded-full bg-[#0F172A] px-4 py-1.5 text-xs font-bold tracking-wide text-[#F8FAFC]">
                  {stage.stat}
                </span>
                <Link
                  href={stage.ctaHref}
                  className="inline-flex items-center gap-1.5 text-sm font-bold text-[#0F172A] underline decoration-[#D97706] decoration-2 underline-offset-4 transition-colors hover:text-[#D97706]"
                >
                  <span>{stage.ctaLabel}</span>
                  <ArrowUpRight className="h-4 w-4 text-[#D97706]" />
                </Link>
              </div>
            </motion.div>
          </section>
        ))}
      </div>
    </div>
  );
}
