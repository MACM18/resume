"use client";

import Image from "next/image";
import Link from "next/link";
import { LuArrowRight as ArrowRight, LuArrowUpRight as ArrowUpRight, LuCode as Code, LuMail as Mail } from "react-icons/lu";
import { DomainNotClaimed } from "@/components/DomainNotClaimed";
import { ErrorBoundary } from "@/components/ui/error-boundary";
import { Button } from "@/components/ui/button";
import { ContactNumbersDisplay } from "@/components/ContactNumbersDisplay";
import type { AboutPageData, Profile } from "@/types/portfolio";
import { getDynamicIcon } from "@/lib/icons";
import { ScrollStoryFrame } from "@/components/portfolio/ScrollStoryFrame";
import { CinematicArtwork } from "@/components/portfolio/CinematicArtwork";
import { CinematicOpeningFrame } from "@/components/portfolio/CinematicOpeningFrame";

function AboutReveal({
  children,
  className = "",
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  return <ScrollStoryFrame className={className} delay={delay}>{children}</ScrollStoryFrame>;
}

function AboutSectionIntro({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description?: string;
}) {
  return (
    <div className='mb-10 max-w-2xl'>
      <p className='mb-3 text-xs font-semibold uppercase tracking-[0.24em] text-primary'>
        {eyebrow}
      </p>
      <h2 className='text-3xl font-semibold tracking-tight md:text-5xl'>
        {title}
      </h2>
      {description && (
        <p className='mt-4 text-base leading-7 text-foreground/60 md:text-lg'>
          {description}
        </p>
      )}
    </div>
  );
}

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
    <section className='cinematic-about-opening relative isolate flex min-h-[100svh] items-end overflow-hidden'>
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
      <span className='cinematic-about-chapter'>02 <i>/</i> The person behind the work</span>
    </section>
  );
}

function StorySection({ data }: { data: AboutPageData }) {
  const story = data.story.filter((paragraph) => paragraph.trim());

  return (
    <section className='cinematic-about-story relative isolate overflow-hidden'>
      <CinematicArtwork variant='story' className='cinematic-artwork--story cinematic-about-story-art' />
      <div aria-hidden='true' className='cinematic-about-scene-shade' />
      <div className='cinematic-about-story-frame'>
      <AboutReveal className='cinematic-about-story-heading'>
        <AboutSectionIntro
          eyebrow='The story'
          title='The path that shaped the work.'
          description='A few moments and ideas that guide how I build.'
        />
      </AboutReveal>

      {story.length > 0 ? (
        <div className='cinematic-about-story-lines'>
          {story.map((paragraph, index) => (
            <AboutReveal key={`${paragraph.slice(0, 24)}-${index}`} className='cinematic-about-story-line' delay={index * 0.06}>
              <span>0{index + 1}</span>
              <p>{paragraph}</p>
            </AboutReveal>
          ))}
        </div>
      ) : (
        <div className='cinematic-about-story-empty'>
          <p>
            More of the story is coming soon. In the meantime, explore the selected work and capabilities below.
          </p>
        </div>
      )}
      </div>
    </section>
  );
}

function SkillsSection({ data }: { data: AboutPageData }) {
  if (data.skills.length === 0) return null;

  return (
    <section className='cinematic-about-skills relative isolate overflow-hidden'>
      <CinematicArtwork variant='skills' className='cinematic-artwork--story cinematic-about-skills-art' />
      <div aria-hidden='true' className='cinematic-about-skills-shade' />
      <div className='cinematic-about-skills-frame'>
      <AboutReveal className='cinematic-about-skills-heading'>
        <AboutSectionIntro
          eyebrow='Ways of working'
          title='A toolkit, in motion.'
          description='Different disciplines meet in the work: curiosity, craft, and a clear sense of what people need.'
        />
      </AboutReveal>

      <div className='cinematic-about-skill-sequence'>
        {data.skills.map((skillGroup, index) => {
          const IconComponent = skillGroup.icon ? getDynamicIcon(skillGroup.icon) : null;
          const Icon = IconComponent || Code;

          return (
            <AboutReveal className='cinematic-about-skill-reveal' key={`${skillGroup.category}-${index}`} delay={index * 0.05}>
              <article className='cinematic-about-skill-group'>
                <div className='cinematic-about-skill-title'>
                  <span>0{index + 1}</span>
                  <Icon aria-hidden='true' />
                  <h3>{skillGroup.category}</h3>
                </div>
                <div className='cinematic-about-skill-words'>
                  {skillGroup.items.map((skill) => (
                    <span key={skill}>{skill}</span>
                  ))}
                </div>
              </article>
            </AboutReveal>
          );
        })}
      </div>
      </div>
    </section>
  );
}

function ContactSection({
  profile,
  data,
  contactEmail,
}: {
  profile: Profile;
  data: AboutPageData;
  contactEmail: string;
}) {
  const hasContactNumbers = Boolean(profile.contact_numbers?.length);

  return (
    <section className='cinematic-about-contact'>
      <AboutReveal>
        <div className='cinematic-about-contact-card relative isolate overflow-hidden rounded-[2rem] border border-primary/20 p-8 md:p-12 lg:p-16'>
          <CinematicArtwork variant='contact' className='cinematic-artwork--contact' />
          <div aria-hidden='true' className='absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.14),transparent_45%)]' />
          <div className={`relative grid gap-10 ${hasContactNumbers ? 'lg:grid-cols-[0.9fr_1.1fr] lg:items-center' : ''}`}>
            <div>
              <p className='text-xs font-semibold uppercase tracking-[0.24em] text-primary'>
                Keep in touch
              </p>
              <h2 className='mt-5 max-w-xl text-4xl font-semibold tracking-tight md:text-6xl'>
                {data.callToAction.title || "Let's make something useful."}
              </h2>
              <p className='mt-5 max-w-xl text-lg leading-8 text-foreground/65'>
                {data.callToAction.description || "Have an idea, challenge, or opportunity to discuss? I would love to hear about it."}
              </p>
              <div className='mt-8 flex flex-wrap gap-3'>
                <Button asChild size='lg' className='h-12 rounded-full px-7'>
                  <Link href='/contact'>Start a Conversation <ArrowUpRight size={18} /></Link>
                </Button>
                {contactEmail && (
                  <Button asChild variant='outline' size='lg' className='h-12 rounded-full border-foreground/20 bg-transparent px-7'>
                    <a href={`mailto:${contactEmail}`}>Email Me <Mail size={16} /></a>
                  </Button>
                )}
              </div>
            </div>

            {hasContactNumbers && profile.contact_numbers && (
              <ContactNumbersDisplay contactNumbers={profile.contact_numbers} />
            )}
          </div>
        </div>
      </AboutReveal>
    </section>
  );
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
      <main className='portfolio-page relative overflow-hidden'>
        <AboutHero profile={profileData} data={aboutPageData} contactEmail={contactEmail} />
        <div className='cinematic-about-content'>
          <StorySection data={aboutPageData} />
          <SkillsSection data={aboutPageData} />
          <ContactSection profile={profileData} data={aboutPageData} contactEmail={contactEmail} />
        </div>
      </main>
    </ErrorBoundary>
  );
};

export default AboutClient;
