"use client";

import React from "react";
import { motion, useReducedMotion } from "motion/react";

const ARABIC_REGEX = /[\u0600-\u06FF]/;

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

  const isArabic = ARABIC_REGEX.test(text);
  const words = text.split(" ");

  if (isArabic) {
    // Animate word-by-word for Arabic so cursive letter joining is preserved
    return (
      <span className={className} aria-label={text}>
        {words.map((word, wIdx) => (
          <motion.span
            key={`${word}-${wIdx}`}
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.42,
              delay: wIdx * 0.09,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="inline-block"
          >
            {word}
            {wIdx < words.length - 1 ? "\u00A0" : ""}
          </motion.span>
        ))}
      </span>
    );
  }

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
                    duration: 0.32,
                    delay,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="inline-block"
                >
                  {char}
                </motion.span>
              );
            })}
            {wIdx < words.length - 1 ? "\u00A0" : ""}
          </span>
        );
      })}
    </span>
  );
}
