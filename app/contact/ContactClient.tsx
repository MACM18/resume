"use client";

import { LuArrowUpRight as ArrowUpRight } from "react-icons/lu";
import { DomainNotClaimed } from "@/components/DomainNotClaimed";
import type { Profile } from "@/types/portfolio";
import { CinematicArtwork } from "@/components/portfolio/CinematicArtwork";
import { ScrollStoryFrame } from "@/components/portfolio/ScrollStoryFrame";
import { CinematicContactScene } from "@/components/portfolio/CinematicContactScene";

export default function ContactClient({ initialProfile }: { initialProfile: Profile; hostname: string }) {
  if (!initialProfile) return <DomainNotClaimed />;
  const homeData = initialProfile.home_page_data;
  return <main className="portfolio-page relative min-h-screen overflow-x-clip">
    <CinematicContactScene
      data={homeData?.callToAction || { title: "Let's make something useful.", description: "Have a project, idea, or opportunity in mind? Share a little context and I’ll get back to you soon.", email: "" }}
      contactNumbers={initialProfile.contact_numbers}
    />
    <section className="cinematic-studio-invite relative isolate flex min-h-[82svh] items-center overflow-hidden px-6 py-24 md:px-16">
      <CinematicArtwork variant="skills" className="cinematic-studio-invite-art" />
      <div aria-hidden="true" className="cinematic-studio-invite-shade" />
      <ScrollStoryFrame className="cinematic-studio-invite-copy relative z-10 mx-auto w-full max-w-[1600px]">
        <p className="cinematic-overline"><span>MACM</span> / Building for business</p>
        <h2>Digital work,<br />made useful.</h2>
        <p>At macm.lk, design and development come together for businesses that need a clear, maintainable digital presence.</p>
        <a href="https://macm.lk" target="_blank" rel="noopener noreferrer">Explore MACM Studio <ArrowUpRight size={17} /></a>
      </ScrollStoryFrame>
    </section>
  </main>;
}
