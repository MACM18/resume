"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { LuArrowDownRight as ArrowDownRight, LuArrowUpRight as ArrowUpRight, LuExternalLink as ExternalLink, LuGithub as Github } from "react-icons/lu";
import type { Project } from "@/types/portfolio";
import { projectImageUrl } from "@/lib/project-images";
import { scrollSceneActivity } from "@/components/portfolio/scrollSceneActivity";

function CinematicProjectScene({
  project,
  index,
  count,
  scrollYProgress,
  reducedMotion,
}: {
  project: Project;
  index: number;
  count: number;
  scrollYProgress: ReturnType<typeof useScroll>["scrollYProgress"];
  reducedMotion: boolean;
}) {
  const sceneRef = useRef<HTMLElement>(null);
  const { scrollYProgress: verticalProgress } = useScroll({
    target: sceneRef,
    offset: ["start 95%", "end 5%"],
  });
  // A one-project reel has no horizontal travel, so give the reel extra vertical
  // runway and scrub that project with the parent section's scroll progress.
  const progress = reducedMotion ? verticalProgress : scrollYProgress;
  const image = projectImageUrl(project.image);
  const reverse = index % 2 === 1;
  const sceneProgress = useTransform(progress, (value) => {
    if (reducedMotion || count === 1) return Math.max(0, Math.min(1, value));
    return scrollSceneActivity(value, index, count);
  });
  const contentY = useTransform(sceneProgress, [0, 0.62, 1], reducedMotion ? ["1rem", "0.35rem", "0px"] : ["16vh", "2vh", "0vh"]);
  const contentX = useTransform(sceneProgress, [0, 1], reducedMotion ? [reverse ? "-1rem" : "1rem", "0rem"] : [reverse ? "-5vw" : "5vw", "0vw"]);
  const contentOpacity = useTransform(sceneProgress, [0, 0.55, 1], reducedMotion ? [0.42, 0.82, 1] : [0.04, 0.62, 1]);
  const contentScale = useTransform(sceneProgress, [0, 1], reducedMotion ? [0.98, 1] : [0.91, 1]);
  const imageScale = useTransform(sceneProgress, [0, 1], reducedMotion ? [1.08, 1.015] : [1.42, 1.015]);
  const imageX = useTransform(sceneProgress, [0, 1], reducedMotion ? [reverse ? "-2vw" : "2vw", "0vw"] : [reverse ? "-16vw" : "16vw", "0vw"]);
  const imageRotate = useTransform(sceneProgress, [0, 1], reducedMotion ? [reverse ? -1 : 1, 0] : [reverse ? -5 : 5, 0]);
  const imageTone = useTransform(sceneProgress, [0, 1], reducedMotion ? ["brightness(.72)", "brightness(1)"] : ["brightness(.52)", "brightness(1)"]);
  const sweepX = useTransform(sceneProgress, [0, 1], reducedMotion ? ["-12vw", "12vw"] : ["-72vw", "72vw"]);
  const sweepOpacity = useTransform(sceneProgress, [0, 0.2, 0.8, 1], reducedMotion ? [0, 0.12, 0.12, 0] : [0, 0.7, 0.2, 0]);
  const shutterScale = useTransform(
    sceneProgress,
    [0, 0.68, 0.94, 1],
    reducedMotion ? [0.14, 0.02, 0, 0] : [1, 0.22, 0, 0],
  );
  const imageOpacity = useTransform(sceneProgress, [0, 0.58, 1], reducedMotion ? [0.5, 0.86, 1] : [0.06, 0.7, 1]);
  const imageReveal = useTransform(
    sceneProgress,
    [0, 0.72, 1],
    reducedMotion
      ? reverse
        ? ["inset(0 0 0 22%)", "inset(0 0 0 8%)", "inset(0 0 0 0)"]
        : ["inset(0 22% 0 0)", "inset(0 8% 0 0)", "inset(0 0 0 0)"]
      : reverse
        ? ["inset(0 0 0 76%)", "inset(0 0 0 22%)", "inset(0 0 0 0)"]
        : ["inset(0 76% 0 0)", "inset(0 22% 0 0)", "inset(0 0 0 0)"],
  );
  const indexOpacity = useTransform(sceneProgress, [0, 0.45, 1], [0.12, 0.62, 1]);
  const indexY = useTransform(sceneProgress, [0, 1], reducedMotion ? ["0.4rem", "0rem"] : ["2rem", "0rem"]);
  const metaY = useTransform(sceneProgress, [0, 1], reducedMotion ? ["0.5rem", "0rem"] : ["3vh", "0vh"]);
  const metaOpacity = useTransform(sceneProgress, [0, 0.32, 1], reducedMotion ? [0.35, 0.82, 1] : [0, 0.8, 1]);
  const titleReveal = useTransform(
    sceneProgress,
    [0, 0.56, 0.84, 1],
    reverse
      ? ["inset(0 0 0 100%)", "inset(0 0 0 18%)", "inset(0 0 0 0)", "inset(0 0 0 0)"]
      : ["inset(0 100% 0 0)", "inset(0 18% 0 0)", "inset(0 0 0 0)", "inset(0 0 0 0)"],
  );
  const detailY = useTransform(sceneProgress, [0.18, 0.76, 1], reducedMotion ? ["0.6rem", "0rem", "0rem"] : ["5vh", "0vh", "0vh"]);
  const detailOpacity = useTransform(sceneProgress, [0.22, 0.64, 1], reducedMotion ? [0.25, 0.9, 1] : [0, 0.78, 1]);

  return (
    <article ref={sceneRef} className={`cinematic-reel-scene${image ? " cinematic-reel-scene--with-image" : " cinematic-reel-scene--no-image"}${reverse ? " cinematic-reel-scene--reverse" : ""}`}>
      <motion.div className="cinematic-reel-sweep" aria-hidden="true" style={{ x: sweepX, opacity: sweepOpacity }} />
      {image && (
        <motion.div className="cinematic-reel-image" aria-hidden="true" style={{ scale: imageScale, x: imageX, rotate: imageRotate, opacity: imageOpacity, filter: imageTone, clipPath: imageReveal }}>
          <Image
            src={image}
            alt=""
            fill
            priority={index === 0}
            sizes="(max-width: 767px) 100vw, 56vw"
            className="object-cover"
          />
        </motion.div>
      )}
      <div className="cinematic-reel-shade" />
      <motion.div className="cinematic-reel-content" style={{ opacity: contentOpacity, y: contentY, x: contentX, scale: contentScale }}>
        <motion.div className="cinematic-reel-meta" style={{ opacity: metaOpacity, y: metaY }}>
          <span>{String(index + 1).padStart(2, "0")}</span>
          <span>{project.featured ? "Featured work" : "Selected project"}</span>
          {project.tech[0] && <span>{project.tech[0]}</span>}
        </motion.div>
        <motion.div className="cinematic-reel-title-reveal" style={{ clipPath: titleReveal }}>
          <Link href={`/projects/${project.id}`} className="cinematic-reel-title-link">
            <h3>{project.title}</h3>
            <ArrowUpRight aria-hidden="true" />
          </Link>
        </motion.div>
        <motion.p className="cinematic-reel-description" style={{ opacity: detailOpacity, y: detailY }}>{project.description}</motion.p>
        <motion.div className="cinematic-reel-bottom" style={{ opacity: detailOpacity, y: detailY }}>
          <div className="cinematic-reel-tags" aria-label="Technologies">
            {project.tech.slice(0, 5).map((tech) => <span key={tech}>{tech}</span>)}
          </div>
          <div className="cinematic-reel-actions">
            <Link href={`/projects/${project.id}`}>Enter case study <ArrowDownRight size={17} /></Link>
            {project.demo_url && <a href={project.demo_url} target="_blank" rel="noopener noreferrer">Live experience <ExternalLink size={15} /></a>}
            {project.github_url && (
              <a href={project.github_url} target="_blank" rel="noopener noreferrer" aria-label={`Source code for ${project.title}`}>
                <Github size={17} /> Source
              </a>
            )}
          </div>
        </motion.div>
      </motion.div>
      {!image && (
        <motion.aside className="cinematic-reel-brief" style={{ opacity: contentOpacity, y: contentY, x: contentX }} aria-label={`Details for ${project.title}`}>
          <p>Project file <span>{String(index + 1).padStart(2, "0")}</span></p>
          <ul>
            {(project.key_features?.length ? project.key_features : project.tech).slice(0, 4).map((detail, detailIndex) => (
              <li key={`${detail}-${detailIndex}`}><span>{String(detailIndex + 1).padStart(2, "0")}</span><span className="cinematic-reel-brief-copy">{detail}</span></li>
            ))}
          </ul>
          <span className="cinematic-reel-brief-foot">{project.key_features?.length ? "Selected capabilities" : "Built with"}</span>
        </motion.aside>
      )}
      <motion.div className={`cinematic-reel-shutter${reverse ? " cinematic-reel-shutter--reverse" : ""}`} aria-hidden="true" style={{ scaleX: shutterScale }} />
      <motion.span className="cinematic-reel-scene-index" aria-hidden="true" style={{ opacity: indexOpacity, y: indexY }}>{String(index + 1).padStart(2, "0")}</motion.span>
    </article>
  );
}

/** Full-screen project scenes move horizontally as the viewer scrolls vertically. */
export function CinematicProjectSequence({ projects, chapterNumber = "03" }: { projects: Project[]; chapterNumber?: string }) {
  const ref = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  });
  const x = useTransform(
    scrollYProgress,
    [0, 1],
    ["0vw", `-${Math.max(0, projects.length - 1) * 100}vw`],
  );
  const current = useTransform(scrollYProgress, (progress) =>
    String(Math.min(projects.length, Math.floor(progress * projects.length) + 1)).padStart(2, "0"),
  );

  if (projects.length === 0) return null;

  return (
    <section
      id="work"
      data-chapter="work"
      ref={ref}
      className={`cinematic-reel${reducedMotion ? " cinematic-reel--reduced" : ""}`}
      style={{ height: `${projects.length === 1 ? 180 : projects.length * 100}svh` }}
      aria-label="Selected projects"
    >
      <div className="cinematic-reel-stage">
        <div className="cinematic-reel-topline">
          <p><span>{chapterNumber}</span> / Selected work</p>
          <p className="cinematic-reel-counter"><motion.span>{current}</motion.span><span> / {String(projects.length).padStart(2, "0")}</span></p>
        </div>

        <motion.div
          className="cinematic-reel-track"
          style={reducedMotion ? undefined : { x }}
        >
          {projects.map((project, index) => (
            <CinematicProjectScene
              key={project.id}
              project={project}
              index={index}
              count={projects.length}
              scrollYProgress={scrollYProgress}
              reducedMotion={Boolean(reducedMotion)}
            />
          ))}
        </motion.div>

        <div className="cinematic-reel-progress" aria-hidden="true">
          <motion.span style={{ scaleX: scrollYProgress }} />
        </div>
        <p className="cinematic-reel-hint" aria-hidden="true">Keep scrolling <ArrowDownRight size={14} /></p>
      </div>
    </section>
  );
}
