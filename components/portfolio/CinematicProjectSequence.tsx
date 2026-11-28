"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { LuArrowDownRight as ArrowDownRight, LuArrowUpRight as ArrowUpRight, LuExternalLink as ExternalLink, LuGithub as Github } from "react-icons/lu";
import type { Project } from "@/types/portfolio";
import { projectImageUrl } from "@/lib/project-images";

function CinematicProjectScene({ project, index, count }: { project: Project; index: number; count: number }) {
  const ref = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 92%", "end 8%"] });
  const image = projectImageUrl(project.image);
  const reverse = index % 2 === 1;
  const enterX = reverse ? "-12vw" : "12vw";
  const copyX = reverse ? "7vw" : "-7vw";
  const cardY = useTransform(scrollYProgress, [0, 0.3, 0.72, 1], reducedMotion ? ["1rem", "0rem", "0rem", "-0.5rem"] : ["16vh", "0vh", "0vh", "-9vh"]);
  const cardOpacity = useTransform(scrollYProgress, [0, 0.2, 0.74, 1], reducedMotion ? [0.45, 1, 1, 0.8] : [0.1, 1, 1, 0.35]);
  const imageX = useTransform(scrollYProgress, [0, 0.6, 1], reducedMotion ? [reverse ? "-1vw" : "1vw", "0vw", "0vw"] : [enterX, "0vw", reverse ? "4vw" : "-4vw"]);
  const imageScale = useTransform(scrollYProgress, [0, 0.65, 1], reducedMotion ? [1.08, 1, 1.04] : [1.35, 1, 1.12]);
  const imageReveal = useTransform(scrollYProgress, [0, 0.35, 0.72, 1], reverse
    ? ["inset(0 0 0 68%)", "inset(0 0 0 16%)", "inset(0)", "inset(0)"]
    : ["inset(0 68% 0 0)", "inset(0 16% 0 0)", "inset(0)", "inset(0)"]);
  const copyXMotion = useTransform(scrollYProgress, [0, 0.45, 1], reducedMotion ? ["0.5rem", "0rem", "0rem"] : [copyX, "0vw", reverse ? "-2vw" : "2vw"]);
  const copyY = useTransform(scrollYProgress, [0, 0.45, 1], reducedMotion ? ["0.7rem", "0rem", "0rem"] : ["8vh", "0vh", "-3vh"]);
  const copyOpacity = useTransform(scrollYProgress, [0, 0.28, 0.72, 1], reducedMotion ? [0.45, 1, 1, 0.82] : [0, 1, 1, 0.55]);
  const lineScale = useTransform(scrollYProgress, [0.12, 0.78], [0, 1]);
  const sweepX = useTransform(scrollYProgress, [0, 1], ["-100%", "180%"]);

  return (
    <motion.article ref={ref} className={`cinematic-project-card${reverse ? " cinematic-project-card--reverse" : ""}${image ? " cinematic-project-card--image" : " cinematic-project-card--brief"}`} style={{ y: cardY, opacity: cardOpacity }}>
      <div className="cinematic-project-card-visual">
        <motion.div className="cinematic-project-card-image" aria-hidden="true" style={{ x: imageX, scale: imageScale, clipPath: image ? imageReveal : undefined }}>
          {image ? <Image src={image} alt="" fill priority={index === 0} sizes="(max-width: 800px) 100vw, 58vw" className="object-cover" /> : <div className="cinematic-project-card-geometry" aria-hidden="true"><svg viewBox="0 0 800 600" preserveAspectRatio="xMidYMid slice"><path d="M-80 450 C120 430 110 100 310 110 S500 500 880 30"/><path d="M-40 500 C180 470 180 160 340 170 S510 540 840 90"/><circle cx="604" cy="190" r="100"/><circle cx="604" cy="190" r="145"/></svg></div>}
        </motion.div>
        <div className="cinematic-project-card-grade" aria-hidden="true" />
        <motion.div className="cinematic-project-card-sweep" aria-hidden="true" style={{ x: sweepX }} />
        <span className="cinematic-project-card-index">{String(index + 1).padStart(2, "0")} <i>/</i> {String(count).padStart(2, "0")}</span>
        <Link href={`/projects/${project.id}`} className="cinematic-project-card-open cinematic-project-card-open--visual">Explore project <ArrowUpRight size={17} /></Link>
      </div>
      <motion.div className="cinematic-project-card-copy" style={{ x: copyXMotion, y: copyY, opacity: copyOpacity }}>
        <div className="cinematic-project-card-kicker"><span>{project.featured ? "Featured project" : "Selected project"}</span><span>{project.tech[0] || "Digital product"}</span></div>
        <Link href={`/projects/${project.id}`} className="cinematic-project-card-title"><h2>{project.title}</h2><ArrowUpRight aria-hidden="true" /></Link>
        <p className="cinematic-project-card-description">{project.description}</p>
        <div className="cinematic-project-card-tech" aria-label="Technologies used">{project.tech.slice(0, 5).map((tech) => <span key={tech}>{tech}</span>)}</div>
        {project.key_features?.length ? <ul className="cinematic-project-card-features">{project.key_features.slice(0, 3).map((feature, featureIndex) => <li key={`${feature}-${featureIndex}`}><span>{String(featureIndex + 1).padStart(2, "0")}</span>{feature}</li>)}</ul> : null}
        <motion.div className="cinematic-project-card-rule" aria-hidden="true" style={{ scaleX: lineScale }} />
        <div className="cinematic-project-card-links">
          <Link href={`/projects/${project.id}`}>Case study <ArrowDownRight size={17} /></Link>
          {project.demo_url && <a href={project.demo_url} target="_blank" rel="noopener noreferrer">Live site <ExternalLink size={15} /></a>}
          {project.github_url && <a href={project.github_url} target="_blank" rel="noopener noreferrer"><Github size={15} /> Source</a>}
        </div>
      </motion.div>
    </motion.article>
  );
}

/** Vertical project exhibition with card and image movement tied to scroll position. */
export function CinematicProjectSequence({ projects, chapterNumber = "03" }: { projects: Project[]; chapterNumber?: string }) {
  if (projects.length === 0) return null;
  return (
    <section id="work" data-chapter="work" className="cinematic-project-exhibition" aria-label="Selected projects">
      <header className="cinematic-project-exhibition-heading"><p className="cinematic-overline"><span>{chapterNumber}</span> Selected work <i>/ {String(projects.length).padStart(2, "0")} projects</i></p><h2>Made to solve<br />something real.</h2><p>Explore the thinking, craft and systems behind each project.</p></header>
      <div className="cinematic-project-exhibition-list">{projects.map((project, index) => <CinematicProjectScene key={project.id} project={project} index={index} count={projects.length} />)}</div>
      <div className="cinematic-project-exhibition-end"><span>End of selected work</span><span>Continue the story <ArrowDownRight size={15} /></span></div>
    </section>
  );
}
