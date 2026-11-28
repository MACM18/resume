"use client";

import Image from "next/image";
import Link from "next/link";
import { LuArrowRight as ArrowRight, LuArrowUpRight as ArrowUpRight, LuMail as Mail } from "react-icons/lu";
import { DomainNotClaimed } from "@/components/DomainNotClaimed";
import { ErrorBoundary } from "@/components/ui/error-boundary";
import type { AboutPageData, Profile } from "@/types/portfolio";
import { CinematicArtwork } from "@/components/portfolio/CinematicArtwork";
import { CinematicOpeningFrame } from "@/components/portfolio/CinematicOpeningFrame";
import { CinematicNarrativeSequence } from "@/components/portfolio/CinematicNarrativeSequence";
import { CinematicSkillsSequence } from "@/components/portfolio/CinematicSkillsSequence";
import { CinematicContactScene } from "@/components/portfolio/CinematicContactScene";
import { CinematicChapterRail } from "@/components/portfolio/CinematicChapterRail";

function AboutHero({
  profile,
  data,
  contactEmail,
}: {
  profile: Profile;
  data: AboutPageData;
  contactEmail: string;
}) {
  return (
    <section id='intro' data-chapter='intro' className='cinematic-about-opening relative isolate flex min-h-[100svh] items-end overflow-hidden'>
      {profile.avatar_url ? (
        <div className='cinematic-about-portrait' aria-hidden='true'>
          <Image
            src={profile.avatar_url}
            alt=''
            fill
            priority
            sizes='(max-width: 768px) 100vw, 65vw'
            className='object-cover'
            style={{
              objectPosition: `${profile.avatar_position?.x ?? 50}% ${profile.avatar_position?.y ?? 50}%`,
              transform: `scale(${(profile.avatar_zoom ?? 100) / 100})`,
              transformOrigin: `${profile.avatar_position?.x ?? 50}% ${profile.avatar_position?.y ?? 50}%`,
            }}
          />
        </div>
      ) : <CinematicArtwork variant='hero' className='cinematic-about-art' />}
      <div aria-hidden='true' className='cinematic-about-shade' />
      <CinematicOpeningFrame className='cinematic-about-opening-copy'>
        <p className='cinematic-overline'><span>01</span> About the work</p>
        <h1>{data.title}</h1>
        <p className='cinematic-about-deck'>{data.subtitle}</p>
        <div className='cinematic-about-actions'>
          <Link href='/projects'>See the work <ArrowRight size={17} /></Link>
          <Link href='/contact'>Let&apos;s work together <ArrowUpRight size={18} /></Link>
        </div>
        {contactEmail && <a href={`mailto:${contactEmail}`} className='cinematic-about-email'><Mail size={15} />{contactEmail}</a>}
      </CinematicOpeningFrame>
      <span className='cinematic-about-chapter'>01 <i>/</i> 04 — The person behind the work</span>
    </section>
  );
}

function StorySection({ data }: { data: AboutPageData }) {
  return <CinematicNarrativeSequence id="story" paragraphs={data.story} chapter="02" eyebrow="The story" title="The path that shaped the work." />;
}

function SkillsSection({ data }: { data: AboutPageData }) {
  if (data.skills.length === 0) return null;
  return <CinematicSkillsSequence expertise={data.skills.map(({ category, items }) => ({ name: category, skills: items }))} chapter="03" chapterCount="04" />;
}

function ContactSection({
  profile,
  data,
}: {
  profile: Profile;
  data: AboutPageData;
}) {
  return <CinematicContactScene data={data.callToAction} contactNumbers={profile.contact_numbers} chapter="04" chapterCount="04" />;
}

const AboutClient = ({
  initialProfile,
}: {
  initialProfile: Profile | null;
  hostname: string;
}) => {
  if (!initialProfile) {
    return <DomainNotClaimed />;
  }

  const profileData = initialProfile;
  const aboutPageData: AboutPageData = profileData.about_page_data || {
    title: "About Me",
    subtitle: profileData.tagline || "My Journey",
    story: [],
    skills: [],
    callToAction: {
      title: "Get in Touch",
      description: "Let's connect!",
      email: profileData.home_page_data?.callToAction?.email || "",
    },
  };
  const contactEmail =
    profileData.home_page_data?.callToAction?.email ||
    aboutPageData.callToAction?.email ||
    "";

  return (
    <ErrorBoundary>
      <main className='portfolio-page relative overflow-x-clip'>
        <CinematicChapterRail chapters={[["intro", "Opening"], ["story", "Story"], ["skills", "Craft"], ["contact", "Contact"]]} />
        <AboutHero profile={profileData} data={aboutPageData} contactEmail={contactEmail} />
        <div className='cinematic-about-content'>
          <StorySection data={aboutPageData} />
          <SkillsSection data={aboutPageData} />
          <ContactSection profile={profileData} data={aboutPageData} />
        </div>
      </main>
    </ErrorBoundary>
  );
};

export default AboutClient;
