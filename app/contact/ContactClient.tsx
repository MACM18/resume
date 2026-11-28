"use client";

import { DomainNotClaimed } from "@/components/DomainNotClaimed";
import type { Profile } from "@/types/portfolio";
import { CinematicContactScene } from "@/components/portfolio/CinematicContactScene";
import { CinematicStudioInvite } from "@/components/portfolio/CinematicStudioInvite";
import { CinematicChapterRail } from "@/components/portfolio/CinematicChapterRail";

export default function ContactClient({ initialProfile }: { initialProfile: Profile; hostname: string }) {
  if (!initialProfile) return <DomainNotClaimed />;
  const homeData = initialProfile.home_page_data;
  return <main className="portfolio-page relative min-h-screen overflow-x-clip">
    <CinematicChapterRail chapters={[["contact", "Contact"], ["studio", "MACM Studio"]]} />
    <CinematicContactScene
      data={homeData?.callToAction || { title: "Let's make something useful.", description: "Have a project, idea, or opportunity in mind? Share a little context and I’ll get back to you soon.", email: "" }}
      contactNumbers={initialProfile.contact_numbers}
      chapter="01"
      chapterCount="02"
    />
    <CinematicStudioInvite chapter="02" chapterCount="02" />
  </main>;
}
