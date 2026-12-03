"use client";

import { motion, useReducedMotion } from "motion/react";

const HEXAGON = "M24 3 L42.2 13.5 L42.2 34.5 L24 45 L5.8 34.5 L5.8 13.5 Z";

/* "RY" monogram in a gradient hexagon + "Rishangi" wordmark.
   The hexagon border draws itself on load, then a glow orbits it. */
export default function Logo({ showText = true, textClassName = "text-white" }) {
  const reduceMotion = useReducedMotion();

  return (
    <span className="group flex items-center gap-3">
      <span className="relative inline-flex h-11 w-11 shrink-0">
        {/* soft glow behind the mark */}
        <span className="absolute inset-1 rounded-full bg-purple-600/40 blur-md transition-opacity duration-500 group-hover:opacity-100 sm:opacity-70" />

        <motion.svg
          viewBox="0 0 48 48"
          className="relative h-full w-full"
          whileHover={reduceMotion ? undefined : { rotate: 360 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="logo-gradient" x1="0" y1="0" x2="48" y2="48" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#c084fc" />
              <stop offset="50%" stopColor="#8b5cf6" />
              <stop offset="100%" stopColor="#3b82f6" />
            </linearGradient>
            <linearGradient id="logo-fill" x1="0" y1="0" x2="48" y2="48" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#1e1145" />
              <stop offset="100%" stopColor="#0b1120" />
            </linearGradient>
          </defs>

          {/* filled body */}
          <path d={HEXAGON} fill="url(#logo-fill)" />

          {/* border that draws itself */}
          <motion.path
            d={HEXAGON}
            fill="none"
            stroke="url(#logo-gradient)"
            strokeWidth="2.5"
            strokeLinejoin="round"
            initial={reduceMotion ? false : { pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 1.4, ease: "easeInOut", delay: 0.2 }}
          />

          {/* light that travels around the border */}
          {!reduceMotion && (
            <motion.path
              d={HEXAGON}
              fill="none"
              stroke="#ffffff"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeDasharray="6 120"
              initial={{ strokeDashoffset: 0, opacity: 0 }}
              animate={{ strokeDashoffset: -126, opacity: [0, 0.9, 0.9, 0] }}
              transition={{ duration: 3, repeat: Infinity, ease: "linear", delay: 1.6, repeatDelay: 1.5 }}
            />
          )}

          {/* monogram */}
          <motion.text
            x="24"
            y="29.5"
            textAnchor="middle"
            fontSize="15"
            fontWeight="800"
            fontFamily="ui-sans-serif, system-ui, Arial, sans-serif"
            letterSpacing="-0.5"
            fill="#ffffff"
            initial={reduceMotion ? false : { opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ type: "spring", stiffness: 260, damping: 14, delay: 0.9 }}
            style={{ transformOrigin: "24px 24px" }}
          >
            RY
          </motion.text>
        </motion.svg>
      </span>

      {showText && (
        <span className="flex flex-col items-start leading-none">
          <span className={`text-xl font-bold tracking-wide ${textClassName}`}>
            Rishangi
            <span className="hero-gradient-text">.</span>
          </span>
          <span className="mt-1 hidden font-mono text-[10px] uppercase tracking-[0.22em] text-slate-400 transition-colors duration-300 group-hover:text-purple-300 sm:block">
            &lt;MERN Developer /&gt;
          </span>
        </span>
      )}
    </span>
  );
}
