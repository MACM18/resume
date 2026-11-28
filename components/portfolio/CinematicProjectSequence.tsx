"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { LuArrowDownRight as ArrowDownRight, LuArrowUpRight as ArrowUpRight, LuExternalLink as ExternalLink, LuGithub as Github } from "react-icons/lu";
import type { Project } from "@/types/portfolio";
import { projectImageUrl } from "@/lib/project-images";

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
  const progress = reducedMotion ? verticalProgress : scrollYProgress;
  const image = projectImageUrl(project.image);
  const sceneProgress = useTransform(progress, (value) => {
    if (count < 2 && !reducedMotion) return 1;
    if (reducedMotion) return Math.max(0, Math.min(1, value));
    const center = count < 2 ? 0 : index / (count - 1);
    return Math.max(0, Math.min(1, 1 - Math.abs(value - center) * Math.max(1, count - 1) * 1.8));
  });
  const contentY = useTransform(sceneProgress, [0, 1], reducedMotion ? ["10px", "0px"] : ["5vh", "0px"]);
  const contentOpacity = useTransform(sceneProgress, [0, 1], reducedMotion ? [0.58, 1] : [0.22, 1]);
  const imageScale = useTransform(sceneProgress, [0, 1], [1.12, 1.035]);
  const imageX = useTransform(sceneProgress, [0, 1], ["2.5vw", "0vw"]);

  return (
    <article ref={sceneRef} className={`cinematic-reel-scene${image ? "" : " cinematic-reel-scene--no-image"}`}>
      {image && (
        <motion.div className="cinematic-reel-image" aria-hidden="true" style={{ scale: imageScale, x: imageX }}>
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
      <motion.div className="cinematic-reel-content" style={{ opacity: contentOpacity, y: contentY }}>
        <div className="cinematic-reel-meta">
          <span>{String(index + 1).padStart(2, "0")}</span>
          <span>{project.featured ? "Featured work" : "Selected project"}</span>
          {project.tech[0] && <span>{project.tech[0]}</span>}
        </div>
        <Link href={`/projects/${project.id}`} className="cinematic-reel-title-link">
          <h3>{project.title}</h3>
          <ArrowUpRight aria-hidden="true" />
        </Link>
        <p className="cinematic-reel-description">{project.description}</p>
        <div className="cinematic-reel-bottom">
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
        </div>
      </motion.div>
      <span className="cinematic-reel-scene-index" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
    </article>
  );
}

/** Full-screen project scenes move horizontally as the viewer scrolls vertically. */
export function CinematicProjectSequence({ projects }: { projects: Project[] }) {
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
      className="cinematic-reel"
      style={{ height: `${Math.max(1, projects.length) * 100}svh` }}
      aria-label="Selected projects"
    >
      <div className="cinematic-reel-stage">
        <div className="cinematic-reel-topline">
          <p><span>03</span> / Selected work</p>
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
