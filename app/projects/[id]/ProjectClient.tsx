"use client";

import Link from "next/link";
import { LuArrowDownRight as ArrowDownRight, LuArrowLeft as ArrowLeft, LuArrowUpRight as ArrowUpRight, LuExternalLink as ExternalLink, LuGithub as Github } from "react-icons/lu";
import { GlassCard } from "@/components/GlassCard";
import { Button } from "@/components/ui/button";
import { projectImageUrl } from "@/lib/project-images";
import type { Project } from "@/types/portfolio";
import { ScrollStoryFrame } from "@/components/portfolio/ScrollStoryFrame";
import { ProjectParallaxImage } from "@/components/portfolio/ProjectParallaxImage";
import { CinematicArtwork } from "@/components/portfolio/CinematicArtwork";

export default function ProjectClient({ initialProject }: { initialProject: Project | null }) {
  const project = initialProject;
  if (!project) {
    return <div className='flex min-h-[70vh] items-center justify-center px-6'><GlassCard variant='bordered' className='max-w-lg p-10 text-center'><p className='text-xs font-semibold uppercase tracking-[0.22em] text-primary'>404 / project</p><h1 className='mt-4 text-3xl font-semibold'>Project not found</h1><p className='mt-4 leading-7 text-foreground/60'>The project you&apos;re looking for may have been unpublished or moved.</p><Button asChild className='mt-8 rounded-full px-6'><Link href='/projects'><ArrowLeft size={16} /> Back to projects</Link></Button></GlassCard></div>;
  }

  const image = projectImageUrl(project.image);
  const description = project.long_description || project.description || "More details about this project will be added soon.";

  return (
    <main className='portfolio-page cinematic-case-page min-h-screen'>
      <section className={`cinematic-case-opening relative isolate flex min-h-[100svh] items-end overflow-hidden ${image ? "has-project-image" : "no-project-image"}`}>
        {image ? <ProjectParallaxImage src={image} alt={`${project.title} project`} priority sizes='100vw' /> : <CinematicArtwork variant='work' className='cinematic-case-atmosphere' />}
        <div aria-hidden='true' className='cinematic-case-shade' />
        <div className='cinematic-case-nav'><Link href='/projects'><ArrowLeft size={16} /> All projects</Link><span>{project.featured ? 'Featured case study' : 'Project case study'}</span></div>
        <div className='cinematic-case-opening-copy'>
          <p className='cinematic-overline'><span>01</span> The brief <span>/ {project.tech[0] || 'Digital product'}</span></p>
          <h1>{project.title}</h1>
          <p className='cinematic-case-deck'>{project.description || 'A considered digital experience built around a clear purpose.'}</p>
          <div className='cinematic-case-links'>
            <Link href='#overview'>Read the story <ArrowDownRight size={17} /></Link>
            {project.demo_url && <a href={project.demo_url} target='_blank' rel='noopener noreferrer'>Open live <ExternalLink size={15} /></a>}
            {project.github_url && <a href={project.github_url} target='_blank' rel='noopener noreferrer'>Source <Github size={15} /></a>}
          </div>
        </div>
        <span className='cinematic-case-number'>01 <i>/</i> Case study</span>
      </section>

      <section id='overview' className='cinematic-case-overview relative isolate'>
        <CinematicArtwork variant='contact' className='cinematic-case-overview-art' />
        <div className='cinematic-case-overview-inner'>
          <p className='cinematic-overline'><span>02</span> The thinking</p>
          <h2>The work behind<br />the outcome.</h2>
          <ScrollStoryFrame className='cinematic-case-description'><p>{description}</p></ScrollStoryFrame>
        </div>
      </section>

      {project.key_features && project.key_features.length > 0 && (
        <section className='cinematic-case-details'>
          <div className='cinematic-case-details-heading'><p className='cinematic-overline'><span>03</span> The details</p><h2>Made to work<br />in the real world.</h2></div>
          <ol>{project.key_features.map((feature, index) => <li key={`${feature}-${index}`}><span>{String(index + 1).padStart(2, '0')}</span><p>{feature}</p><ArrowUpRight aria-hidden='true' /></li>)}</ol>
        </section>
      )}

      <section className='cinematic-case-toolset'>
        <div><p className='cinematic-overline'><span>04</span> The materials</p><h2>Tools chosen<br />for the job.</h2></div>
        <div className='cinematic-case-tech'>{project.tech.length > 0 ? project.tech.map((tech, index) => <span key={tech}><i>{String(index + 1).padStart(2, '0')}</i>{tech}</span>) : <span>Technology details coming soon</span>}</div>
      </section>

      <footer className='cinematic-case-footer'><Link href='/projects'><ArrowLeft size={16} /> Back to all work</Link><Link href='/contact'>Start a project <ArrowUpRight size={16} /></Link></footer>
    </main>
  );
}
