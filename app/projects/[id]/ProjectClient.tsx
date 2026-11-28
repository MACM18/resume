"use client";

import Link from "next/link";
import { LuArrowDownRight as ArrowDownRight, LuArrowLeft as ArrowLeft, LuArrowUpRight as ArrowUpRight, LuExternalLink as ExternalLink, LuGithub as Github } from "react-icons/lu";
import { GlassCard } from "@/components/GlassCard";
import { Button } from "@/components/ui/button";
import { projectImageUrl } from "@/lib/project-images";
import type { Project } from "@/types/portfolio";
import { ProjectParallaxImage } from "@/components/portfolio/ProjectParallaxImage";
import { CinematicOpeningFrame } from "@/components/portfolio/CinematicOpeningFrame";
import { CinematicCaseStudySequence } from "@/components/portfolio/CinematicCaseStudySequence";
import { CinematicChapterRail } from "@/components/portfolio/CinematicChapterRail";

export default function ProjectClient({ initialProject }: { initialProject: Project | null }) {
  const project = initialProject;
  if (!project) {
    return <div className='flex min-h-[70vh] items-center justify-center px-6'><GlassCard variant='bordered' className='max-w-lg p-10 text-center'><p className='text-xs font-semibold uppercase tracking-[0.22em] text-primary'>404 / project</p><h1 className='mt-4 text-3xl font-semibold'>Project not found</h1><p className='mt-4 leading-7 text-foreground/60'>The project you&apos;re looking for may have been unpublished or moved.</p><Button asChild className='mt-8 rounded-full px-6'><Link href='/projects'><ArrowLeft size={16} /> Back to projects</Link></Button></GlassCard></div>;
  }

  const image = projectImageUrl(project.image);
  const description = project.long_description || project.description || "More details about this project will be added soon.";

  return (
    <main className='portfolio-page cinematic-case-page min-h-screen'>
      <CinematicChapterRail chapters={[["intro", "Opening"], ["overview", "The build"], ["ending", "End credits"]]} />
      <section id='intro' data-chapter='intro' className={`cinematic-case-opening relative isolate flex min-h-[100svh] items-end overflow-hidden ${image ? "has-project-image" : "no-project-image"}`}>
        {image ? <ProjectParallaxImage src={image} alt={`${project.title} project`} priority sizes='100vw' /> : <div className='cinematic-case-no-image-art' aria-hidden='true'><svg viewBox='0 0 800 800'><circle cx='400' cy='400' r='300' /><circle cx='400' cy='400' r='230' /><path d='M100 400h600M400 100v600M188 188l424 424M612 188 188 612' /></svg></div>}
        <div aria-hidden='true' className='cinematic-case-shade' />
        <div className='cinematic-case-nav'><Link href='/projects'><ArrowLeft size={16} /> All projects</Link><span>{project.featured ? 'Featured case study' : 'Project case study'}</span></div>
        <CinematicOpeningFrame className='cinematic-case-opening-copy'>
          <p className='cinematic-overline'><span>01</span> The brief <span>/ {project.tech[0] || 'Digital product'}</span></p>
          <h1>{project.title}</h1>
          <p className='cinematic-case-deck'>{project.description || 'A considered digital experience built around a clear purpose.'}</p>
          <div className='cinematic-case-links'>
            <Link href='#overview'>Read the story <ArrowDownRight size={17} /></Link>
            {project.demo_url && <a href={project.demo_url} target='_blank' rel='noopener noreferrer'>Open live <ExternalLink size={15} /></a>}
            {project.github_url && <a href={project.github_url} target='_blank' rel='noopener noreferrer'>Source <Github size={15} /></a>}
          </div>
        </CinematicOpeningFrame>
        {!image && (
          <aside className='cinematic-case-brief' aria-label={`Project details for ${project.title}`}>
            <p>Project brief <span>{String(project.tech.length || project.key_features?.length || 0).padStart(2, '0')}</span></p>
            <ul>
              {(project.tech.length ? project.tech : project.key_features || []).slice(0, 4).map((item, index) => <li key={`${item}-${index}`}><i>{String(index + 1).padStart(2, '0')}</i>{item}</li>)}
            </ul>
            <span className='cinematic-case-brief-note'>{project.tech.length ? 'Technology notes' : 'Selected details'}</span>
          </aside>
        )}
        <span className='cinematic-case-number'>01 <i>/</i> Case study</span>
      </section>

      <CinematicCaseStudySequence
        image={image}
        description={description}
        features={project.key_features || []}
        technologies={project.tech || []}
      />

      <footer id='ending' data-chapter='ending' className='cinematic-case-footer'><Link href='/projects'><ArrowLeft size={16} /> Back to all work</Link><Link href='/contact'>Start a project <ArrowUpRight size={16} /></Link></footer>
    </main>
  );
}
