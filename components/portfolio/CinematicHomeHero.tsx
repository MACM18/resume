"use client";

import Link from "next/link";
import Image from "next/image";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { LuArrowDownRight as ArrowDownRight, LuArrowUpRight as ArrowUpRight, LuDownload as Download } from "react-icons/lu";
import { SaveContactButton } from "@/components/SaveContactButton";
import { ContactNumbersDisplay } from "@/components/ContactNumbersDisplay";
import { CinematicArtwork } from "@/components/portfolio/CinematicArtwork";
import { CinematicOpeningFrame } from "@/components/portfolio/CinematicOpeningFrame";
import { getDynamicIcon } from "@/lib/icons";
import { scrollToChapter } from "@/lib/scroll-to-chapter";
import type { Profile } from "@/types/portfolio";
import type { Project } from "@/types/portfolio";
import type { HomeData } from "@/app/HomeClient";
import { projectImageUrl } from "@/lib/project-images";

/** The first pinned scene of the portfolio film. */
export function CinematicHomeHero({
  profile,
  data,
  socialLinks,
  hostname,
  featuredProject,
}: {
  profile: Profile;
  data: HomeData;
  socialLinks: HomeData["socialLinks"];
  hostname: string;
  featuredProject?: Project;
}) {
  const sceneRef = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: sceneRef,
    offset: ["start start", "end end"],
  });
  const opticsScale = useTransform(scrollYProgress, [0, 1], reducedMotion ? [1, 1.04] : [0.82, 1.36]);
  const opticsRotate = useTransform(scrollYProgress, [0, 1], reducedMotion ? [0, -2] : [0, -12]);
  const opticsOpacity = useTransform(scrollYProgress, [0, 0.72, 1], [0.62, 0.38, 0]);
  const threadReveal = useTransform(scrollYProgress, [0.02, 0.82], [0, 1]);
  const threadGlow = useTransform(scrollYProgress, [0, 0.25, 0.78, 1], [0.15, 0.9, 0.65, 0]);
  const intro = data.about_card_description || "I help ambitious teams turn complex ideas into clear, useful digital experiences.";
  const titleWords = data.name.split(/\s+/).filter(Boolean);
  const mobileRole = data.tagline.split(/[|·•]/, 1)[0].trim() || data.tagline;
  const featuredImage = projectImageUrl(featuredProject?.image);

  return (
    <section
      ref={sceneRef}
      id="intro"
      data-chapter="intro"
      className="cinematic-opening relative isolate"
    >
      <div className="cinematic-opening-stage">
        <CinematicArtwork variant="hero" progress={scrollYProgress} className="cinematic-opening-art" />
        <div aria-hidden="true" className="cinematic-opening-shade" />
        <motion.div
          className="cinematic-opening-thread"
          aria-hidden="true"
          style={{ scale: opticsScale, rotate: opticsRotate, opacity: opticsOpacity }}
        >
          <svg viewBox="0 0 720 900" preserveAspectRatio="none">
            <defs>
              <linearGradient id="opening-thread-gradient" x1="0" x2="1" y1="0" y2="1">
                <stop offset="0%" stopColor="#579bff" />
                <stop offset="53%" stopColor="#d1e9ff" />
                <stop offset="100%" stopColor="#3d8dff" />
              </linearGradient>
            </defs>
            <motion.path className="cinematic-opening-thread-shadow" d="M790 122 C610 128 642 300 492 304 S302 203 285 357 S510 453 546 558 S406 722 196 782 S18 762 -52 813" style={{ pathLength: threadReveal }} />
            <motion.path className="cinematic-opening-thread-line" d="M790 122 C610 128 642 300 492 304 S302 203 285 357 S510 453 546 558 S406 722 196 782 S18 762 -52 813" style={{ pathLength: threadReveal }} />
            <motion.circle className="cinematic-opening-thread-light" cx="492" cy="304" r="5" style={{ opacity: threadGlow }} />
          </svg>
          <span>FOLLOW THE LINE <i>—</i> 01</span>
        </motion.div>
        <CinematicOpeningFrame progress={scrollYProgress} className="cinematic-opening-frame">
          <div className="cinematic-opening-topline">
            <span><b>MACM</b> <i aria-hidden="true">/</i> <span className="cinematic-opening-context">Independent digital practice <i aria-hidden="true">/</i> Sri Lanka</span></span>
            {data.availability_status?.show && <span className="cinematic-availability">{data.availability_status.message}</span>}
          </div>
          {featuredProject && (
            <Link
              className="cinematic-opening-mobile-feature"
              href="#work"
              onClick={(event) => scrollToChapter(event, "work")}
              aria-label={`Explore featured project: ${featuredProject.title}`}
            >
              {featuredImage ? (
                <Image src={featuredImage} alt="" fill sizes="(max-width: 767px) 42vw, 1px" priority={false} />
              ) : (
                <span className="cinematic-opening-mobile-feature-fallback" aria-hidden="true">
                  <b>{featuredProject.title.slice(0, 1)}</b>
                </span>
              )}
              <span className="cinematic-opening-mobile-feature-shade" aria-hidden="true" />
              <span className="cinematic-opening-mobile-feature-copy">
                <small>Selected work <i aria-hidden="true">·</i> 01</small>
                <strong>{featuredProject.title}</strong>
                <span>Explore project <ArrowDownRight size={14} aria-hidden="true" /></span>
              </span>
            </Link>
          )}
          <div className="cinematic-opening-copy">
            <p className="cinematic-overline"><span>01</span> First light <i aria-hidden="true">·</i> Design, systems, software</p>
            <h1 className="cinematic-opening-title" aria-label={data.name}>
              {titleWords.map((word, index) => (
                <span className="cinematic-opening-word" aria-hidden="true" key={`${word}-${index}`}>
                  <span style={{ animationDelay: `${180 + index * 130}ms` }}>{word}</span>{index < titleWords.length - 1 ? " " : null}
                </span>
              ))}
            </h1>
            <p className="cinematic-opening-tagline">{data.tagline}</p>
            <p className="cinematic-opening-mobile-role">{mobileRole}</p>
            <p className="cinematic-opening-intro">{intro}</p>
            <div className="cinematic-opening-actions">
              <Link href="#work" onClick={(event) => scrollToChapter(event, "work")}><span className="cinematic-opening-desktop-label">Enter the work</span><span className="cinematic-opening-mobile-label">View projects</span><ArrowDownRight size={18} /></Link>
              <Link href="#contact" onClick={(event) => scrollToChapter(event, "contact")}>Start a conversation <ArrowUpRight size={17} /></Link>
              <Link className="cinematic-opening-resume" href="/resume/download"><Download size={17} /> Download résumé</Link>
              <SaveContactButton
                fullName={data.name}
                email={data.callToAction.email}
                phone={profile.contact_numbers?.[0]?.number}
                url={`https://${hostname}`}
                photo={profile.avatar_url || undefined}
              />
            </div>
            <ContactNumbersDisplay contactNumbers={profile.contact_numbers || []} variant="compact" className="cinematic-opening-phone" />
            {socialLinks.length > 0 && (
              <div className="cinematic-opening-socials">
                {socialLinks.slice(0, 4).map((social) => {
                  const Icon = getDynamicIcon(social.icon);
                  if (!Icon) return null;
                  return (
                    <a
                      key={`${social.platform}-${social.href}`}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${social.display_label || social.platform} (opens in a new tab)`}
                    >
                      <Icon aria-hidden="true" />
                      <span className="cinematic-social-label">{social.display_label || social.platform}</span>
                    </a>
                  );
                })}
              </div>
            )}
          </div>
          <div className="cinematic-opening-foot">
            <span>01 <i aria-hidden="true">/</i> 07 <b>—</b> The opening sequence</span>
            <span className="cinematic-scroll-cue"><span /> Scroll to enter <b aria-hidden="true">↓</b></span>
          </div>
        </CinematicOpeningFrame>
        <div className="cinematic-opening-frame-edge" aria-hidden="true">
          <span>COL / 06°55&apos;N 79°51&apos;E</span>
          <span>CAM 01 <i>—</i> 24 FPS</span>
        </div>
      </div>
    </section>
  );
}
