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

export default function About() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="about"
      className="relative overflow-hidden  px-4 py-16 sm:px-6 lg:px-8 lg:py-20"
    >
      <div className="pointer-events-none absolute -left-40 top-20 h-80 w-80 rounded-full bg-[var(--primary)]/10 blur-[120px]" />

      <div className="pointer-events-none absolute -right-40 bottom-0 h-96 w-96 rounded-full bg-[var(--primary-light)]/10 blur-[130px]" />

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
                className="mb-3 text-sm font-bold uppercase tracking-[0.16em] text-[var(--primary-light)]"
              >
                About Me
              </motion.p>

              <motion.h2
                variants={fadeUp}
                className="mb-5 text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl"
              >
                Who I Am
              </motion.h2>

              <motion.span
                variants={{ hidden: { scaleX: 0 }, show: { scaleX: 1, transition: { duration: 0.7, ease: EASE } } }}
                className="mb-6 block h-1 w-20 origin-left rounded-full bg-gradient-to-r from-purple-500 to-blue-500"
              />

              <motion.p
                variants={fadeUp}
                className="max-w-xl text-[15px] leading-7 text-[var(--muted)] sm:text-base sm:leading-8"
              >
                I&apos;m a passionate MERN Stack developer with 2+ years of experience creating modern, scalable, and user-friendly web applications. I love solving problems, learning new technologies, and creating products that make an impact.
              </motion.p>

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
                      className="group relative flex flex-col items-center overflow-hidden rounded-2xl border border-[var(--border-light)] px-2 py-4 text-center backdrop-blur-sm transition-colors duration-300 hover:border-[var(--primary)]/60 hover:shadow-[0_10px_35px_rgba(139,92,246,0.15)] sm:px-4 sm:py-5"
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

          <div id="skills" className="animate-skills scroll-mt-24 border-t border-[var(--border)] pt-14 lg:pt-16">
            <div className="mb-7">
              <p className="mb-2 text-sm font-bold uppercase tracking-[0.16em] text-[var(--primary-light)]">
                My Skills
              </p>

              <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
                Tech Stack
              </h2>
            </div>

            <div className="grid lg:grid-cols-4 grid-cols-2 gap-4">
              {skillGroups.map((group, groupIndex) => {
                const GroupIcon = group.icon;

                return (
                  <div
                    key={group.title}
                    className="skill-card group relative overflow-hidden rounded-xl border border-[var(--border)] py-5 px-5 backdrop-blur-sm transition-all duration-500 hover:-translate-y-1.5 hover:border-[var(--primary)]/60 hover:shadow-[0_15px_40px_rgba(139,92,246,0.12)]"
                    style={{
                      animationDelay: `${groupIndex * 100}ms`,
                    }}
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
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}