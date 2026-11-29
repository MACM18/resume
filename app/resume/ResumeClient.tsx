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
import { CinematicChapterRail } from "@/components/portfolio/CinematicChapterRail";
import { CinematicResumeInterlude } from "@/components/portfolio/CinematicResumeInterlude";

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

      {(resume.location || contactEmail || skills.length > 0) && <CinematicResumeInterlude id='profile' chapter='03' eyebrow='The working context' title='A little about the practice.' image='/images/cinematic-practice-v2.webp'>
        <div className='cinematic-resume-profile-facts'>
          {resume.location && <p><MapPin size={16} />{resume.location}</p>}
          {contactEmail && <a href={`mailto:${contactEmail}`}>{contactEmail}<ArrowUpRight size={15} /></a>}
          {skills.length > 0 && <div><span>Areas of practice</span><p>{skills.join(' / ')}</p></div>}
        </div>
      </CinematicResumeInterlude>}

      {(education.length > 0 || certifications.length > 0) && <CinematicResumeInterlude id='foundations' chapter='04' eyebrow='Foundations' title='Learning and credentials.' image='/images/cinematic-about-v1.webp' duration={Math.max(185, (education.length + certifications.length) * 22 + 100)}>
        <div className='cinematic-resume-foundations-grid'>
          {education.length > 0 && <div className='cinematic-resume-foundation-group'><div className='cinematic-resume-foundation-title'><GraduationCap size={18} /><h3>Education</h3></div><div className='cinematic-resume-foundation-items'>{education.map((item, index) => <article key={`${item.school}-${index}`}><span>{String(index + 1).padStart(2, '0')}</span><div><p>{item.degree}</p><p>{item.school}</p><p>{item.year}</p></div></article>)}</div></div>}
          {certifications.length > 0 && <div className='cinematic-resume-foundation-group'><div className='cinematic-resume-foundation-title'><Award size={18} /><h3>Certifications</h3></div><div className='cinematic-resume-foundation-items'>{certifications.map((item, index) => <article key={`${item.name}-${index}`}><span>{String(index + 1).padStart(2, '0')}</span><div><p>{item.name}</p><p>{item.issuer}</p><p>{item.date}{item.url && <> <i>·</i> <a href={item.url} target='_blank' rel='noopener noreferrer'>Verify credential <ExternalLink size={11} /></a></>}</p></div></article>)}</div></div>}
        </div>
      </CinematicResumeInterlude>}

      {selectedProjects.length > 0 && <section className='cinematic-resume-work'><div className='cinematic-resume-work-heading'><SectionHeading eyebrow='05 / Selected work' title='Projects worth a closer look.' /></div><CinematicProjectSequence projects={selectedProjects} chapterNumber="05" /></section>}

      <CinematicResumeInterlude id='ending' chapter='06' eyebrow='The next scene' title='Interested in working together?' image='/images/cinematic-contact-v2.webp'>
        <Link href='/#contact' className='cinematic-resume-ending-link'>Start a conversation <ArrowUpRight size={18} /></Link>
      </CinematicResumeInterlude>
    </div>
  </main></ErrorBoundary>;
}
