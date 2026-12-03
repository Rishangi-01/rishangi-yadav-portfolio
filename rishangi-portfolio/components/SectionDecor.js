"use client";

import { motion, useReducedMotion } from "motion/react";

const EASE = [0.22, 1, 0.36, 1];

/* =========================================================
   SECTION TITLE
   Pill eyebrow with a live dot, title words rise in one by one,
   the last word (or `highlight`) gets the gradient, then a bar draws.
========================================================= */

export function SectionTitle({ eyebrow, title, highlight, description, className = "" }) {
  const reduceMotion = useReducedMotion();
  const words = title.split(" ");

  return (
    <motion.div
      initial={reduceMotion ? false : "hidden"}
      whileInView="show"
      viewport={{ once: true, amount: 0.6 }}
      variants={{ show: { transition: { staggerChildren: 0.08 } } }}
      className={`mb-8 ${className}`}
    >
      <motion.p
        variants={{
          hidden: { opacity: 0, y: 12, scale: 0.9 },
          show: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.5, ease: EASE } },
        }}
        className="mb-4 inline-flex items-center gap-2 rounded-full border border-[var(--primary)]/40 bg-[var(--primary)]/10 px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.18em] text-[var(--primary-light)] sm:text-xs"
      >
        <span className="relative flex h-2 w-2">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-purple-400 opacity-75" />
          <span className="relative inline-flex h-2 w-2 rounded-full bg-purple-500" />
        </span>
        {eyebrow}
      </motion.p>

      <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
        {words.map((word, index) => {
          const isHighlight = highlight ? highlight.split(" ").includes(word) : index === words.length - 1;

          return (
            <span key={`${word}-${index}`} className="inline-block overflow-hidden pb-1 align-bottom">
              <motion.span
                variants={{
                  hidden: { y: "110%", opacity: 0 },
                  show: { y: "0%", opacity: 1, transition: { duration: 0.6, ease: EASE } },
                }}
                className={`inline-block ${isHighlight ? "hero-gradient-text" : ""}`}
              >
                {word}
              </motion.span>
              {index < words.length - 1 && " "}
            </span>
          );
        })}
      </h2>

      <motion.span
        variants={{
          hidden: { scaleX: 0 },
          show: { scaleX: 1, transition: { duration: 0.7, ease: EASE } },
        }}
        className="mt-3 block h-1 w-16 origin-left rounded-full bg-gradient-to-r from-purple-500 to-blue-500"
      />

      {description && (
        <motion.p
          variants={{
            hidden: { opacity: 0, y: 10 },
            show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE } },
          }}
          className="mt-4 max-w-xl text-sm leading-6 text-[var(--muted)] sm:text-base"
        >
          {description}
        </motion.p>
      )}
    </motion.div>
  );
}

/* =========================================================
   SECTION BACKGROUND
   Moving grid + drifting glows + optional outlined watermark
   + floating code symbols. Purely decorative.
========================================================= */

const DEFAULT_GLYPHS = [
  { text: "</>", top: "10%", left: "44%", size: "text-2xl", duration: 9, mobile: true },
  { text: "{ }", top: "68%", left: "4%", size: "text-3xl", duration: 11 },
  { text: "=>", top: "32%", left: "92%", size: "text-xl", duration: 8, mobile: true },
  { text: "[ ]", top: "90%", left: "56%", size: "text-2xl", duration: 10 },
  { text: "( )", top: "6%", left: "8%", size: "text-xl", duration: 12, mobile: true },
  { text: "&&", top: "52%", left: "50%", size: "text-lg", duration: 9.5 },
];

export function SectionBackground({ watermark, glyphs = DEFAULT_GLYPHS, flip = false }) {
  const reduceMotion = useReducedMotion();

  const drift = (values, duration) =>
    reduceMotion ? {} : { animate: values, transition: { duration, repeat: Infinity, ease: "easeInOut" } };

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      <div className="about-grid absolute inset-0" />

      <motion.div
        {...drift({ x: [0, 70, 0], y: [0, 50, 0], scale: [1, 1.15, 1] }, 16)}
        className={`absolute top-0 h-[420px] w-[420px] rounded-full bg-purple-600/15 blur-[120px] ${flip ? "-right-32" : "-left-32"}`}
      />
      <motion.div
        {...drift({ x: [0, -60, 0], y: [0, -40, 0], scale: [1, 1.2, 1] }, 18)}
        className={`absolute top-1/2 h-[460px] w-[460px] rounded-full bg-blue-600/10 blur-[130px] ${flip ? "-left-32" : "-right-32"}`}
      />

      {watermark && (
        <motion.span
          initial={reduceMotion ? false : { opacity: 0, x: flip ? -80 : 80 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, ease: EASE }}
          className={`about-watermark absolute top-4 select-none whitespace-nowrap text-[22vw] font-black leading-none tracking-tighter lg:text-[11vw] ${flip ? "-left-4" : "-right-4"}`}
        >
          {watermark}
        </motion.span>
      )}

      {glyphs.map((glyph, index) => (
        <motion.span
          key={`${glyph.text}-${index}`}
          {...drift({ y: [0, -22, 0], rotate: [0, index % 2 ? 10 : -10, 0] }, glyph.duration)}
          style={{ top: glyph.top, left: flip ? `calc(100% - ${glyph.left} - 2rem)` : glyph.left }}
          className={`absolute font-mono font-bold text-purple-400/20 ${glyph.size} ${glyph.mobile ? "block" : "hidden md:block"}`}
        >
          {glyph.text}
        </motion.span>
      ))}
    </div>
  );
}
