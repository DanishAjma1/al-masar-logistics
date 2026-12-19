"use client";

import React from "react";
import { motion, useReducedMotion } from "motion/react";

export function LetterReveal({
  text,
  accentWord,
  className = "",
}: {
  text: string;
  accentWord?: string;
  className?: string;
}) {
  const reduced = useReducedMotion();
  if (reduced) return <span className={className}>{text}</span>;

  const words = text.split(" ");
  let charIndex = 0;

  return (
    <span className={className} aria-label={text}>
      {words.map((word, wIdx) => {
        const isAccent =
          accentWord &&
          word.replace(/[^a-zA-Z0-9’']/g, "").toLowerCase() ===
            accentWord.toLowerCase();

        return (
          <span
            key={`${word}-${wIdx}`}
            className={`inline-block whitespace-nowrap ${
              isAccent ? "text-[var(--action)]" : ""
            }`}
          >
            {Array.from(word).map((char, cIdx) => {
              const delay = charIndex * 0.02;
              charIndex += 1;
              return (
                <motion.span
                  key={`${wIdx}-${cIdx}`}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.3,
                    delay,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="inline-block"
                >
                  {char}
                </motion.span>
              );
            })}
            {wIdx < words.length - 1 && "\u00A0"}
          </span>
        );
      })}
    </span>
  );
}
