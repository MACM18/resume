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
      <div className='cinematic-about-opening-copy'>
        <p className='cinematic-overline'><span>01</span> About the work</p>
        <h1>{data.title}</h1>
        <p className='cinematic-about-deck'>{data.subtitle}</p>
        <div className='cinematic-about-actions'>
          <Link href='/projects'>See the work <ArrowRight size={17} /></Link>
          <Link href='/contact'>Let&apos;s work together <ArrowUpRight size={18} /></Link>
        </div>
        {contactEmail && <a href={`mailto:${contactEmail}`} className='cinematic-about-email'><Mail size={15} />{contactEmail}</a>}
      </div>
      <span className='cinematic-about-chapter'>02 <i>/</i> The person behind the work</span>
    </section>
  );
}

function StorySection({ data }: { data: AboutPageData }) {
  const story = data.story.filter((paragraph) => paragraph.trim());

  return (
    <section className='cinematic-about-story mx-auto max-w-7xl px-6'>
      <CinematicArtwork variant='story' className='cinematic-artwork--story cinematic-about-story-art' />
      <AboutReveal>
        <AboutSectionIntro
          eyebrow='The story'
          title='The thinking behind the work.'
          description='A little context on the path, principles, and curiosity that shape each project.'
        />
      </AboutReveal>

      {story.length > 0 ? (
        <div className='grid gap-10 border-t border-foreground/10 pt-8 md:grid-cols-2 md:gap-16'>
          {story.map((paragraph, index) => (
            <AboutReveal key={`${paragraph.slice(0, 24)}-${index}`} delay={index * 0.06}>
              <div className='flex gap-5'>
                <span className='pt-1 text-sm font-medium text-primary'>0{index + 1}</span>
                <p className={`text-lg leading-8 text-foreground/70 ${index === 0 ? 'md:text-xl md:leading-9' : ''}`}>
                  {paragraph}
                </p>
              </div>
            </AboutReveal>
          ))}
        </div>
      ) : (
        <div className='border-t border-foreground/10 pt-8'>
          <p className='max-w-2xl text-lg leading-8 text-foreground/60'>
            More of the story is coming soon. In the meantime, explore the selected work and capabilities below.
          </p>
        </div>
      )}
    </section>
  );
}

function SkillsSection({ data }: { data: AboutPageData }) {
  if (data.skills.length === 0) return null;

  return (
    <section className='cinematic-about-skills mx-auto max-w-7xl px-6'>
      <CinematicArtwork variant='skills' className='cinematic-artwork--story cinematic-about-skills-art' />
      <AboutReveal>
        <AboutSectionIntro
          eyebrow='Ways of working'
          title='A flexible toolkit for meaningful digital products.'
          description='Capabilities are grouped by the kind of value they bring to a project, not just by the tools involved.'
        />
      </AboutReveal>

      <div className='grid gap-x-8 gap-y-10 border-t border-foreground/10 pt-8 sm:grid-cols-2 lg:grid-cols-3'>
        {data.skills.map((skillGroup, index) => {
          const IconComponent = skillGroup.icon ? getDynamicIcon(skillGroup.icon) : null;
          const Icon = IconComponent || Code;

          return (
            <AboutReveal key={`${skillGroup.category}-${index}`} delay={index * 0.05}>
              <div className='border-l border-primary/40 pl-5'>
                <div className='mb-5 flex items-center gap-3'>
                  <Icon className='h-5 w-5 text-primary' aria-hidden='true' />
                  <h3 className='text-lg font-semibold'>{skillGroup.category}</h3>
                </div>
                <div className='flex flex-wrap gap-x-3 gap-y-2'>
                  {skillGroup.items.map((skill) => (
                    <span key={skill} className='text-sm text-foreground/60'>
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </AboutReveal>
          );
        })}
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
    <section className='cinematic-about-contact mx-auto max-w-7xl px-6 pb-20'>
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
      <main className='portfolio-page relative overflow-hidden pb-8'>
        <AboutHero profile={profileData} data={aboutPageData} contactEmail={contactEmail} />
        <div className='cinematic-about-content space-y-16 py-12 md:space-y-24 md:py-16'>
          <StorySection data={aboutPageData} />
          <SkillsSection data={aboutPageData} />
          <ContactSection profile={profileData} data={aboutPageData} contactEmail={contactEmail} />
        </div>
      </main>
    </ErrorBoundary>
  );
};

export default AboutClient;
