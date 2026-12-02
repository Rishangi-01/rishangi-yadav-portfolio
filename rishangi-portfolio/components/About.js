"use client";

import { useEffect, useRef, useState } from "react";
import { animate, motion, useInView, useReducedMotion } from "motion/react";

import { FaArrowRight, FaBox, FaDatabase, FaFigma, FaGithub, FaGlobe, FaPalette, FaServer, FaStar, FaTrophy, FaWrench } from "react-icons/fa";
import { IoIosGitBranch, IoIosSend } from "react-icons/io";
import { IoShieldCheckmark } from "react-icons/io5";
import { LuBraces, LuBriefcaseBusiness, LuFileCode2 } from "react-icons/lu";
import { MdOutlineQrCode2 } from "react-icons/md";

const stats = [
  {
    icon: LuBriefcaseBusiness,
    value: "2+",
    label: "Years Experience",
  },
  {
    icon: FaTrophy,
    value: "10+",
    label: "Projects Completed",
  },
  {
    icon: FaStar,
    value: "MERN",
    label: "Stack Developer",
  },
];

const skillGroups = [
  {
    title: "Frontend",
    icon: MdOutlineQrCode2,
    iconBg: "bg-blue-500/15",
    iconColor: "text-blue-400",
    skills: [
      { name: "React.js", icon: LuBraces, color: "text-cyan-400" },
      { name: "JavaScript", icon: LuFileCode2, color: "text-yellow-400" },
      { name: "HTML5", icon: FaGlobe, color: "text-orange-500" },
      { name: "CSS3", icon: FaPalette, color: "text-blue-500" },
      { name: "Tailwind CSS", icon: MdOutlineQrCode2, color: "text-cyan-400" },
      { name: "Bootstrap", icon: FaBox, color: "text-purple-500" },
    ],
  },
  {
    title: "Backend",
    icon: FaServer,
    iconBg: "bg-emerald-500/15",
    iconColor: "text-emerald-400",
    skills: [
      { name: "Node.js", icon: FaServer, color: "text-green-500" },
      { name: "Express.js", icon: FaServer, color: "text-gray-300" },
      { name: "REST API", icon: FaGlobe, color: "text-gray-300" },
      { name: "JWT Authentication", icon: IoShieldCheckmark, color: "text-gray-300" },
    ],
  },
  {
    title: "Database",
    icon: FaDatabase,
    iconBg: "bg-indigo-500/15",
    iconColor: "text-indigo-400",
    skills: [
      { name: "MongoDB", icon: FaDatabase, color: "text-green-500" },
      { name: "MySQL", icon: FaDatabase, color: "text-cyan-400" },
    ],
  },
  {
    title: "Tools",
    icon: FaWrench,
    iconBg: "bg-purple-500/15",
    iconColor: "text-purple-400",
    skills: [
      { name: "Git", icon: IoIosGitBranch, color: "text-red-400" },
      { name: "GitHub", icon: FaGithub, color: "text-white" },
      { name: "VS Code", icon: MdOutlineQrCode2, color: "text-blue-400" },
      { name: "Postman", icon: IoIosSend, color: "text-orange-400" },
      { name: "Figma", icon: FaFigma, color: "text-pink-400" },
    ],
  },
];

const EASE = [0.22, 1, 0.36, 1];

const fadeUp = {
  hidden: { opacity: 0, y: 30, filter: "blur(6px)" },
  show: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 0.7, ease: EASE } },
};

/* Counts "10+" up from 0 when it scrolls into view; non-numbers ("MERN") are shown as-is. */
function CountUp({ value }) {
  const match = /^(\d+)(.*)$/.exec(value);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const reduceMotion = useReducedMotion();
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!match || !inView || reduceMotion) return undefined;
    const controls = animate(0, Number(match[1]), {
      duration: 1.4,
      ease: "easeOut",
      onUpdate: (latest) => setCount(Math.round(latest)),
    });
    return () => controls.stop();
  }, [inView, reduceMotion]); // eslint-disable-line react-hooks/exhaustive-deps

  if (!match) return <span ref={ref}>{value}</span>;

  return (
    <span ref={ref}>
      {reduceMotion ? match[1] : count}
      {match[2]}
    </span>
  );
}

const traits = ["Problem Solver", "Clean Code", "Fast Learner", "Team Player"];

const CODE_GLYPHS = [
  { text: "</>", top: "12%", left: "46%", size: "text-2xl", duration: 9, mobile: true },
  { text: "{ }", top: "70%", left: "4%", size: "text-3xl", duration: 11 },
  { text: "=>", top: "30%", left: "92%", size: "text-xl", duration: 8, mobile: true },
  { text: "[ ]", top: "88%", left: "52%", size: "text-2xl", duration: 10 },
  { text: "( )", top: "6%", left: "8%", size: "text-xl", duration: 12 },
  { text: "&&", top: "55%", left: "48%", size: "text-lg", duration: 9.5 },
];

/* Decorative animated background: grid, drifting glows, watermark, floating code symbols */
function AboutBackground({ reduceMotion }) {
  const drift = (values, duration) =>
    reduceMotion ? {} : { animate: values, transition: { duration, repeat: Infinity, ease: "easeInOut" } };

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      <div className="about-grid absolute inset-0" />

      <motion.div
        {...drift({ x: [0, 70, 0], y: [0, 50, 0], scale: [1, 1.15, 1] }, 16)}
        className="absolute -left-32 top-0 h-[420px] w-[420px] rounded-full bg-purple-600/20 blur-[120px]"
      />
      <motion.div
        {...drift({ x: [0, -60, 0], y: [0, -40, 0], scale: [1, 1.2, 1] }, 18)}
        className="absolute -right-32 top-1/3 h-[460px] w-[460px] rounded-full bg-blue-600/15 blur-[130px]"
      />
      <motion.div
        {...drift({ opacity: [0.4, 0.8, 0.4], scale: [1, 1.1, 1] }, 10)}
        className="absolute bottom-0 left-1/3 h-72 w-72 rounded-full bg-pink-500/10 blur-[110px]"
      />

      {/* Big outlined watermark */}
      <motion.span
        initial={reduceMotion ? false : { opacity: 0, x: 80 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1.2, ease: EASE }}
        className="about-watermark absolute -right-4 top-4 select-none text-[26vw] font-black leading-none tracking-tighter lg:text-[13vw]"
      >
        ABOUT
      </motion.span>

      {CODE_GLYPHS.map((glyph, index) => (
        <motion.span
          key={glyph.text}
          {...drift({ y: [0, -22, 0], rotate: [0, index % 2 ? 10 : -10, 0] }, glyph.duration)}
          style={{ top: glyph.top, left: glyph.left }}
          className={`absolute font-mono font-bold text-purple-400/25 ${glyph.size} ${glyph.mobile ? "block" : "hidden md:block"}`}
        >
          {glyph.text}
        </motion.span>
      ))}
    </div>
  );
}

export default function About() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="about"
      className="relative overflow-hidden  px-4 py-16 sm:px-6 lg:px-8 lg:py-20"
    >
      <AboutBackground reduceMotion={reduceMotion} />

      <div className="relative mx-auto max-w-8xl lg:px-8">
        <div className="grid grid-cols-1 gap-14 lg:gap-16">

          {/* ===== 2 columns: text left | image + stats right ===== */}
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-16">

            {/* LEFT: text */}
            <motion.div
              initial={reduceMotion ? false : "hidden"}
              whileInView="show"
              viewport={{ once: true, amount: 0.3 }}
              variants={{ show: { transition: { staggerChildren: 0.12 } } }}
            >
              <motion.p
                variants={fadeUp}
                className="mb-4 inline-flex items-center gap-2 rounded-full border border-[var(--primary)]/40 bg-[var(--primary)]/10 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.18em] text-[var(--primary-light)]"
              >
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-purple-400 opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-purple-500" />
                </span>
                About Me
              </motion.p>

              <motion.h2
                variants={fadeUp}
                className="mb-5 text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl"
              >
                Who <span className="hero-gradient-text">I Am</span>
              </motion.h2>

              <motion.span
                variants={{ hidden: { scaleX: 0 }, show: { scaleX: 1, transition: { duration: 0.7, ease: EASE } } }}
                className="mb-6 block h-1 w-20 origin-left rounded-full bg-gradient-to-r from-purple-500 to-blue-500"
              />

              <motion.p
                variants={fadeUp}
                className="max-w-xl text-[15px] leading-7 text-[var(--muted)] sm:text-base sm:leading-8"
              >
                I&apos;m a passionate <span className="font-semibold text-[var(--primary-light)]">MERN Stack developer</span> with <span className="font-semibold text-[var(--primary-light)]">2+ years</span> of experience creating modern, scalable, and user-friendly web applications. I love solving problems, learning new technologies, and creating products that make an impact.
              </motion.p>

              <motion.ul
                variants={{ show: { transition: { staggerChildren: 0.08 } } }}
                className="mt-6 flex flex-wrap gap-2.5"
              >
                {traits.map((trait) => (
                  <motion.li
                    key={trait}
                    variants={{
                      hidden: { opacity: 0, scale: 0.6, y: 10 },
                      show: { opacity: 1, scale: 1, y: 0, transition: { type: "spring", stiffness: 260, damping: 16 } },
                    }}
                    whileHover={reduceMotion ? undefined : { y: -3, scale: 1.05 }}
                    className="cursor-default rounded-full border border-[var(--primary)]/25 bg-[var(--primary)]/[0.06] px-3.5 py-1.5 text-xs font-medium backdrop-blur-sm transition-colors hover:border-[var(--primary)]/60 hover:text-[var(--primary-light)] sm:text-sm"
                  >
                    ✦ {trait}
                  </motion.li>
                ))}
              </motion.ul>

              <motion.a
                variants={fadeUp}
                href="#experience"
                whileHover={reduceMotion ? undefined : { y: -3 }}
                whileTap={{ scale: 0.96 }}
                className="group mt-8 inline-flex items-center gap-3 rounded-full border border-[var(--primary)] px-6 py-2.5 text-sm font-semibold transition-colors duration-300 hover:bg-[var(--primary)] hover:text-white hover:shadow-[0_0_25px_rgba(139,92,246,0.35)]"
              >
                View My Work
                <FaArrowRight
                  size={17}
                  className="transition-transform duration-300 group-hover:translate-x-1"
                />
              </motion.a>
            </motion.div>

            {/* RIGHT: image on top, stats below */}
            <div className="flex flex-col items-center">
              <motion.div
                initial={reduceMotion ? false : { opacity: 0, scale: 0.85, rotate: -4 }}
                whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ type: "spring", stiffness: 120, damping: 16 }}
                className="relative w-full max-w-[340px] sm:max-w-[380px]"
              >
                {/* Glow + rotating gradient ring */}
                <div className="absolute -inset-3 rounded-[28px] bg-[var(--primary)]/20 blur-2xl" />
                <div aria-hidden="true" className="absolute -inset-[3px] overflow-hidden rounded-[27px]">
                  <motion.div
                    animate={reduceMotion ? undefined : { rotate: 360 }}
                    transition={{ duration: 6, repeat: Infinity, ease: "linear" }}
                    className="absolute -inset-1/2 bg-[conic-gradient(from_0deg,transparent_0deg,#8b5cf6_90deg,#3b82f6_180deg,transparent_270deg)]"
                  />
                </div>

                <motion.div
                  animate={reduceMotion ? undefined : { y: [0, -10, 0] }}
                  transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                  className="relative overflow-hidden rounded-3xl border border-[var(--border)] bg-[var(--card)] shadow-2xl"
                >
                  <img
                    src="/images/profile.png"
                    alt="Rishangi Yadav"
                    width={500}
                    height={500}
                    className="aspect-square w-full object-cover transition duration-700 hover:scale-105"
                  />
                </motion.div>

                {/* Floating badges */}
                <motion.div
                  initial={reduceMotion ? false : { opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.5, type: "spring", stiffness: 140, damping: 14 }}
                  className="absolute -left-3 bottom-8 sm:-left-8"
                >
                  <motion.div
                    animate={reduceMotion ? undefined : { y: [0, -8, 0] }}
                    transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut" }}
                    className="flex items-center gap-2 rounded-xl border border-white/10 bg-[#0b1120]/90 px-3.5 py-2 text-xs font-semibold text-white shadow-xl backdrop-blur-md sm:text-sm"
                  >
                    <span className="relative flex h-2.5 w-2.5">
                      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                      <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-500" />
                    </span>
                    Open to work
                  </motion.div>
                </motion.div>

                <motion.div
                  initial={reduceMotion ? false : { opacity: 0, x: 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.7, type: "spring", stiffness: 140, damping: 14 }}
                  className="absolute -right-3 top-8 sm:-right-8"
                >
                  <motion.div
                    animate={reduceMotion ? undefined : { y: [0, 8, 0] }}
                    transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                    className="flex items-center gap-2 rounded-xl border border-white/10 bg-[#0b1120]/90 px-3.5 py-2 font-mono text-xs font-bold text-[var(--primary-light)] shadow-xl backdrop-blur-md sm:text-sm"
                  >
                    &lt;/&gt; MERN
                  </motion.div>
                </motion.div>
              </motion.div>

              {/* Stats under the image */}
              <motion.div
                initial={reduceMotion ? false : "hidden"}
                whileInView="show"
                viewport={{ once: true, amount: 0.4 }}
                variants={{ show: { transition: { staggerChildren: 0.12, delayChildren: 0.25 } } }}
                className="mt-8 grid w-full max-w-[520px] grid-cols-3 gap-3 sm:gap-4"
              >
                {stats.map((stat) => {
                  const Icon = stat.icon;

                  return (
                    <motion.div
                      key={stat.label}
                      variants={{
                        hidden: { opacity: 0, y: 30, scale: 0.9 },
                        show: { opacity: 1, y: 0, scale: 1, transition: { type: "spring", stiffness: 160, damping: 14 } },
                      }}
                      whileHover={reduceMotion ? undefined : { y: -6 }}
                      className="group relative flex flex-col items-center overflow-hidden rounded-2xl border border-[var(--border-light)] bg-[var(--primary)]/[0.04] px-2 py-4 text-center backdrop-blur-sm transition-colors duration-300 hover:border-[var(--primary)]/60 hover:shadow-[0_10px_35px_rgba(139,92,246,0.15)] sm:px-4 sm:py-5"
                    >
                      <div className="mb-2 flex h-10 w-10 items-center justify-center rounded-full border border-[var(--primary)]/60 bg-[var(--primary)]/5 text-[var(--primary-light)] transition-transform duration-300 group-hover:rotate-12 group-hover:scale-110 sm:h-12 sm:w-12">
                        <Icon size={20} />
                      </div>

                      <h3 className="text-lg font-bold sm:text-2xl">
                        <CountUp value={stat.value} />
                      </h3>
                      <p className="text-[11px] leading-4 text-[var(--muted)] sm:text-sm">
                        {stat.label}
                      </p>
                    </motion.div>
                  );
                })}
              </motion.div>
            </div>
          </div>

          <div id="skills" className="scroll-mt-24 border-t border-[var(--border)] pt-14 lg:pt-16">
            <motion.div
              initial={reduceMotion ? false : "hidden"}
              whileInView="show"
              viewport={{ once: true, amount: 0.5 }}
              variants={{ show: { transition: { staggerChildren: 0.1 } } }}
              className="mb-7"
            >
              <motion.p variants={fadeUp} className="mb-2 text-sm font-bold uppercase tracking-[0.16em] text-[var(--primary-light)]">
                My Skills
              </motion.p>

              <motion.h2 variants={fadeUp} className="text-3xl font-bold tracking-tight sm:text-4xl">
                Tech <span className="hero-gradient-text">Stack</span>
              </motion.h2>
            </motion.div>

            <motion.div
              initial={reduceMotion ? false : "hidden"}
              whileInView="show"
              viewport={{ once: true, amount: 0.2 }}
              variants={{ show: { transition: { staggerChildren: 0.12 } } }}
              className="grid grid-cols-2 gap-4 lg:grid-cols-4"
            >
              {skillGroups.map((group) => {
                const GroupIcon = group.icon;

                return (
                  <motion.div
                    key={group.title}
                    variants={{
                      hidden: { opacity: 0, y: 40, scale: 0.95 },
                      show: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.6, ease: EASE } },
                    }}
                    whileHover={reduceMotion ? undefined : { y: -6 }}
                    className="skill-card group relative overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--primary)]/[0.04] px-5 py-5 backdrop-blur-sm transition-[border-color,box-shadow] duration-500 [animation:none] hover:border-[var(--primary)]/60 hover:shadow-[0_15px_40px_rgba(139,92,246,0.12)]"
                  >
                    <div className="pointer-events-none absolute -right-10 -top-10 h-24 w-24 rounded-full bg-[var(--primary)]/10 blur-3xl transition-all duration-500 group-hover:bg-[var(--primary)]/20" />

                    <div className="relative mb-3 flex items-center gap-3">
                      <div
                        className={`flex h-8 w-8 items-center justify-center rounded-lg ${group.iconBg} ${group.iconColor}`}
                      >
                        <GroupIcon size={19} />
                      </div>

                      <h4 className="font-semibold">{group.title}</h4>
                    </div>

                    <div className="relative space-y-2">
                      {group.skills.map((skill) => {
                        const SkillIcon = skill.icon;

                        return (
                          <div
                            key={skill.name}
                            className="flex items-center gap-3 text-sm transition-all duration-300 hover:translate-x-1"
                          >
                            <SkillIcon
                              size={18}
                              className={`shrink-0 ${skill.color}`}
                            />

                            <span>{skill.name}</span>
                          </div>
                        );
                      })}
                    </div>
                  </motion.div>
                );
              })}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}