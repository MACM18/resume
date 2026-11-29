import Image from "next/image";
import Link from "next/link";
import { DomainNotClaimed } from "@/components/DomainNotClaimed";
import { ErrorBoundary } from "@/components/ui/error-boundary";
import { CinematicProjectSequence } from "@/components/portfolio/CinematicProjectSequence";
import { CinematicAchievementSequence } from "@/components/portfolio/CinematicAchievementSequence";
import { CinematicNarrativeSequence } from "@/components/portfolio/CinematicNarrativeSequence";
import { CinematicSkillsSequence } from "@/components/portfolio/CinematicSkillsSequence";
import { CinematicContactScene } from "@/components/portfolio/CinematicContactScene";
import { CinematicChapterRail } from "@/components/portfolio/CinematicChapterRail";
import { CinematicProofSequence } from "@/components/portfolio/CinematicProofSequence";
import { CinematicHomeHero } from "@/components/portfolio/CinematicHomeHero";
import { generateStructuredData, serializeJsonLd } from "@/lib/seo";
import type { HomePageData, Profile, Project, WorkExperience } from "@/types/portfolio";

export type HomeData = HomePageData & {
  about_card_description?: string;
  about_subtitle?: string;
  projects_card_description?: string;
  experience_card_description?: string;
  availability_status?: { show: boolean; message: string };
};

function HomeProofScene({
  data,
  currentWork,
  projectCount,
}: {
  data: HomeData;
  currentWork: WorkExperience | null;
  projectCount: number;
}) {
  return <CinematicProofSequence
    highlights={data.experienceHighlights}
    experienceDescription={data.experience_card_description}
    currentWork={currentWork}
    projectCount={projectCount}
    capabilityCount={data.technicalExpertise.length}
  />;
}

function SelectedWork({ projects, description }: { projects: Project[]; description?: string }) {
  if (projects.length === 0) {
    return (
      <section id='work' data-chapter='work' className='cinematic-projects-empty'>
        <p className='cinematic-overline'><span>04</span> Selected work</p>
        <h2>The next chapter starts here.</h2>
        <p>{description || "New projects are taking shape. In the meantime, get in touch and tell me what you want to make possible."}</p>
          <Link href='/#contact'>Start a conversation</Link>
      </section>
    );
  }
  return <CinematicProjectSequence projects={projects} chapterNumber="04" description={description} />;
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
  const homeExpertise = raw?.technicalExpertise || [];
  const aboutExpertise = profileData.about_page_data?.skills?.map((group) => ({
    name: group.category,
    skills: group.items,
  })) || [];
  const expertiseByName = new Map<string, { name: string; skills: string[] }>();
  for (const group of [...homeExpertise, ...aboutExpertise]) {
    const key = group.name.trim().toLocaleLowerCase();
    if (!key) continue;
    const existing = expertiseByName.get(key);
    if (existing) {
      existing.skills = Array.from(new Set([...existing.skills, ...group.skills].filter(Boolean)));
    } else {
      expertiseByName.set(key, { name: group.name, skills: [...group.skills] });
    }
  }
  const homePageData: HomeData = {
    name: profileData.full_name || "Welcome",
    tagline: profileData.tagline || "My Portfolio",
    socialLinks: raw?.socialLinks || [],
    experienceHighlights: raw?.experienceHighlights || [],
    technicalExpertise: Array.from(expertiseByName.values()),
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
  const aboutData = profileData.about_page_data;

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
        <CinematicHomeHero
          profile={profileData}
          data={homePageData}
          socialLinks={homePageData.socialLinks}
          hostname={hostname}
        />
        <div id='main-content' className='relative z-10'>
          <HomeProofScene
            data={homePageData}
            currentWork={initialWork}
            projectCount={initialProjects.length}
          />
          <CinematicAchievementSequence achievements={homePageData.achievements} />
          <SelectedWork projects={selectedProjects} description={homePageData.projects_card_description} />
          <CinematicNarrativeSequence
            id="story"
            chapter="05"
            eyebrow={aboutData?.title || "The story"}
            title={aboutData?.subtitle || "The path that shaped the work."}
            paragraphs={aboutData?.story || []}
          />
          <CinematicSkillsSequence expertise={homePageData.technicalExpertise} />
          <CinematicContactScene data={homePageData.callToAction} contactNumbers={profileData.contact_numbers} />
        </div>
        <footer className='cinematic-site-footer'>
          <div className='cinematic-site-footer-rule' aria-hidden='true'><span /></div>
          <div className='cinematic-site-footer-main'>
            <a href='https://macm.lk' target='_blank' rel='noopener noreferrer' className='cinematic-site-footer-brand'>
              <Image src='https://cdn.macm.dev/macm-icon.webp' alt='' width={42} height={42} className='rounded' />
              <span><b>MACM</b><small>Independent digital practice · Sri Lanka</small></span>
            </a>
            <a className='cinematic-site-footer-top' href='#intro'>Back to first light</a>
          </div>
          <div className='cinematic-site-footer-meta'>
            <span>© {new Date().getFullYear()} {homePageData.name}</span>
            <nav aria-label='Footer navigation'>
              <Link href='/#work'>Projects</Link>
              <Link href='/#story'>About</Link>
              <Link href='/#contact'>Contact</Link>
            </nav>
            <span>Designed and built by MACM</span>
          </div>
        </footer>
      </main>
    </ErrorBoundary>
  );
}
