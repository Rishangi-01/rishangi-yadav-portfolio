"use client";

import { motion, useReducedMotion } from "motion/react";
import { ArrowUp } from "lucide-react";
import { FaEnvelope, FaGithub, FaLinkedin, FaWhatsapp } from "react-icons/fa";
import Logo from "./Logo";

const links = ["Home", "About", "Experience", "Projects", "Services", "Contact"];

const socials = [
  { icon: FaGithub, href: "https://github.com/Rishangi-01/", label: "GitHub" },
  { icon: FaLinkedin, href: "https://www.linkedin.com/in/rishangi-yadav-webdeveloper/", label: "LinkedIn" },
  { icon: FaEnvelope, href: "mailto:rishangiyadav007@gmail.com", label: "Email" },
  { icon: FaWhatsapp, href: "https://wa.me/9115203477", label: "WhatsApp" },
];

const EASE = [0.22, 1, 0.36, 1];

export default function Footer() {
  const reduceMotion = useReducedMotion();

  const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  return (
    <footer className="relative overflow-hidden px-5 pb-8 pt-14 sm:px-8">
      {/* Animated gradient line on top */}
      <div className="absolute inset-x-0 top-0 h-px overflow-hidden bg-[var(--primary)]/15">
        <motion.div
          animate={reduceMotion ? undefined : { x: ["-100%", "100%"] }}
          transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
          className="h-full w-1/2 bg-gradient-to-r from-transparent via-purple-500 to-transparent"
        />
      </div>

      <div aria-hidden="true" className="pointer-events-none absolute -bottom-32 left-1/2 h-64 w-[600px] -translate-x-1/2 rounded-full bg-purple-600/10 blur-[100px]" />

      <motion.div
        initial={reduceMotion ? false : "hidden"}
        whileInView="show"
        viewport={{ once: true, amount: 0.3 }}
        variants={{ show: { transition: { staggerChildren: 0.1 } } }}
        className="relative mx-auto flex max-w-6xl flex-col items-center gap-7 text-center"
      >
        <motion.button
          variants={{ hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE } } }}
          onClick={() => scrollTo("home")}
          aria-label="Back to home"
        >
          <Logo textClassName="text-current" />
        </motion.button>

        <motion.nav
          variants={{ hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE } } }}
          className="flex flex-wrap justify-center gap-x-6 gap-y-3"
        >
          {links.map((link) => (
            <button
              key={link}
              onClick={() => scrollTo(link.toLowerCase())}
              className="group relative text-sm text-[var(--muted)] transition-colors hover:text-purple-400"
            >
              {link}
              <span className="absolute -bottom-1 left-0 h-px w-0 bg-gradient-to-r from-purple-500 to-blue-500 transition-all duration-300 group-hover:w-full" />
            </button>
          ))}
        </motion.nav>

        <motion.div
          variants={{ hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE } } }}
          className="flex gap-3"
        >
          {socials.map(({ icon: Icon, href, label }) => (
            <motion.a
              key={label}
              href={href}
              aria-label={label}
              target={href.startsWith("http") ? "_blank" : undefined}
              rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
              whileHover={reduceMotion ? undefined : { y: -4, rotate: 6 }}
              whileTap={{ scale: 0.9 }}
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--primary)]/25 bg-[var(--primary)]/[0.06] text-slate-400 transition-colors hover:border-purple-500/60 hover:text-purple-300"
            >
              <Icon size={17} />
            </motion.a>
          ))}
        </motion.div>

        <motion.div
          variants={{ hidden: { opacity: 0 }, show: { opacity: 1, transition: { duration: 0.6 } } }}
          className="flex w-full flex-col items-center justify-between gap-4 border-t border-[var(--primary)]/15 pt-6 text-sm text-slate-500 sm:flex-row"
        >
          <p>
            © {new Date().getFullYear()} Rishangi Yadav. Built with <span className="text-purple-400">♥</span> &amp; MERN.
          </p>

          <motion.button
            onClick={() => scrollTo("home")}
            whileHover={reduceMotion ? undefined : { y: -3 }}
            whileTap={{ scale: 0.92 }}
            className="group flex items-center gap-2 rounded-full border border-[var(--primary)]/30 px-4 py-2 text-xs font-semibold text-[var(--muted)] transition-colors hover:border-purple-500 hover:text-purple-400"
          >
            Back to top
            <ArrowUp size={14} className="transition-transform duration-300 group-hover:-translate-y-0.5" />
          </motion.button>
        </motion.div>
      </motion.div>
    </footer>
  );
}
