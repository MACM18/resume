"use client";

import Link from "next/link";
import { LuArrowDownRight as ArrowDownRight, LuArrowUpRight as ArrowUpRight } from "react-icons/lu";
import { DomainNotClaimed } from "@/components/DomainNotClaimed";
import { ProjectsPageSkeleton } from "@/components/ui/loading-skeleton";
import { CinematicArtwork } from "@/components/portfolio/CinematicArtwork";
import { CinematicProjectSequence } from "@/components/portfolio/CinematicProjectSequence";
import { CinematicOpeningFrame } from "@/components/portfolio/CinematicOpeningFrame";
import { CinematicChapterRail } from "@/components/portfolio/CinematicChapterRail";
import type { Project, Profile } from "@/types/portfolio";

export default function ProjectsClient({ initialProfile, initialProjects, hostname: serverHostname }: { initialProfile: Profile; initialProjects: Project[]; hostname: string }) {
  const projects = initialProjects || [];
  const hostname = serverHostname || (typeof window !== "undefined" ? window.location.hostname : "");

  if (!hostname) return <ProjectsPageSkeleton />;
  if (!initialProfile) return <DomainNotClaimed />;

  return (
    <main className="portfolio-page cinematic-projects-page min-h-screen">
      <CinematicChapterRail chapters={[["intro", "Opening"], ["work", "Projects"], ["ending", "Next scene"]]} />
      <section id="intro" data-chapter="intro" className="cinematic-projects-opening relative isolate flex min-h-[100svh] items-end overflow-hidden px-6 pb-16 pt-32 md:px-16 md:pb-20">
        <CinematicArtwork variant="projects" className="cinematic-projects-art" />
        <div aria-hidden="true" className="cinematic-projects-shade" />
        <CinematicOpeningFrame className="relative z-10 mx-auto w-full max-w-[1700px]">
          <p className="cinematic-overline"><span>01</span> Selected work <span>/ {String(projects.length).padStart(2, "0")} chapters</span></p>
          <h1 className="cinematic-projects-title">Ideas, given<br />a working form.</h1>
          <div className="cinematic-projects-bottom">
            <p>A collection of digital products and systems, each shaped around a real problem and a useful outcome.</p>
            {projects.length > 0 && <Link href="#work">Enter the collection <ArrowDownRight size={18} /></Link>}
          </div>
        </CinematicOpeningFrame>
      </section>

      {projects.length > 0 ? (
        <CinematicProjectSequence projects={projects} chapterNumber="02" />
      ) : (
        <section className="cinematic-projects-empty">
          <p className="cinematic-overline"><span>02</span> The next chapter</p>
          <h2>New work is taking shape.</h2>
          <p>There are no published projects to show yet. Check back soon for new case studies.</p>
        </section>
      )}

      <footer id="ending" data-chapter="ending" className="cinematic-projects-footer">
        <span>End of selected work</span>
        <Link href="/#contact">Have a project in mind? <ArrowUpRight size={16} /></Link>
      </footer>
    </main>
  );
}
