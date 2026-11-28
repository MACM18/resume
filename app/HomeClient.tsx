import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  ExternalLink,
  Github,
  Sparkles,
} from "lucide-react";
import { DomainNotClaimed } from "@/components/DomainNotClaimed";
import { Button } from "@/components/ui/button";
import { ErrorBoundary } from "@/components/ui/error-boundary";
import { SaveContactButton } from "@/components/SaveContactButton";
import { ChapterArt } from "@/components/portfolio/ChapterArt";
import { CinematicArtwork } from "@/components/portfolio/CinematicArtwork";
import { ScrollStoryFrame } from "@/components/portfolio/ScrollStoryFrame";
import { ProjectParallaxImage } from "@/components/portfolio/ProjectParallaxImage";
import { ContactForm } from "@/components/ContactForm";
import { generateStructuredData, serializeJsonLd } from "@/lib/seo";
import { getDynamicIcon } from "@/lib/icons";
import { projectImageUrl } from "@/lib/project-images";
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
    <section id='intro' data-chapter='intro' className='story-hero relative isolate overflow-hidden border-b border-foreground/10'>
      <div
        aria-hidden='true'
        className='pointer-events-none absolute inset-0 -z-10 opacity-70'
      >
        <div className='absolute left-[8%] top-[18%] h-72 w-72 rounded-full bg-primary/10 blur-[120px]' />
        <div className='absolute bottom-[8%] right-[4%] h-96 w-96 rounded-full bg-secondary/10 blur-[140px]' />
        <div className='absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.08),transparent_42%)]' />
      </div>

      <CinematicArtwork variant='opening' className='cinematic-artwork--hero' />
      <ChapterArt className='hero-svg-scene' />
      <div className='mx-auto grid min-h-[min(800px,calc(100svh-2rem))] max-w-7xl items-center gap-12 px-6 pb-16 pt-28 lg:grid-cols-[minmax(0,1.05fr)_minmax(320px,0.95fr)] lg:gap-20 lg:pb-20 lg:pt-32'>
        <div className='max-w-3xl'>
          {data.availability_status?.show && (
            <Reveal>
              <div className='mb-8 inline-flex items-center gap-2 border-b border-primary/30 pb-2 text-sm font-medium text-foreground/70'>
                <span className='relative flex h-2.5 w-2.5'>
                  <span className='absolute inline-flex h-full w-full animate-ping rounded-full bg-primary/60' />
                  <span className='relative inline-flex h-2.5 w-2.5 rounded-full bg-primary' />
                </span>
                {data.availability_status.message}
              </div>
            </Reveal>
          )}

          <Reveal delay={0.05}>
            <p className='mb-5 text-sm font-medium uppercase tracking-[0.24em] text-foreground/45'>
              Independent digital builder
            </p>
          </Reveal>

          <Reveal delay={0.1}>
            <h1 className='max-w-4xl text-5xl font-semibold leading-[0.98] tracking-[-0.06em] text-foreground sm:text-6xl md:text-7xl lg:text-8xl'>
              {data.name}
              <span className='mt-5 block max-w-2xl text-2xl font-light leading-tight tracking-[-0.03em] text-foreground/65 sm:text-3xl md:text-4xl'>
                {data.tagline}
              </span>
            </h1>
          </Reveal>

          <Reveal delay={0.16}>
            <p className='mt-8 max-w-xl text-lg leading-8 text-foreground/65 md:text-xl'>
              {intro}
            </p>
          </Reveal>

          <Reveal delay={0.22}>
            <div className='mt-10 flex flex-wrap items-center gap-3'>
              <Button
                asChild
                size='lg'
                className='h-12 rounded-full px-7 text-base shadow-[0_0_30px_hsl(var(--primary)/0.18)]'
              >
                <Link href='#contact'>
                  Start a Project <ArrowUpRight size={18} />
                </Link>
              </Button>
              <Button
                asChild
                variant='outline'
                size='lg'
                className='h-12 rounded-full border-foreground/20 bg-transparent px-7 text-base hover:border-primary/50 hover:bg-primary/5'
              >
                <Link href='#work'>
                  View Selected Work <ArrowRight size={18} />
                </Link>
              </Button>
              <SaveContactButton
                fullName={data.name}
                email={data.callToAction.email}
                phone={profile.contact_numbers?.[0]?.number}
                url={`https://${hostname}`}
                photo={profile.avatar_url || undefined}
              />
            </div>
          </Reveal>

          {socialLinks.length > 0 && (
            <Reveal delay={0.28}>
              <div className='mt-10 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-foreground/50'>
                {socialLinks.slice(0, 4).map((social) => {
                  const Icon = getDynamicIcon(social.icon);
                  if (!Icon) return null;

                  return (
                    <a
                      key={`${social.platform}-${social.href}`}
                      href={social.href}
                      target='_blank'
                      rel='noopener noreferrer'
                      className='inline-flex items-center gap-2 transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-4 focus-visible:ring-offset-background'
                    >
                      <Icon className='h-4 w-4' aria-hidden='true' />
                      {social.display_label || social.platform}
                    </a>
                  );
                })}
              </div>
            </Reveal>
          )}
        </div>

        <Reveal className='relative mx-auto w-full max-w-[460px] lg:ml-auto' delay={0.12}>
          <div className='relative'>
            <div className='absolute -inset-4 rounded-[2.25rem] border border-primary/20' />
            <div className='absolute -bottom-5 -left-5 h-28 w-28 rounded-full border border-primary/30 bg-primary/5 blur-[1px]' />
            <div className='absolute -right-4 top-10 h-20 w-20 rounded-full border border-secondary/30' />
            <div className='relative aspect-[4/5] overflow-hidden rounded-[2rem] border border-foreground/15 bg-background/35 shadow-2xl shadow-black/30'>
              {profile.avatar_url ? (
                <Image
                  src={profile.avatar_url}
                  alt={`${data.name} portrait`}
                  fill
                  priority
                  sizes='(max-width: 1024px) 80vw, 460px'
                  className='object-cover'
                  style={{
                    objectPosition: `${profile.avatar_position?.x ?? 50}% ${profile.avatar_position?.y ?? 50}%`,
                    transform: `scale(${(profile.avatar_zoom ?? 100) / 100})`,
                    transformOrigin: `${profile.avatar_position?.x ?? 50}% ${profile.avatar_position?.y ?? 50}%`,
                  }}
                />
              ) : (
                <div className='flex h-full items-end bg-gradient-to-br from-primary/20 via-background/50 to-secondary/20 p-8'>
                  <p className='max-w-xs text-3xl font-medium tracking-tight text-foreground/80'>
                    Thoughtful products. Useful technology.
                  </p>
                </div>
              )}
              <div className='absolute inset-0 bg-gradient-to-t from-background/65 via-transparent to-transparent' />
              <div className='absolute bottom-6 left-6 right-6 flex items-end justify-between gap-4 text-sm'>
                <span className='max-w-[14rem] text-foreground/75'>
                  Strategy, design, and engineering in one thoughtful process.
                </span>
                <span className='text-primary'>01 / STORY</span>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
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
          <div
            key={`${item.title}-${index}`}
            className='md:border-r md:border-foreground/10 md:px-8 last:border-0'
          >
            <p className='text-2xl font-semibold tracking-tight text-primary'>
              {item.metric}
            </p>
            <p className='mt-1 text-sm font-medium text-foreground/75'>{item.title}</p>
            <p className='mt-1 text-xs uppercase tracking-[0.15em] text-foreground/40'>
              {item.subtitle}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

function SelectedWork({ projects }: { projects: Project[] }) {
  if (projects.length === 0) {
    return (
      <section className='mx-auto max-w-7xl px-6'>
        <div className='border-y border-foreground/10 py-16'>
          <SectionIntro
            eyebrow='Selected work'
            title='The next case study starts here.'
            description='Explore the projects page for the latest work and experiments.'
          />
          <Button asChild variant='outline' className='rounded-full border-foreground/20'>
            <Link href='/projects'>Explore Projects <ArrowRight size={16} /></Link>
          </Button>
        </div>
      </section>
    );
  }

  return (
    <section id='work' data-chapter='work' className='cinematic-section cinematic-section--work mx-auto max-w-7xl scroll-mt-28 px-6'>
      <CinematicArtwork variant='work' className='cinematic-artwork--work' />
      <Reveal>
        <div className='chapter-heading-art'><ChapterArt variant='work' className='chapter-svg-mark' /><span>03 / Selected work</span></div>
        <SectionIntro
          eyebrow='Selected work'
          title='A few things I have helped bring to life.'
          description='A curated selection of projects where clarity, craft, and measurable usefulness meet.'
        />
      </Reveal>

      <div className='story-project-grid grid gap-16'>
        {projects.map((project, index) => {
          const isLead = index === 0;
          const image = projectImageUrl(project.image);
          const imageAlt = `${project.title} project preview`;

          return (
            <Reveal key={project.id} delay={index * 0.06} className='cinematic-project-frame'>
              <article data-project-card className={`cinematic-project-card group ${isLead ? 'cinematic-project-card--lead' : ''}`}>
                <Link
                  href={`/projects/${project.id}`}
                  className={`cinematic-project-visual relative block overflow-hidden ${image ? (isLead ? 'min-h-[380px] lg:min-h-[560px]' : 'min-h-[320px]') : 'flex min-h-[260px] flex-col items-start justify-between gap-6 px-7 py-8 md:px-10 md:py-12'}`}
                  aria-label={`View ${project.title} project`}
                >
                  {image ? (
                    <>
                      <ProjectParallaxImage
                        src={image}
                        alt={imageAlt}
                        priority={index === 0}
                        sizes={isLead ? '(max-width: 1024px) 100vw, 58vw' : '(max-width: 768px) 100vw, 50vw'}
                      />
                      <div className='absolute inset-0 bg-gradient-to-t from-black/60 via-black/5 to-transparent' />
                    </>
                  ) : (
                    <>
                      <span className='cinematic-project-index'>{String(index + 1).padStart(2, "0")} <span>/ {project.featured ? 'Featured project' : 'Case study'}</span></span>
                      <span className='cinematic-project-open'>Explore case study <ArrowUpRight size={18} aria-hidden='true' /></span>
                    </>
                  )}
                  {project.featured && image && (
                    <span className='absolute left-5 top-5 rounded-full border border-white/20 bg-black/20 px-3 py-1 text-xs font-medium text-white backdrop-blur-md'>
                      Featured
                    </span>
                  )}
                  {image && (<>
                    <span className='cinematic-project-index cinematic-project-index--on-image'>0{index + 1} <span>/ {project.featured ? 'Featured project' : 'Case study'}</span></span>
                    <span className='cinematic-project-open cinematic-project-open--on-image'>Explore <ArrowUpRight size={18} aria-hidden='true' /></span>
                  </>)}
                </Link>

                <div className='flex flex-col justify-between p-6 md:p-8 lg:p-10'>
                  <div>
                    <div className='mb-5 flex items-start justify-between gap-4'>
                      <h3 className='cinematic-project-title text-2xl font-semibold tracking-tight text-foreground md:text-3xl'>
                        {project.title}
                      </h3>
                      <ArrowUpRight className='mt-1 h-5 w-5 shrink-0 text-primary transition-transform group-hover:-translate-y-1 group-hover:translate-x-1' />
                    </div>
                    <p className='leading-7 text-foreground/60'>
                      {project.description}
                    </p>
                  </div>

                  <div className='mt-8'>
                    <div className='mb-6 flex flex-wrap gap-2'>
                      {project.tech.slice(0, 5).map((tech) => (
                        <span key={tech} className='rounded-full border border-foreground/10 bg-foreground/[0.035] px-3 py-1.5 text-xs text-foreground/60 transition-colors group-hover:border-primary/25'>
                          {tech}
                        </span>
                      ))}
                    </div>
                    <div className='flex flex-wrap items-center gap-3'>
                      <Button asChild size='sm' className='rounded-full'>
                        <Link href={`/projects/${project.id}`}>View Case Study <ArrowRight size={15} /></Link>
                      </Button>
                      {project.demo_url && (
                        <a
                          href={project.demo_url}
                          target='_blank'
                          rel='noopener noreferrer'
                          className='inline-flex items-center gap-1 text-sm text-foreground/55 transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-4 focus-visible:ring-offset-background'
                        >
                          Live demo <ExternalLink size={14} />
                        </a>
                      )}
                      {project.github_url && (
                        <a
                          href={project.github_url}
                          target='_blank'
                          rel='noopener noreferrer'
                          className='inline-flex items-center gap-1 text-sm text-foreground/55 transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-4 focus-visible:ring-offset-background'
                        >
                          Source <Github size={14} />
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </article>
            </Reveal>
          );
        })}
      </div>

    </section>
  );
}

function CapabilitiesSection({ data }: { data: HomeData }) {
  if (data.technicalExpertise.length === 0) return null;

  return (
    <section id='skills' data-chapter='skills' className='cinematic-section cinematic-skills mx-auto max-w-7xl scroll-mt-28 px-6'>
      <Reveal>
        <SectionIntro
          eyebrow='Capabilities'
          title='A practical mix of strategy, design, and engineering.'
          description='The tools change from project to project. The focus stays on making the outcome clearer, more useful, and easier to grow.'
        />
      </Reveal>
      <div className='grid gap-x-8 gap-y-10 border-t border-foreground/10 pt-8 sm:grid-cols-2 lg:grid-cols-4'>
        {data.technicalExpertise.map((category, index) => (
          <Reveal key={category.name} delay={index * 0.05}>
            <div className='border-l border-primary/40 pl-5'>
              <div className='mb-4 flex items-center gap-2 text-primary'>
                <Sparkles size={15} />
                <h3 className='text-sm font-semibold uppercase tracking-[0.16em]'>{category.name}</h3>
              </div>
              <div className='flex flex-wrap gap-x-3 gap-y-2'>
                {category.skills.map((skill) => (
                  <span key={skill} className='text-sm text-foreground/60'>
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function AboutTeaser({ data }: { data: HomeData }) {
  return (
    <section id='story' data-chapter='story' className='cinematic-section cinematic-section--story mx-auto max-w-7xl scroll-mt-28 px-6'>
      <Reveal>
        <div className='cinematic-story-card grid overflow-hidden rounded-[2rem] border border-foreground/10 bg-gradient-to-br from-primary/10 via-background/30 to-secondary/10 lg:grid-cols-[0.8fr_1.2fr]'>
          <div className='relative border-b border-foreground/10 p-8 md:p-12 lg:border-b-0 lg:border-r'>
            <ChapterArt variant='story' className='chapter-svg-mark story-svg-mark' />
            <p className='text-xs font-semibold uppercase tracking-[0.24em] text-primary'>
              A little context
            </p>
            <h2 className='mt-5 text-3xl font-semibold tracking-tight md:text-4xl'>
              Good work starts with understanding the problem.
            </h2>
          </div>
          <div className='flex flex-col justify-between p-8 md:p-12'>
            <p className='max-w-2xl text-lg leading-8 text-foreground/65'>
              {data.about_card_description || data.about_subtitle || "I care about the details that make a digital experience feel simple, confident, and genuinely useful."}
            </p>
            <div className='mt-8'>
              <Button asChild variant='outline' className='rounded-full border-foreground/20'>
                <Link href='#proof'>How I got here <ArrowUpRight size={16} /></Link>
              </Button>
            </div>
          </div>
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
            {data.achievements.slice(0, 3).map((achievement) => (
              <div key={achievement.title} className='flex gap-4'>
                <p className='min-w-16 text-2xl font-semibold tracking-tight text-primary'>
                  {achievement.metric}
                </p>
                <div>
                  <h3 className='font-medium text-foreground/80'>{achievement.title}</h3>
                  <p className='mt-1 text-sm leading-6 text-foreground/50'>{achievement.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Reveal>
    </section>
  );
}

function HomeCTA({ data }: { data: HomeData }) {
  return (
    <section id='contact' data-chapter='contact' className='cinematic-section story-contact mx-auto max-w-7xl scroll-mt-28 px-6 pb-24'>
      <Reveal>
        <div className='story-contact-card'>
          <div className='story-contact-copy'>
            <CinematicArtwork variant='contact' className='cinematic-artwork--contact' />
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

      <main className='portfolio-page relative isolate overflow-hidden'>
        <HomeHero
          profile={profileData}
          data={homePageData}
          socialLinks={homePageData.socialLinks}
          hostname={hostname}
        />
        <div id='main-content' className='relative z-10 space-y-14 py-12 md:space-y-20 md:py-16'>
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
