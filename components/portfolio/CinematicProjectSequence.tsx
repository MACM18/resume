"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import Link from "next/link";
import { useSyncExternalStore } from "react";
import { LuArrowUpRight as ArrowUpRight, LuExternalLink as ExternalLink, LuGithub as Github } from "react-icons/lu";
import type { Project } from "@/types/portfolio";
import { projectImageUrl } from "@/lib/project-images";

const MOBILE_QUERY = "(max-width: 767px)";

function subscribeToViewport(onChange: () => void) {
  const query = window.matchMedia(MOBILE_QUERY);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
}

function getIsMobileViewport() {
  return window.matchMedia(MOBILE_QUERY).matches;
}

// Render the lightweight phone layout on the server and during hydration. This
// prevents Safari from downloading/mounting the desktop reel before measuring
// the actual viewport.
function getServerViewport() {
  return true;
}

const CinematicProjectReel = dynamic(
  () => import("@/components/portfolio/CinematicProjectReel").then((module) => module.CinematicProjectReel),
  {
    ssr: false,
    loading: () => <div className="cinematic-project-desktop-loading" aria-hidden="true">Selected work</div>,
  },
);

function MobileProjectList({ projects, chapterNumber, description }: { projects: Project[]; chapterNumber: string; description?: string }) {
  return (
    <section id="work" data-chapter="work" className="cinematic-mobile-projects" aria-label="Selected projects">
      <header className="cinematic-mobile-projects-heading">
        <p className="cinematic-mobile-projects-kicker"><span>{chapterNumber}</span> / Selected work</p>
        <h2>Projects, in practice.</h2>
        {description?.trim() && <p className="cinematic-mobile-projects-description">{description}</p>}
      </header>
      <div className="cinematic-mobile-project-list">
        {projects.map((project, index) => {
          const image = projectImageUrl(project.image);
          const technologies = project.tech?.slice(0, 3) ?? [];
          return (
            <article className="cinematic-mobile-project-card" key={project.id}>
              <div className="cinematic-mobile-project-art" aria-hidden="true">
                {image ? (
                  <Image src={image} alt="" fill sizes="(max-width: 767px) 100vw, 1px" />
                ) : (
                  <div className="cinematic-mobile-project-art-placeholder">
                    <span>{String(index + 1).padStart(2, "0")}</span>
                    <b>{project.title.slice(0, 1)}</b>
                  </div>
                )}
              </div>
              <div className="cinematic-mobile-project-copy">
                <p className="cinematic-mobile-project-kicker">
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  {project.featured ? "Featured project" : "Selected project"}
                </p>
                <h3>{project.title}</h3>
                <p className="cinematic-mobile-project-description">{project.description}</p>
                {technologies.length > 0 && (
                  <ul className="cinematic-mobile-project-tech" aria-label="Technologies used">
                    {technologies.map((technology) => <li key={technology}>{technology}</li>)}
                  </ul>
                )}
                <div className="cinematic-mobile-project-links">
                  <Link className="cinematic-mobile-project-primary-link" href={`/projects/${project.id}`} aria-label={`View case study: ${project.title}`}>Case study <ArrowUpRight size={16} aria-hidden="true" /></Link>
                  {project.demo_url && <a href={project.demo_url} target="_blank" rel="noopener noreferrer">Live site <ExternalLink size={14} aria-hidden="true" /></a>}
                  {project.github_url && <a href={project.github_url} target="_blank" rel="noopener noreferrer"><Github size={14} aria-hidden="true" /> Source</a>}
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}

/** Use native document scrolling and compact cards on phones; keep the scroll reel on desktop. */
export function CinematicProjectSequence({ projects, chapterNumber = "04", description }: { projects: Project[]; chapterNumber?: string; description?: string }) {
  const isMobile = useSyncExternalStore(subscribeToViewport, getIsMobileViewport, getServerViewport);

  if (projects.length === 0) return null;
  if (isMobile) return <MobileProjectList projects={projects} chapterNumber={chapterNumber} description={description} />;

  const desktopHeight = `${Math.max(1.6, projects.length + 0.25) * 100}svh`;
  return (
    <div id="work" data-chapter="work" className="cinematic-project-desktop-pending" style={{ height: desktopHeight }} aria-busy="true" aria-label="Loading project reel">
      <CinematicProjectReel projects={projects} chapterNumber={chapterNumber} description={description} />
    </div>
  );
}
