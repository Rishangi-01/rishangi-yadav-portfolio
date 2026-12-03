"use client";

import { useEffect, useState } from "react";
import {
  motion,
  useReducedMotion,
  useSpring,
  useTransform,
} from "motion/react";
import {
  SiCss,
  SiExpress,
  SiGit,
  SiHtml5,
  SiJavascript,
  SiMongodb,
  SiNextdotjs,
  SiNodedotjs,
  SiReact,
  SiRedux,
  SiTailwindcss,
  SiTypescript,
} from "react-icons/si";

/* =========================================================
   FLOATING TECH ICONS (hero background)
   - top/left are % of the hero, so they scale with any screen
   - depth = how strongly the icon follows the mouse (parallax)
   - mobile: only icons with `mobile: true` are shown, smaller
========================================================= */

const FLOATING_ICONS = [
  { Icon: SiReact, color: "#61DAFB", top: "14%", left: "6%", size: 38, depth: 18, duration: 7, rotate: 360, mobile: true },
  { Icon: SiJavascript, color: "#F7DF1E", top: "90%", left: "26%", size: 32, depth: 26, duration: 6, rotate: 18, mobile: true },
  { Icon: SiTypescript, color: "#3178C6", top: "8%", left: "34%", size: 34, depth: 14, duration: 8, rotate: -20 },
  { Icon: SiNodedotjs, color: "#5FA04E", top: "22%", left: "56%", size: 40, depth: 22, duration: 7.5, rotate: 14 },
  { Icon: SiExpress, color: "currentColor", top: "9%", left: "74%", size: 30, depth: 12, duration: 6.5, rotate: -16, mobile: true },
  { Icon: SiMongodb, color: "#47A248", top: "82%", left: "46%", size: 34, depth: 20, duration: 8.5, rotate: 22, mobile: true },
  { Icon: SiTailwindcss, color: "#38BDF8", top: "86%", left: "8%", size: 34, depth: 16, duration: 7, rotate: -12 },
  { Icon: SiHtml5, color: "#E34F26", top: "6%", left: "58%", size: 28, depth: 10, duration: 6, rotate: 12 },
  { Icon: SiCss, color: "#663399", top: "48%", left: "3%", size: 28, depth: 24, duration: 7.8, rotate: -18 },
  { Icon: SiNextdotjs, color: "currentColor", top: "88%", left: "88%", size: 32, depth: 18, duration: 8, rotate: 16, mobile: true },
  { Icon: SiRedux, color: "#764ABC", top: "52%", left: "48%", size: 26, depth: 28, duration: 6.8, rotate: -24 },
  { Icon: SiGit, color: "#F05032", top: "30%", left: "90%", size: 28, depth: 14, duration: 7.2, rotate: 20, mobile: true },
];

export function FloatingTechIcons({ pointerX, pointerY }) {
  const reduceMotion = useReducedMotion();

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden text-[var(--hero-text)]"
    >
      {FLOATING_ICONS.map((item, index) => (
        <FloatingIcon
          key={index}
          item={item}
          index={index}
          pointerX={pointerX}
          pointerY={pointerY}
          reduceMotion={reduceMotion}
        />
      ))}
    </div>
  );
}

function FloatingIcon({ item, index, pointerX, pointerY, reduceMotion }) {
  const { Icon, color, top, left, size, depth, duration, rotate, mobile } = item;

  // Parallax: icons drift opposite to the mouse, deeper icons move more.
  const x = useTransform(pointerX, (value) => (reduceMotion ? 0 : value * -depth));
  const y = useTransform(pointerY, (value) => (reduceMotion ? 0 : value * -depth));
  const isSpinner = Math.abs(rotate) === 360;

  return (
    <motion.div
      style={{ top, left, x, y }}
      className={`absolute ${mobile ? "" : "opacity-60 md:opacity-100"}`}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.4 }}
        animate={
          reduceMotion
            ? { opacity: 0.35, scale: 1 }
            : {
                opacity: 0.35,
                scale: 1,
                y: [0, -18, 0],
                rotate: isSpinner ? [0, 360] : [0, rotate, 0],
              }
        }
        transition={{
          opacity: { duration: 0.8, delay: 0.3 + index * 0.08 },
          scale: { duration: 0.8, delay: 0.3 + index * 0.08 },
          y: { duration, repeat: Infinity, ease: "easeInOut", delay: index * 0.3 },
          rotate: isSpinner
            ? { duration: 18, repeat: Infinity, ease: "linear" }
            : { duration: duration * 1.3, repeat: Infinity, ease: "easeInOut" },
        }}
        className="drop-shadow-[0_0_14px_rgba(139,92,246,0.25)]"
      >
        <Icon
          style={{ color, "--icon-size": `${size}px` }}
          className="h-[calc(var(--icon-size)*0.7)] w-[calc(var(--icon-size)*0.7)] sm:h-[var(--icon-size)] sm:w-[var(--icon-size)]"
        />
      </motion.div>
    </motion.div>
  );
}

/* Smooth mouse position in the range -1..1, shared by all icons. */
export function useHeroPointer() {
  const pointerX = useSpring(0, { stiffness: 60, damping: 18, mass: 0.6 });
  const pointerY = useSpring(0, { stiffness: 60, damping: 18, mass: 0.6 });

  const handlePointerMove = (event) => {
    const rect = event.currentTarget.getBoundingClientRect();
    pointerX.set(((event.clientX - rect.left) / rect.width - 0.5) * 2);
    pointerY.set(((event.clientY - rect.top) / rect.height - 0.5) * 2);
  };

  const handlePointerLeave = () => {
    pointerX.set(0);
    pointerY.set(0);
  };

  return { pointerX, pointerY, handlePointerMove, handlePointerLeave };
}

/* =========================================================
   GREETING: "Hello, I'm" + waving hand
========================================================= */

export function AnimatedGreeting() {
  const reduceMotion = useReducedMotion();
  const words = ["Hello,", "I'm"];

  return (
    <span className="inline-flex items-center gap-2">
      {words.map((word, index) => (
        <motion.span
          key={word}
          initial={reduceMotion ? false : { opacity: 0, y: 14, filter: "blur(6px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ duration: 0.5, delay: 0.1 + index * 0.15, ease: "easeOut" }}
          className="inline-block"
        >
          {word}
        </motion.span>
      ))}

      <motion.span
        aria-hidden="true"
        initial={reduceMotion ? false : { opacity: 0, scale: 0 }}
        animate={
          reduceMotion
            ? { opacity: 1 }
            : { opacity: 1, scale: 1, rotate: [0, 18, -8, 18, -4, 12, 0] }
        }
        transition={{
          opacity: { duration: 0.3, delay: 0.45 },
          scale: { type: "spring", stiffness: 300, damping: 12, delay: 0.45 },
          rotate: { duration: 1.6, delay: 0.7, repeat: Infinity, repeatDelay: 2.5 },
        }}
        style={{ transformOrigin: "70% 80%" }}
        className="inline-block"
      >
        👋
      </motion.span>
    </span>
  );
}

/* =========================================================
   NAME: letters drop in one by one, then bounce on hover
========================================================= */

export function AnimatedName({ firstName, lastName }) {
  const reduceMotion = useReducedMotion();
  const letters = firstName.split("");
  const lastNameDelay = 0.35 + letters.length * 0.05;

  return (
    <>
      {/* Screen readers read the name once, not letter by letter */}
      <span className="sr-only">{`${firstName} ${lastName}`}</span>

      <span aria-hidden="true" className="inline-block whitespace-nowrap">
        {letters.map((letter, index) => (
          <motion.span
            key={index}
            initial={reduceMotion ? false : { opacity: 0, y: 50, rotateX: -90, filter: "blur(8px)" }}
            animate={{ opacity: 1, y: 0, rotateX: 0, filter: "blur(0px)" }}
            whileHover={reduceMotion ? undefined : { y: -10, color: "#a78bfa", transition: { type: "spring", stiffness: 400, damping: 10 } }}
            transition={{ type: "spring", stiffness: 220, damping: 16, delay: 0.35 + index * 0.05 }}
            className="inline-block cursor-default"
            style={{ transformOrigin: "50% 100%" }}
          >
            {letter}
          </motion.span>
        ))}
      </span>{" "}
      <motion.span
        aria-hidden="true"
        initial={reduceMotion ? false : { opacity: 0, scale: 0.6, filter: "blur(10px)" }}
        animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
        whileHover={reduceMotion ? undefined : { scale: 1.06, rotate: -2 }}
        transition={{ type: "spring", stiffness: 180, damping: 14, delay: lastNameDelay }}
        className="relative inline-block cursor-default"
      >
        <span className="hero-gradient-text">{lastName}</span>

        {/* Underline that draws itself after the name appears */}
        <motion.span
          initial={reduceMotion ? false : { scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.7, delay: lastNameDelay + 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="absolute -bottom-1 left-0 h-[4px] w-full origin-left rounded-full bg-gradient-to-r from-purple-500 via-blue-500 to-purple-500 sm:h-[5px]"
        />
      </motion.span>
    </>
  );
}

/* =========================================================
   TYPEWRITER (types, pauses, deletes, next word)
========================================================= */

export function Typewriter({
  words,
  typingSpeed = 85,
  deletingSpeed = 45,
  pause = 1600,
  className = "",
}) {
  const reduceMotion = useReducedMotion();
  const [wordIndex, setWordIndex] = useState(0);
  const [text, setText] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (reduceMotion) return undefined;

    const word = words[wordIndex % words.length];
    let delay = deleting ? deletingSpeed : typingSpeed;

    if (!deleting && text === word) delay = pause;
    if (deleting && text === "") delay = 350;

    const timer = setTimeout(() => {
      if (!deleting && text === word) {
        setDeleting(true);
      } else if (deleting && text === "") {
        setDeleting(false);
        setWordIndex((current) => (current + 1) % words.length);
      } else {
        setText(word.slice(0, text.length + (deleting ? -1 : 1)));
      }
    }, delay);

    return () => clearTimeout(timer);
  }, [text, deleting, wordIndex, words, typingSpeed, deletingSpeed, pause, reduceMotion]);

  // Reduced motion: just show the first word, no typing.
  const shown = reduceMotion ? words[0] : text;

  return (
    <span className={className}>
      {/* Screen readers get the full list once instead of every keystroke */}
      <span className="sr-only">{words.join(", ")}</span>
      <span aria-hidden="true" className="hero-gradient-text">
        {shown}
      </span>
      <span
        aria-hidden="true"
        className="typewriter-cursor ml-1 inline-block h-[0.95em] w-[3px] translate-y-[0.12em] rounded-full bg-purple-400"
      />
    </span>
  );
}
