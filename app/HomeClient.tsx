import Image from "next/image";
import Link from "next/link";
import { LuArrowDownRight as ArrowDownRight, LuArrowUpRight as ArrowUpRight, LuCircleCheck as CheckCircle2 } from "react-icons/lu";
import { DomainNotClaimed } from "@/components/DomainNotClaimed";
import { ErrorBoundary } from "@/components/ui/error-boundary";
import { SaveContactButton } from "@/components/SaveContactButton";
import { ChapterArt } from "@/components/portfolio/ChapterArt";
import { CinematicArtwork } from "@/components/portfolio/CinematicArtwork";
import { ScrollStoryFrame } from "@/components/portfolio/ScrollStoryFrame";
import { CinematicProjectSequence } from "@/components/portfolio/CinematicProjectSequence";
import { CinematicChapterRail } from "@/components/portfolio/CinematicChapterRail";
import { CinematicOpeningFrame } from "@/components/portfolio/CinematicOpeningFrame";
import { ContactForm } from "@/components/ContactForm";
import { generateStructuredData, serializeJsonLd } from "@/lib/seo";
import { getDynamicIcon } from "@/lib/icons";
import type { HomePageData, Profile, Project, WorkExperience } from "@/types/portfolio";

type HomeData = HomePageData & {
  about_card_description?: string;
  about_subtitle?: string;
  projects_card_description?: string;
  experience_card_description?: string;
  availability_status?: { show: boolean; message: string };
};

function Reveal({
  children,
  className = "",
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  return (
    <ScrollStoryFrame className={`story-reveal ${className}`} delay={delay}>
      {children}
    </ScrollStoryFrame>
  );
}

function SectionIntro({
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
      <h2 className='text-3xl font-semibold tracking-tight text-foreground md:text-5xl'>
        {title}
      </h2>
      {description && (
        <p className='mt-4 max-w-xl text-base leading-7 text-foreground/60 md:text-lg'>
          {description}
        </p>
      )}
    </div>
  );
}

function HomeHero({
  profile,
  data,
  socialLinks,
  hostname,
}: {
  profile: Profile;
  data: HomeData;
  socialLinks: HomeData["socialLinks"];
  hostname: string;
}) {
  const intro =
    data.about_card_description ||
    "I help ambitious teams turn complex ideas into clear, useful digital experiences.";

  return (
    <section id='intro' data-chapter='intro' className='cinematic-opening relative isolate overflow-hidden'>
      <CinematicArtwork variant='hero' className='cinematic-opening-art' />
      <div aria-hidden='true' className='cinematic-opening-shade' />
      <CinematicOpeningFrame className='cinematic-opening-frame'>
        <div className='cinematic-opening-topline'>
          <span>MACM / Independent digital builder</span>
          {data.availability_status?.show && <span className='cinematic-availability'>{data.availability_status.message}</span>}
        </div>
        <div className='cinematic-opening-copy'>
          <p className='cinematic-overline'><span>01</span> A story in digital craft</p>
          <h1 className='cinematic-opening-title'>{data.name}</h1>
          <p className='cinematic-opening-tagline'>{data.tagline}</p>
          <p className='cinematic-opening-intro'>{intro}</p>
          <div className='cinematic-opening-actions'>
            <Link href='#work'>Explore the work <ArrowDownRight size={18} /></Link>
            <Link href='#contact'>Begin a conversation <ArrowUpRight size={17} /></Link>
            <SaveContactButton fullName={data.name} email={data.callToAction.email} phone={profile.contact_numbers?.[0]?.number} url={`https://${hostname}`} photo={profile.avatar_url || undefined} />
          </div>
          {socialLinks.length > 0 && (
            <div className='cinematic-opening-socials'>
              {socialLinks.slice(0, 4).map((social) => {
                const Icon = getDynamicIcon(social.icon);
                if (!Icon) return null;
                return <a key={`${social.platform}-${social.href}`} href={social.href} target='_blank' rel='noopener noreferrer'><Icon aria-hidden='true' /><span>{social.display_label || social.platform}</span></a>;
              })}
            </div>
          )}
        </div>
        <div className='cinematic-opening-foot'>
          <span>Sri Lanka <i aria-hidden='true'>·</i> Available worldwide</span>
          <span className='cinematic-scroll-cue'><span /> Scroll to enter</span>
        </div>
      </CinematicOpeningFrame>
    </section>
  );
}

function HomeProofStrip({
  data,
  currentWork,
  projectCount,
}: {
  data: HomeData;
  currentWork: WorkExperience | null;
  projectCount: number;
}) {
  const proof = data.experienceHighlights.slice(0, 3);
  const fallbackProof = [
    { metric: projectCount > 0 ? `${projectCount}+` : "—", title: "Published projects", subtitle: "Selected work", description: "" },
    { metric: data.technicalExpertise.length > 0 ? `${data.technicalExpertise.length}+` : "—", title: "Capability areas", subtitle: "Technical breadth", description: "" },
  ];

  return (
    <section id='proof' data-chapter='proof' className='cinematic-proof scroll-mt-28 border-b border-foreground/10'>
      <div className='mx-auto grid max-w-7xl gap-8 px-6 py-8 md:grid-cols-[1.15fr_1fr_1fr_1fr] md:items-center md:gap-0'>
        <div className='flex items-start gap-3 md:border-r md:border-foreground/10 md:pr-8'>
          <CheckCircle2 className='mt-0.5 h-5 w-5 shrink-0 text-primary' />
          <div>
            <p className='text-xs font-semibold uppercase tracking-[0.2em] text-foreground/45'>
              Current focus
            </p>
            <p className='mt-1 font-medium text-foreground/80'>
              {currentWork?.position || "Building what matters next"}
            </p>
            {currentWork?.company && (
              <p className='text-sm text-foreground/50'>{currentWork.company}</p>
            )}
          </div>
        </div>

        {(proof.length > 0 ? proof : fallbackProof).map((item, index) => (
          <Reveal
            key={`${item.title}-${index}`}
            className='cinematic-proof-mark md:border-r md:border-foreground/10 md:px-8 last:border-0'
            delay={index * 0.06}
          >
            <p className='text-2xl font-semibold tracking-tight text-primary'>
              {item.metric}
            </p>
            <p className='mt-1 text-sm font-medium text-foreground/75'>{item.title}</p>
            <p className='mt-1 text-xs uppercase tracking-[0.15em] text-foreground/40'>
              {item.subtitle}
            </p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function SelectedWork({ projects }: { projects: Project[] }) {
  if (projects.length === 0) {
    return (
      <section id='work' data-chapter='work' className='cinematic-projects-empty'>
        <p className='cinematic-overline'><span>03</span> Selected work</p>
        <h2>The next chapter starts here.</h2>
        <p>New projects are taking shape. In the meantime, get in touch and tell me what you want to make possible.</p>
        <Link href='/contact'>Start a conversation <ArrowUpRight size={17} /></Link>
      </section>
    );
  }
  return <CinematicProjectSequence projects={projects} />;
}

function CapabilitiesSection({ data }: { data: HomeData }) {
  if (data.technicalExpertise.length === 0) return null;

  return (
    <section id='skills' data-chapter='skills' className='cinematic-section cinematic-skills scroll-mt-28'>
      <CinematicArtwork variant='skills' className='cinematic-artwork--story cinematic-skills-art' />
      <div className='cinematic-skills-frame'>
      <Reveal>
        <SectionIntro
          eyebrow='Capabilities'
          title='The craft behind the screen.'
          description='A connected set of skills, brought together to make useful things feel effortless.'
        />
      </Reveal>
      <div className='cinematic-skill-sequence'>
        {data.technicalExpertise.map((category, index) => (
          <Reveal key={category.name} delay={index * 0.05} className='cinematic-skill-reveal'>
            <article className='cinematic-skill-category'>
              <div className='cinematic-skill-category-title'>
                <span>{String(index + 1).padStart(2, '0')}</span>
                <h3>{category.name}</h3>
              </div>
              <div className='cinematic-skill-words'>
                {category.skills.map((skill, skillIndex) => (
                  <span key={skill} style={{ '--skill-index': skillIndex } as React.CSSProperties}>{skill}</span>
                ))}
              </div>
            </article>
          </Reveal>
        ))}
      </div>
      </div>
    </section>
  );
}

function AboutTeaser({ data }: { data: HomeData }) {
  return (
    <section id='story' data-chapter='story' className='cinematic-interlude relative isolate flex min-h-screen scroll-mt-28 items-center'>
      <CinematicArtwork variant='story' className='cinematic-interlude-art' />
      <div aria-hidden='true' className='cinematic-interlude-shade' />
      <Reveal className='cinematic-interlude-frame-reveal'>
      <div className='cinematic-interlude-frame'>
        <p className='cinematic-overline'><span>04</span> The person behind the work</p>
        <div className='cinematic-interlude-grid'>
          <h2>First, understand what matters.</h2>
          <div className='cinematic-interlude-copy'>
            <p>{data.about_card_description || data.about_subtitle || "I care about the details that make a digital experience feel simple, confident, and genuinely useful."}</p>
            <Link href='/about'>How I got here <ArrowUpRight size={18} /></Link>
          </div>
        </div>
        <ChapterArt variant='story' className='cinematic-interlude-trace' />
        <span className='cinematic-interlude-index'>04 <i>/</i> 06</span>
      </div>
      </Reveal>
    </section>
  );
}

function AchievementsRow({ data }: { data: HomeData }) {
  if (data.achievements.length === 0) return null;

  return (
    <section id='experience' className='cinematic-achievements mx-auto max-w-7xl scroll-mt-28 px-6'>
      <Reveal>
        <div className='border-y border-foreground/10 py-8'>
          <div className='mb-7 flex items-center gap-3'>
            <p className='text-xs font-semibold uppercase tracking-[0.24em] text-primary'>
              Proof points
            </p>
            <div className='h-px flex-1 bg-foreground/10' />
          </div>
          <div className='grid gap-6 md:grid-cols-3'>
            {data.achievements.slice(0, 3).map((achievement, index) => (
              <Reveal key={achievement.title} className='cinematic-achievement-reveal' delay={index * 0.07}>
              <div className='flex gap-4'>
                <p className='min-w-16 text-2xl font-semibold tracking-tight text-primary'>
                  {achievement.metric}
                </p>
                <div>
                  <h3 className='font-medium text-foreground/80'>{achievement.title}</h3>
                  <p className='mt-1 text-sm leading-6 text-foreground/50'>{achievement.description}</p>
                </div>
              </div>
              </Reveal>
            ))}
          </div>
        </div>
      </Reveal>
    </section>
  );
}

function HomeCTA({ data }: { data: HomeData }) {
  return (
    <section id='contact' data-chapter='contact' className='cinematic-section story-contact scroll-mt-28'>
      <CinematicArtwork variant='contact' className='cinematic-artwork--contact story-contact-art' />
      <div aria-hidden='true' className='story-contact-shade' />
      <Reveal>
        <div className='story-contact-card'>
          <div className='story-contact-copy'>
            <ChapterArt variant='contact' className='contact-svg-scene' />
            <p className='story-kicker'><span>06</span> / Start a conversation</p>
            <h2>{data.callToAction.title || "Have a project in mind?"}</h2>
            <p className='story-contact-description'>{data.callToAction.description || "Tell me what you are working on and where you want to take it."}</p>
            <div className='story-contact-aside'>
              <span className='story-contact-orbit' aria-hidden='true'><span /><span /><span /></span>
              <p>Good work starts with a clear problem.<br />Tell me what you want to make possible.</p>
            </div>
            {data.callToAction.email && <a className='story-email-link' href={`mailto:${data.callToAction.email}`}>{data.callToAction.email}<ArrowUpRight size={15} /></a>}
          </div>
          <div className='story-contact-form-wrap'><ContactForm compact /></div>
        </div>
      </Reveal>
    </section>
  );
}

export default function HomeClient({
  initialProfile,
  initialProjects,
  initialWork,
  hostname,
}: {
  initialProfile: Profile;
  initialProjects: Project[];
  initialWork: WorkExperience | null;
  hostname: string;
}) {
  const profileData = initialProfile;
  const structuredData = generateStructuredData(profileData, hostname);
  const raw = profileData.home_page_data;
  const homePageData: HomeData = {
    name: profileData.full_name || "Welcome",
    tagline: profileData.tagline || "My Portfolio",
    socialLinks: raw?.socialLinks || [],
    experienceHighlights: raw?.experienceHighlights || [],
    technicalExpertise: raw?.technicalExpertise || [],
    achievements: raw?.achievements || [],
    about_card_description: raw?.about_card_description,
    about_subtitle: profileData.about_page_data?.subtitle,
    projects_card_description: raw?.projects_card_description,
    experience_card_description: raw?.experience_card_description,
    availability_status: raw?.availability_status || {
      show: true,
      message: "Available for opportunities",
    },
    callToAction: raw?.callToAction || {
      title: "Have a project in mind?",
      description: "Tell me what you are working on and where you want to take it.",
      email: "",
    },
  };
  const selectedProjects = [
    ...initialProjects.filter((project) => project.featured),
    ...initialProjects.filter((project) => !project.featured),
  ];

  if (!profileData) {
    return <DomainNotClaimed />;
  }

  return (
    <ErrorBoundary>
      <script type='application/ld+json' dangerouslySetInnerHTML={{ __html: serializeJsonLd(structuredData.person) }} />
      <script type='application/ld+json' dangerouslySetInnerHTML={{ __html: serializeJsonLd(structuredData.website) }} />
      <script type='application/ld+json' dangerouslySetInnerHTML={{ __html: serializeJsonLd(structuredData.profilePage) }} />

      <main className='portfolio-page relative isolate'>
        <CinematicChapterRail />
        <HomeHero
          profile={profileData}
          data={homePageData}
          socialLinks={homePageData.socialLinks}
          hostname={hostname}
        />
        <div id='main-content' className='relative z-10'>
          <HomeProofStrip
            data={homePageData}
            currentWork={initialWork}
            projectCount={initialProjects.length}
          />
          <AchievementsRow data={homePageData} />
          <SelectedWork projects={selectedProjects} />
          <AboutTeaser data={homePageData} />
          <CapabilitiesSection data={homePageData} />
          <HomeCTA data={homePageData} />
        </div>
        <footer className='border-t border-foreground/10 px-6 py-5'>
          <div className='mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 text-xs text-foreground/55'>
            <span>© {new Date().getFullYear()} {homePageData.name}</span>
            <a href='https://macm.lk' target='_blank' rel='noopener noreferrer' className='inline-flex items-center gap-2 rounded-md px-2 py-1 transition-colors hover:bg-primary/5 hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring'>
              <Image src='https://cdn.macm.dev/macm-icon.webp' alt='' width={22} height={22} className='rounded' />
              <span>Built by MACM · macm.lk</span>
              <ArrowUpRight size={13} aria-hidden='true' />
            </a>
          </div>
        </footer>
      </main>
    </ErrorBoundary>
  );
}
