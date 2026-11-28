"use client";

import Link from "next/link";
import { LuArrowUpRight as ArrowUpRight, LuAward as Award, LuDownload as Download, LuExternalLink as ExternalLink, LuGraduationCap as GraduationCap, LuMapPin as MapPin } from "react-icons/lu";
import { DomainNotClaimed } from "@/components/DomainNotClaimed";
import { ErrorBoundary } from "@/components/ui/error-boundary";
import { ResumePageSkeleton } from "@/components/ui/loading-skeleton";
import type { Project, Profile, Resume, WorkExperience } from "@/types/portfolio";
import { formatDateRange } from "@/lib/utils";
import { CinematicArtwork } from "@/components/portfolio/CinematicArtwork";
import { CinematicProjectSequence } from "@/components/portfolio/CinematicProjectSequence";
import { CinematicOpeningFrame } from "@/components/portfolio/CinematicOpeningFrame";
import { CinematicCareerSequence, type CareerBeat } from "@/components/portfolio/CinematicCareerSequence";
import { ScrollStoryFrame } from "@/components/portfolio/ScrollStoryFrame";
import { CinematicChapterRail } from "@/components/portfolio/CinematicChapterRail";

function Reveal({ children, className = "", delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
  return <ScrollStoryFrame className={className} delay={delay}>{children}</ScrollStoryFrame>;
}

function SectionHeading({ eyebrow, title }: { eyebrow: string; title: string }) {
  return <div className='mb-8 border-b border-foreground/10 pb-5'><p className='mb-3 text-xs font-semibold uppercase tracking-[0.22em] text-primary'>{eyebrow}</p><h2 className='text-3xl font-semibold tracking-tight md:text-4xl'>{title}</h2></div>;
}

export default function ResumeClient({ initialProfile, initialResume, initialProjects, initialWork, hostname: serverHostname }: { initialProfile: Profile; initialResume: Resume | null; initialProjects: Project[]; initialWork: WorkExperience[]; hostname: string }) {
  const profileData = initialProfile;
  const resume = initialResume;
  const hostname = serverHostname || (typeof window !== 'undefined' ? window.location.hostname : '');

  if (!hostname) return <ResumePageSkeleton />;
  if (!profileData) return <DomainNotClaimed />;
  if (!resume) return <div className='flex min-h-[70vh] items-center justify-center px-6'><div className='max-w-md border-t border-foreground/15 pt-6'><p className='text-xs font-semibold uppercase tracking-[0.22em] text-primary'>Resume unavailable</p><h1 className='mt-4 text-3xl font-semibold'>There is no active resume yet.</h1><p className='mt-4 leading-7 text-foreground/60'>The profile owner has not selected a public resume for this site.</p></div></div>;

  const fullName = profileData.full_name || 'Resume';
  const role = resume.title || resume.role || profileData.active_resume_role || 'Professional profile';
  const contactEmail = profileData.home_page_data?.callToAction?.email || '';
  const workHistory: WorkExperience[] | Resume['experience'] = initialWork.length > 0 ? initialWork : resume.experience || [];
  const careerBeats: CareerBeat[] = workHistory.map((experience) => {
    const isWorkExperience = 'start_date' in experience;
    return {
      role: experience.position,
      company: experience.company,
      dates: isWorkExperience
        ? formatDateRange(experience.start_date, experience.end_date || undefined, experience.is_current)
        : experience.duration,
      location: isWorkExperience ? experience.location || undefined : undefined,
      details: experience.description || [],
    };
  });
  const selectedProjects = (resume.project_ids || []).map((id) => initialProjects.find((project) => project.id === id)).filter((project): project is Project => Boolean(project));
  const skills = (resume.skills || []).filter(Boolean);
  const education = (resume.education || []).filter(Boolean);
  const certifications = (resume.certifications || []).filter(Boolean);
  const chapters: Array<readonly [string, string]> = [
    ["intro", "Opening"],
    ["career", "Experience"],
    ...((resume.location || contactEmail || skills.length > 0) ? [["profile", "Practice"] as const] : []),
    ...((education.length > 0 || certifications.length > 0) ? [["foundations", "Foundations"] as const] : []),
    ...(selectedProjects.length > 0 ? [["work", "Selected work"] as const] : []),
    ["ending", "Next scene"],
  ];

  return <ErrorBoundary><main className='portfolio-page min-h-screen pb-24'>
    <CinematicChapterRail chapters={chapters} />
    <section id='intro' data-chapter='intro' className='cinematic-resume-opening relative isolate flex min-h-[100svh] items-end overflow-hidden'>
      <CinematicArtwork variant='story' className='cinematic-resume-art' />
      <div aria-hidden='true' className='cinematic-resume-shade' />
      <CinematicOpeningFrame className='cinematic-resume-opening-copy'>
        <p className='cinematic-overline'><span>01</span> Resume / {fullName}</p>
        <h1>{role}</h1>
        <p>{resume.summary || 'A concise overview of experience, capabilities, and selected work.'}</p>
        <div className='cinematic-resume-actions'>
          <Link href='/resume/download'><Download size={17} /> Download resume <ArrowUpRight size={16} /></Link>
          {contactEmail && <a href={`mailto:${contactEmail}`}>{contactEmail}</a>}
        </div>
      </CinematicOpeningFrame>
      <span className='cinematic-resume-chapter'>02 <i>/</i> Experience and practice</span>
    </section>

    <div className='cinematic-resume-content'>
      <section id='career' data-chapter='career' className='cinematic-resume-career'>
        <div className='cinematic-resume-work-heading'><SectionHeading eyebrow='02 / Experience' title='A record of useful work.' /></div>
        <CinematicCareerSequence beats={careerBeats} />
      </section>

      {(resume.location || contactEmail || skills.length > 0) && <section id='profile' data-chapter='profile' className='cinematic-resume-profile'>
        <div className='cinematic-resume-profile-inner'>
          <Reveal><p className='cinematic-overline'><span>03</span> The working context</p><h2>A little about the practice.</h2></Reveal>
          <Reveal delay={0.08}><div className='cinematic-resume-profile-facts'>
            {resume.location && <p><MapPin size={16} />{resume.location}</p>}
            {contactEmail && <a href={`mailto:${contactEmail}`}>{contactEmail}<ArrowUpRight size={15} /></a>}
            {skills.length > 0 && <div><span>Areas of practice</span><p>{skills.join(' / ')}</p></div>}
          </div></Reveal>
        </div>
      </section>}

      {(education.length > 0 || certifications.length > 0) && <section id='foundations' data-chapter='foundations' className='cinematic-resume-foundations'><div className='cinematic-resume-foundations-heading'><SectionHeading eyebrow='04 / Foundations' title='Learning and credentials.' /></div><div className='grid gap-x-12 gap-y-10 md:grid-cols-2'>{education.length > 0 && <Reveal><div><div className='mb-5 flex items-center gap-3'><GraduationCap size={18} className='text-primary' /><h3 className='text-lg font-semibold'>Education</h3></div><div className='space-y-5'>{education.map((item, index) => <div key={`${item.school}-${index}`} className='border-l border-foreground/15 pl-5'><p className='font-medium'>{item.degree}</p><p className='mt-1 text-sm text-foreground/60'>{item.school}</p><p className='mt-2 text-xs text-foreground/45'>{item.year}</p></div>)}</div></div></Reveal>}{certifications.length > 0 && <Reveal delay={0.06}><div><div className='mb-5 flex items-center gap-3'><Award size={18} className='text-primary' /><h3 className='text-lg font-semibold'>Certifications</h3></div><div className='space-y-5'>{certifications.map((item, index) => <div key={`${item.name}-${index}`} className='border-l border-foreground/15 pl-5'><p className='font-medium'>{item.name}</p><p className='mt-1 text-sm text-foreground/60'>{item.issuer}</p><div className='mt-2 flex items-center gap-3 text-xs text-foreground/45'><span>{item.date}</span>{item.url && <a href={item.url} target='_blank' rel='noopener noreferrer' className='inline-flex items-center gap-1 text-primary hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring'>Verify <ExternalLink size={11} /></a>}</div></div>)}</div></div></Reveal>}</div></section>}

      {selectedProjects.length > 0 && <section className='cinematic-resume-work'><div className='cinematic-resume-work-heading'><SectionHeading eyebrow='05 / Selected work' title='Projects worth a closer look.' /></div><CinematicProjectSequence projects={selectedProjects} chapterNumber="05" /></section>}

      <Reveal><section id='ending' data-chapter='ending' className='cinematic-resume-cta border-t border-primary/30 pt-8'><div className='flex flex-col justify-between gap-6 md:flex-row md:items-end'><div><p className='text-xs font-semibold uppercase tracking-[0.22em] text-primary'>Let&apos;s talk</p><h2 className='mt-3 max-w-xl text-3xl font-semibold tracking-tight md:text-4xl'>Interested in working together?</h2></div><Link href='/contact' className='inline-flex items-center gap-2 text-sm text-primary hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring'>Start a conversation <ArrowUpRight size={16} /></Link></div></section></Reveal>
    </div>
  </main></ErrorBoundary>;
}
