"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { LuArrowDownRight as ArrowDownRight, LuArrowUpRight as ArrowUpRight, LuExternalLink as ExternalLink, LuGithub as Github } from "react-icons/lu";
import type { Project } from "@/types/portfolio";
import { projectImageUrl } from "@/lib/project-images";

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
          {projects.map((project, index) => {
            const image = projectImageUrl(project.image);
            return (
              <article className={`cinematic-reel-scene${image ? "" : " cinematic-reel-scene--no-image"}`} key={project.id}>
                {image && (
                  <div className="cinematic-reel-image" aria-hidden="true">
                    <Image
                      src={image}
                      alt=""
                      fill
                      priority={index === 0}
                      sizes="100vw"
                      className="object-cover"
                    />
                  </div>
                )}
                <div className="cinematic-reel-shade" />
                <div className="cinematic-reel-content">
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
                </div>
              </article>
            );
          })}
        </motion.div>

        <div className="cinematic-reel-progress" aria-hidden="true">
          <motion.span style={{ scaleX: scrollYProgress }} />
        </div>
        <p className="cinematic-reel-hint" aria-hidden="true">Keep scrolling <ArrowDownRight size={14} /></p>
      </div>
    </section>
  );
}
