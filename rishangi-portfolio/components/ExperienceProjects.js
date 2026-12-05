"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { CometCard } from "@/components/ui/comet-card";

import {
    ExternalLink,
    MapPin,
} from "lucide-react";

import { motion } from "motion/react";
import { FaArrowRight, FaGithub } from "react-icons/fa";
import { OverlayScrollbarsComponent } from "overlayscrollbars-react";
import "overlayscrollbars/overlayscrollbars.css";
import { experiences as experienceData, projects as projectData } from "@/lib/portfolioData";
import { SectionBackground, SectionTitle } from "@/components/SectionDecor";

/* =========================================================
   EXPERIENCE DATA
========================================================= */

function formatExperienceDate(value) {
    if (!value) return "";

    const monthDate = value.match(/^(\d{4})-(\d{2})$/);
    if (!monthDate) return value;

    return new Intl.DateTimeFormat("en-US", {
        month: "long",
        year: "numeric",
        timeZone: "UTC",
    }).format(new Date(`${value}-01T00:00:00.000Z`));
}

function mapExperience(experience) {
    const startDate = formatExperienceDate(experience.startDate);
    const endDate = experience.current ? "Present" : formatExperienceDate(experience.endDate);

    return {
        ...experience,
        year: [startDate, endDate].filter(Boolean).join(" – "),
        logo: experience.logo,
        href: experience.companyUrl || "",
        points: Array.isArray(experience.points) ? experience.points : [],
    };
}

/* =========================================================
   PROJECT DATA
========================================================= */

const experiences = experienceData.map(mapExperience);

const projects = projectData.map((project) => ({
    ...project,
    image: project.image || "/images/projects/auth-system.jpg",
    tech: project.technologies || [],
    live: project.liveUrl || "#contact",
    github: project.githubUrl || "#contact",
}));

/* =========================================================
   MAIN COMPONENT
========================================================= */

export default function ExperienceProjects() {
    return (
        <section
            id="experience"
            className="relative overflow-hidden py-16 sm:py-20 lg:py-8"
        >
            <SectionBackground watermark="WORK" />

            <div className="relative mx-auto max-w-[1500px] px-5 sm:px-8 lg:px-10">
                <div className="grid grid-cols-1 gap-14 lg:gap-16">

                    {/* =================================================
              EXPERIENCE
          ================================================= */}

                    <ExperienceColumn experiences={experiences} />

                    {/* =================================================
              PROJECTS
          ================================================= */}

                    <ProjectsColumn projects={projects} />
                </div>
            </div>
        </section>
    );
}

/* =========================================================
   EXPERIENCE COLUMN
========================================================= */

function ExperienceColumn({ experiences }) {
    return (
        <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{
                duration: 0.7,
                ease: [0.22, 1, 0.36, 1],
            }}
            className="relative min-w-0"
        >
            {/* Section heading */}
            <SectionTitle eyebrow="My Journey" title="Work Experience" highlight="Experience" />

            {/* FIXED HEIGHT EXPERIENCE AREA */}
            <OverlayScrollbarsComponent
                options={{
                    scrollbars: {
                        theme: "os-theme-custom",
                        autoHide: "leave",
                        autoHideDelay: 800,
                    },
                    overflow: {
                        x: "hidden",
                        y: "scroll",
                    },
                }}
                defer
                className="experience-scroll-area max-h-[600px] pr-5"
            >
                {/* Timeline */}
                <div className="relative ml-1 pb-8">
                    {/* Timeline line */}
                    <div className="absolute left-[24px] top-3 bottom-3 w-[2px] overflow-hidden">
                        <motion.div
                            initial={{ height: 0 }}
                            whileInView={{ height: "100%" }}
                            viewport={{ once: true }}
                            transition={{
                                duration: 1.8,
                                ease: "easeOut",
                            }}
                            className="h-full w-full bg-gradient-to-b from-purple-400 via-purple-500 to-purple-700"
                        />
                    </div>

                    {/* Experience Items */}
                    <div className="space-y-12">
                        {experiences.length === 0 ? (
                            <p className="pl-9 text-sm text-[var(--muted)]">Experience details will be added soon.</p>
                        ) : experiences.map((experience, index) => (
                            <ExperienceItem
                                key={`${experience.company}-${experience.year}`}
                                experience={experience}
                                index={index}
                            />
                        ))}
                    </div>
                </div>
            </OverlayScrollbarsComponent>
        </motion.div>
    );
}

/* =========================================================
   EXPERIENCE ITEM
========================================================= */

function ExperienceItem({ experience, index }) {
    return (
        <motion.div
            initial={{
                opacity: 0,
                x: -30,
            }}
            whileInView={{
                opacity: 1,
                x: 0,
            }}
            viewport={{
                once: true,
                amount: 0.25,
            }}
            transition={{
                duration: 0.6,
                delay: index * 0.08,
                ease: [0.22, 1, 0.36, 1],
            }}
            className="relative pl-9"
        >
            {/* Timeline Dot */}
            <motion.div
                initial={{
                    scale: 0,
                    opacity: 0,
                }}
                whileInView={{
                    scale: 1,
                    opacity: 1,
                }}
                viewport={{
                    once: true,
                    amount: 0.3,
                }}
                transition={{
                    type: "spring",
                    stiffness: 220,
                    damping: 14,
                    delay: index * 0.08,
                }}
                className="
          absolute
          left-0
          top-1.5
          z-10
          flex
          h-[50px]
          w-[50px]
          items-center
          justify-center
          rounded-full
          border-2
          border-purple-400
          bg-[var(--background)]
          shadow-[0_0_18px_rgba(168,85,247,0.7)]
        "
            >
                {/* <motion.span
                    animate={{
                        scale: [1, 1.35, 1],
                        opacity: [1, 0.7, 1],
                    }}
                    transition={{
                        duration: 2,
                        repeat: Infinity,
                        ease: "easeInOut",
                        delay: index * 0.3,
                    }}
                    className="h-2 w-2 rounded-full bg-purple-400"
                /> */}
                {experience.logo ? (
                    <img src={experience.logo} alt={`${experience.company} logo`} className="img-fluid" />
                ) : (
                    <span className="text-sm font-bold text-purple-300">{experience.company?.charAt(0) || "E"}</span>
                )}
            </motion.div>

            {/* Card */}
            <motion.div
                whileHover={{ y: -4 }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
                className="ml-[24px] rounded-2xl border border-[var(--primary)]/20 bg-[var(--primary)]/[0.04] p-5 backdrop-blur-sm transition-[border-color,box-shadow] duration-300 hover:border-purple-500/50 hover:shadow-[0_15px_40px_rgba(139,92,246,0.15)] sm:p-6"
            >
                <p className="mb-2 text-base font-semibold text-[var(--primary-light)]">
                    {experience.year}
                </p>

                {/* Role + Company */}
                <div className="mb-1 flex flex-wrap items-center gap-x-3 gap-y-1">
                    <h3 className="text-lg font-bold">
                        {experience.role}
                    </h3>

                    <span className="hidden text-[var(--muted)] sm:inline">
                        |
                    </span>

                    {experience.href ? (
                        <a href={experience.href} target="_blank" rel="noopener noreferrer" className="text-sm font-semibold hover:text-[var(--primary-light)]">
                            {experience.company}
                        </a>
                    ) : (
                        <span className="text-sm font-semibold">{experience.company}</span>
                    )}
                    {experience.current && <span className="text-sm font-semibold">(Current)</span>}
                </div>

                {/* Location */}
                {experience.location && (
                    <div className="mb-5 flex items-center gap-1.5 text-sm text-[var(--muted)]">
                        <MapPin size={14} />
                        <span>{experience.location}</span>
                    </div>
                )}

                {/* Responsibilities */}
                <ul className="space-y-2.5">
                    {experience.points.map((point, pointIndex) => (
                        <motion.li
                            key={point}
                            initial={{
                                opacity: 0,
                                x: -10,
                            }}
                            whileInView={{
                                opacity: 1,
                                x: 0,
                            }}
                            viewport={{
                                once: true,
                                amount: 0.3,
                            }}
                            transition={{
                                duration: 0.4,
                                delay: pointIndex * 0.07,
                            }}
                            className="
              flex
              items-start
              gap-3
              text-sm
              leading-6
              text-[var(--muted)]
              sm:text-[15px]
            "
                        >
                            {/* Bullet */}
                            <motion.span
                                initial={{ scale: 0 }}
                                whileInView={{ scale: 1 }}
                                viewport={{ once: true }}
                                transition={{
                                    type: "spring",
                                    stiffness: 300,
                                    damping: 15,
                                }}
                                className="
                mt-[9px]
                h-1.5
                w-1.5
                shrink-0
                rounded-full
                bg-purple-400
                shadow-[0_0_8px_rgba(168,85,247,0.8)]
              "
                            />

                            <span>{point}</span>
                        </motion.li>
                    ))}
                </ul>
            </motion.div>
        </motion.div>
    );
}

/* =========================================================
   PROJECTS COLUMN
========================================================= */

function ProjectsColumn({ projects }) {
    return (
        <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{
                duration: 0.7,
                ease: [0.22, 1, 0.36, 1],
            }}
            id="projects"
            className="scroll-mt-24 pt-14 lg:pt-16"
        >
            {/* Heading */}

            <div className="mb-8 flex items-end justify-between gap-4">
                <SectionTitle eyebrow="Featured Projects" title="My Projects Work" highlight="Projects" className="!mb-0" />

                {/* <Link
                    href="/projects"
                    className="group hidden items-center gap-2 text-sm font-semibold text-[var(--primary-light)] transition-colors hover sm:flex"
                >
                    View All

                    <FaArrowRight
                        size={17}
                        className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                    />
                </Link> */}
            </div>

            {/* Projects */}

            <OverlayScrollbarsComponent
                options={{
                    scrollbars: {
                        theme: "os-theme-custom",
                        autoHide: "leave",
                        autoHideDelay: 800,
                    },
                    overflow: {
                        x: "scroll",
                        y: "scroll",
                    },
                }}
                defer
                className="experience-scroll-area max-h-[680px] px-4 py-8 sm:px-6"
            >

                <div className="grid auto-rows-fr grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                    {projects.map((project, index) => (
                        <ProjectCard
                            key={project.title}
                            project={project}
                            index={index}
                        />
                    ))}
                </div>

            </OverlayScrollbarsComponent>

            {/* Mobile view all */}

            <Link
                href="/projects"
                className="mt-7 flex w-fit items-center gap-2 text-sm font-semibold text-[var(--primary-light)] sm:hidden"
            >
                View All
                <FaArrowRight size={17} />
            </Link>
        </motion.div>
    );
}

/* =========================================================
   PROJECT CARD
========================================================= */

function ProjectCard({ project, index }) {
    return (
        <CometCard rotateDepth={8} translateDepth={6} className="h-full [&>div]:h-full">
            <motion.article
                initial={{
                    opacity: 0,
                    y: 35,
                }}
                whileInView={{
                    opacity: 1,
                    y: 0,
                }}
                viewport={{
                    once: true,
                    amount: 0.15,
                }}
                transition={{
                    duration: 0.55,
                    delay: index * 0.08,
                    ease: [0.22, 1, 0.36, 1],
                }}
                whileHover={{
                    y: -7,
                }}
                className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-[var(--border)] p-2 shadow-[0_8px_35px_rgba(0,0,0,0.12)] backdrop-blur-sm transition-colors duration-300 hover:border-purple-500/50"
            >
                {/* Animated glow */}

                <div className="pointer-events-none absolute -inset-px opacity-0 transition-opacity duration-500 group-hover:opacity-100">
                    <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-purple-500/20 via-transparent to-blue-500/20 blur-xl" />
                </div>

                {/* Image */}

                <div className="relative z-10 overflow-hidden rounded-xl border border-[var(--border)] bg-black/10">
                    <div className="relative aspect-[1.85/1] overflow-hidden">
                        <Image
                            src={project.image}
                            alt={project.title}
                            fill
                            unoptimized
                            sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 33vw"
                            className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.06]"
                        />

                        {/* Image overlay */}

                        <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent opacity-50 transition-opacity duration-500 group-hover:opacity-80" />

                        {/* Open icon */}

                        <div className="absolute right-3 top-3 flex h-8 w-8 translate-y-[-5px] items-center justify-center rounded-full border border-white/20 bg-black/40 text-white opacity-0 backdrop-blur-md transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                            <ExternalLink size={14} />
                        </div>
                    </div>
                </div>

                {/* Content */}

                <div className="relative z-10 flex flex-1 flex-col px-2 pb-1 pt-4">
                    <h3 className="text-base font-bold transition-colors duration-300 group-hover:text-[var(--primary-light)]">
                        {project.title}
                    </h3>

                    {/* Description: 2 lines, then Read more */}

                    <div className="min-h-[46px]">
                        {project.description && <ProjectDescription text={project.description} />}
                    </div>

                    {/* Technology */}

                    <div className="mt-2 flex min-h-[36px] flex-wrap items-center gap-x-1.5 gap-y-1">
                        {project.tech.map((tech, techIndex) => (
                            <span
                                key={tech}
                                className="text-[11px] font-medium text-[var(--muted)]"
                            >
                                {tech}
                                {techIndex !== project.tech.length - 1 && (
                                    <span className="ml-1.5 text-[var(--border)]">•</span>
                                )}
                            </span>
                        ))}
                    </div>

                    {/* Buttons */}

                    <div className="mt-auto flex gap-2 pt-4">
                        <ProjectButton
                            href={project.live}
                            icon={<ExternalLink size={14} />}
                            primary
                        >
                            <span className="text-nowrap">Live Demo</span>
                        </ProjectButton>

                        <ProjectButton
                            href={project.github}
                            icon={<FaGithub size={15} />}
                        >
                            GitHub
                        </ProjectButton>
                    </div>
                </div>
            </motion.article>
        </CometCard>
    );
}

/* =========================================================
   PROJECT DESCRIPTION (2 lines + Read more / Read less)
========================================================= */

function ProjectDescription({ text }) {
    const [expanded, setExpanded] = useState(false);
    const [overflows, setOverflows] = useState(false);
    const textRef = useRef(null);

    // Show the toggle only when the text is really longer than 2 lines.
    // Re-checked on resize, since the card width changes with the screen.
    useEffect(() => {
        const element = textRef.current;
        if (!element) return undefined;

        const observer = new ResizeObserver(() => {
            if (!expanded) setOverflows(element.scrollHeight > element.clientHeight + 1);
        });
        observer.observe(element);
        return () => observer.disconnect();
    }, [expanded, text]);

    return (
        <div className="mt-1.5">
            <p
                ref={textRef}
                className={`text-[13px] leading-5 text-[var(--muted)] ${expanded ? "" : "line-clamp-2"}`}
            >
                {text}
            </p>

            {(overflows || expanded) && (
                <button
                    type="button"
                    onClick={() => setExpanded((value) => !value)}
                    aria-expanded={expanded}
                    className="mt-1 text-xs font-semibold text-[var(--primary-light)] transition-colors hover:text-purple-400"
                >
                    {expanded ? "Read less ↑" : "Read more →"}
                </button>
            )}
        </div>
    );
}

/* =========================================================
   PROJECT BUTTON
========================================================= */

function ProjectButton({
    href,
    children,
    icon,
    primary = false,
}) {
    return (
        <Link
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className={[
                "group/button inline-flex h-9 items-center justify-center gap-1 rounded-full px-3 text-xs font-semibold transition-all duration-300",
                primary
                    ? "bg-gradient-to-r from-purple-600 to-violet-500 text-white shadow-[0_0_20px_rgba(124,58,237,0.25)] hover:from-purple-500 hover:to-violet-400 hover:shadow-[0_0_28px_rgba(124,58,237,0.45)]"
                    : "border border-blue-500/60 bg-transparent hover:border-purple-400 hover:bg-purple-500/10",
            ].join(" ")}
        >
            {children}

            <span className="transition-transform duration-300 group-hover/button:translate-x-0.5">
                {icon}
            </span>
        </Link>
    );
}   