"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion, useScroll, useSpring, useTransform, type MotionValue } from "framer-motion";
import { useRef } from "react";
import { LuArrowDownRight as ArrowDownRight, LuExternalLink as ExternalLink, LuGithub as Github } from "react-icons/lu";
import type { Project } from "@/types/portfolio";
import { projectImageUrl } from "@/lib/project-images";
import { scrollSceneActivity } from "@/components/portfolio/scrollSceneActivity";

function ProjectGeometry({ project, index, trace }: { project: Project; index: number; trace: MotionValue<number> }) {
  return (
    <div className="cinematic-project-film-geometry">
      <div className="cinematic-project-film-geometry-top"><span>MACM / WORK</span><span>{String(index + 1).padStart(2, "0")}</span></div>
      <div className="cinematic-project-film-geometry-center">
        <span>Built with purpose.</span>
        <strong>{project.key_features?.[0] ?? project.tech[0] ?? project.title}</strong>
        <svg viewBox="0 0 560 120" preserveAspectRatio="none" aria-hidden="true">
          <motion.path d="M-20 90 C90 90 105 25 202 25 S300 110 390 85 S480 20 580 20" style={{ pathLength: trace }} />
          <motion.circle cx="202" cy="25" r="5" style={{ opacity: trace }} />
        </svg>
      </div>
      <div className="cinematic-project-film-geometry-bottom"><span>CASE STUDY</span><span>{project.tech.slice(0, 2).join(" / ")}</span></div>
    </div>
  );
}

function CinematicProjectShot({
  project,
  index,
  count,
  progress,
}: {
  project: Project;
  index: number;
  count: number;
  progress: ReturnType<typeof useScroll>["scrollYProgress"];
}) {
  const reduceMotion = useReducedMotion();
  const image = projectImageUrl(project.image);
  const active = useTransform(progress, (value) => scrollSceneActivity(value, index, count));
  // Adjacent shots overlap at their boundaries; the first is visible on entry.
  const opacity = useTransform(active, [0, 1], [0, 1]);
  const scale = useTransform(active, [0, 0.45, 1], reduceMotion ? [0.99, 1, 0.99] : [0.94, 1, 1.035]);
  const y = useTransform(active, [0, 0.42, 1], reduceMotion ? ["1rem", "0rem", "-0.5rem"] : ["7vh", "0vh", "-5vh"]);
  const artX = useTransform(active, [0, 0.62, 1], reduceMotion ? ["2vw", "0vw", "-1vw"] : image ? [index % 2 ? "10vw" : "-10vw", "0vw", index % 2 ? "-4vw" : "4vw"] : ["2vw", "0vw", "-1vw"]);
  const artScale = useTransform(active, [0, 0.7, 1], reduceMotion ? [1.06, 1, 1.02] : image ? [1.35, 1.02, 1.12] : [1.04, 1, 1.02]);
  const artY = useTransform(progress, [index / count, (index + 1) / count], reduceMotion ? ["0vh", "0vh"] : ["2vh", "-2vh"]);
  const artworkTrace = useTransform(progress, [index / count, (index + 1) / count], reduceMotion ? [1, 1] : [0.2, 1]);
  const artClip = useTransform(active, [0, 0.46, 0.78, 1], index % 2
    ? ["inset(0 0 0 75%)", "inset(0 0 0 12%)", "inset(0)", "inset(0)"]
    : ["inset(0 75% 0 0)", "inset(0 12% 0 0)", "inset(0)", "inset(0)"]);
  const copyX = useTransform(active, [0, 0.45, 1], reduceMotion ? ["1rem", "0rem", "0rem"] : [index % 2 ? "-9vw" : "9vw", "0vw", index % 2 ? "2vw" : "-2vw"]);
  const copyOpacity = useTransform(active, [0, 0.24, 1], reduceMotion ? [0.5, 1, 1] : [0, 1, 1]);
  const titleReveal = useTransform(active, [0.12, 0.58, 0.82, 1], [index % 2 ? "inset(0 100% 0 0)" : "inset(0 0 0 100%)", "inset(0)", "inset(0)", "inset(0)"]);
  const traceProgress = useTransform(active, [0.08, 0.9], [0, 1]);
  const traceOpacity = useTransform(active, [0, 0.18, 1], [0, 0.88, 0.58]);

  return (
    <motion.article className={`cinematic-project-film-shot${!image ? " cinematic-project-film-shot--no-image" : ""}`} style={{ opacity, scale, y }} aria-label={`${String(index + 1).padStart(2, "0")} ${project.title}`}>
      <motion.div className="cinematic-project-film-art" aria-hidden="true" style={{ x: artX, y: artY, scale: artScale, clipPath: image ? artClip : undefined }}>
        {image ? <Image src={image} alt="" fill priority={index === 0} sizes="(max-width: 767px) 100vw, 72vw" className="object-cover" /> : <ProjectGeometry project={project} index={index} trace={artworkTrace} />}
      </motion.div>
      <div className={`cinematic-project-film-shade${index % 2 ? " cinematic-project-film-shade--reverse" : ""}`} aria-hidden="true" />
      <motion.svg className="cinematic-project-film-thread" viewBox="0 0 1920 1080" preserveAspectRatio="none" aria-hidden="true" style={{ opacity: traceOpacity }}>
        <motion.path d={index % 2 ? "M1990 160 C1700 160 1745 380 1530 390 S1310 220 1200 410 S1450 620 1260 740 S980 810 790 640 S430 420 -80 950" : "M-80 930 C230 930 270 700 480 700 S740 905 905 760 S1010 390 1210 430 S1445 760 1570 590 S1730 260 2000 190"} style={{ pathLength: traceProgress }} />
      </motion.svg>
      <motion.div className="cinematic-project-film-copy" style={{ x: copyX, opacity: copyOpacity }}>
        <p className="cinematic-project-film-kicker"><span>{String(index + 1).padStart(2, "0")} / {String(count).padStart(2, "0")}</span><i />{project.featured ? "Featured work" : "Selected work"}</p>
        <motion.div className="cinematic-project-film-title-clip" style={{ clipPath: titleReveal }}>
          <h2>{project.title}</h2>
        </motion.div>
        <p className="cinematic-project-film-description">{project.description}</p>
        {project.key_features?.length ? <ul className="cinematic-project-film-features">{project.key_features.slice(0, 3).map((feature, featureIndex) => <li key={`${feature}-${featureIndex}`}><span>{String(featureIndex + 1).padStart(2, "0")}</span>{feature}</li>)}</ul> : null}
        <div className="cinematic-project-film-tech" aria-label="Technologies used">{project.tech.slice(0, 5).map((tech) => <span key={tech}>{tech}</span>)}</div>
        <div className="cinematic-project-film-links">
          <Link href={`/projects/${project.id}`}>Enter case study <ArrowDownRight size={18} /></Link>
          {project.demo_url && <a href={project.demo_url} target="_blank" rel="noopener noreferrer">Live site <ExternalLink size={15} /></a>}
          {project.github_url && <a href={project.github_url} target="_blank" rel="noopener noreferrer"><Github size={15} /> Source</a>}
        </div>
      </motion.div>
      <span className="cinematic-project-film-edge" aria-hidden="true">MACM <i>—</i> CASE {String(index + 1).padStart(2, "0")}</span>
    </motion.article>
  );
}

/** Projects play one at a time as full-screen, scroll-scrubbed film chapters. */
export function CinematicProjectSequence({ projects, chapterNumber = "04" }: { projects: Project[]; chapterNumber?: string }) {
  if (projects.length === 0) return null;
  return <CinematicProjectReel projects={projects} chapterNumber={chapterNumber} />;
}

function CinematicProjectReel({ projects, chapterNumber }: { projects: Project[]; chapterNumber: string }) {
  const ref = useRef<HTMLElement>(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const smoothProgress = useSpring(scrollYProgress, { stiffness: 150, damping: 32, mass: 0.24 });
  const current = useTransform(scrollYProgress, (value) =>
    String(Math.min(projects.length, Math.floor(value * projects.length) + 1)).padStart(2, "0"),
  );
  const beamX = useTransform(scrollYProgress, [0, 1], reduceMotion ? ["-10vw", "10vw"] : ["-80vw", "100vw"]);
  return (
    <section ref={ref} id="work" data-chapter="work" className="cinematic-project-film" style={{ height: `${Math.max(1.6, projects.length + 0.25) * 100}svh` }} aria-label="Selected projects">
      <div className="cinematic-project-film-stage">
        <motion.div className="cinematic-project-film-beam" aria-hidden="true" style={{ x: beamX }} />
        <div className="cinematic-project-film-topline"><p><span>{chapterNumber}</span> / Selected work</p><p><motion.span>{current}</motion.span> / {String(projects.length).padStart(2, "0")}</p></div>
        {projects.map((project, index) => <CinematicProjectShot key={project.id} project={project} index={index} count={projects.length} progress={smoothProgress} />)}
        <div className="cinematic-project-film-progress" aria-hidden="true"><motion.span style={{ scaleX: scrollYProgress }} /></div>
        <div className="cinematic-project-film-footer"><span>Scroll to move through the work <b aria-hidden="true">↓</b></span><span>{chapterNumber} / 07 <i>—</i> Project exhibition</span></div>
      </div>
    </section>
  );
}
