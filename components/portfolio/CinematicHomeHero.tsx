"use client";

import Link from "next/link";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { LuArrowDownRight as ArrowDownRight, LuArrowUpRight as ArrowUpRight } from "react-icons/lu";
import { SaveContactButton } from "@/components/SaveContactButton";
import { CinematicArtwork } from "@/components/portfolio/CinematicArtwork";
import { CinematicOpeningFrame } from "@/components/portfolio/CinematicOpeningFrame";
import { getDynamicIcon } from "@/lib/icons";
import type { Profile } from "@/types/portfolio";
import type { HomeData } from "@/app/HomeClient";

/** The first pinned scene of the portfolio film. */
export function CinematicHomeHero({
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
  const sceneRef = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: sceneRef,
    offset: ["start start", "end end"],
  });
  const opticsScale = useTransform(scrollYProgress, [0, 1], reducedMotion ? [1, 1.04] : [0.82, 1.36]);
  const opticsRotate = useTransform(scrollYProgress, [0, 1], reducedMotion ? [0, -2] : [0, -12]);
  const opticsOpacity = useTransform(scrollYProgress, [0, 0.72, 1], [0.62, 0.38, 0]);
  const horizonLine = useTransform(scrollYProgress, [0, 0.72, 1], [0, 1, 1]);
  const intro = data.about_card_description || "I help ambitious teams turn complex ideas into clear, useful digital experiences.";
  const titleWords = data.name.split(/\s+/).filter(Boolean);

  return (
    <section
      ref={sceneRef}
      id="intro"
      data-chapter="intro"
      className="cinematic-opening relative isolate"
      style={{ height: "170svh" }}
    >
      <div className="cinematic-opening-stage">
        <CinematicArtwork variant="hero" progress={scrollYProgress} className="cinematic-opening-art" />
        <div aria-hidden="true" className="cinematic-opening-shade" />
        <motion.div
          className="cinematic-opening-optics"
          aria-hidden="true"
          style={{ scale: opticsScale, rotate: opticsRotate, opacity: opticsOpacity }}
        >
          <svg viewBox="0 0 720 900" preserveAspectRatio="none">
            <circle className="cinematic-opening-orbit cinematic-opening-orbit--outer" cx="490" cy="450" r="258" />
            <circle className="cinematic-opening-orbit cinematic-opening-orbit--inner" cx="490" cy="450" r="210" />
            <path className="cinematic-opening-focus-line" d="M490 146V754M186 450H694" />
            <path className="cinematic-opening-focus-corner" d="M330 192h-34v34M650 192h34v34M330 708h-34v-34M650 708h34v-34" />
            <circle className="cinematic-opening-focus-dot" cx="490" cy="450" r="5" />
          </svg>
          <span>01 <i>/</i> FIRST LIGHT</span>
        </motion.div>
        <motion.div className="cinematic-opening-horizon" aria-hidden="true" style={{ scaleX: horizonLine }} />
        <CinematicOpeningFrame progress={scrollYProgress} className="cinematic-opening-frame">
          <div className="cinematic-opening-topline">
            <span><b>MACM</b> <i aria-hidden="true">/</i> Colombo, Sri Lanka</span>
            {data.availability_status?.show && <span className="cinematic-availability">{data.availability_status.message}</span>}
          </div>
          <div className="cinematic-opening-copy">
            <p className="cinematic-overline"><span>01</span> The opening scene <i aria-hidden="true">·</i> Independent digital builder</p>
            <h1 className="cinematic-opening-title" aria-label={data.name}>
              {titleWords.map((word, index) => (
                <span className="cinematic-opening-word" aria-hidden="true" key={`${word}-${index}`}>
                  <span style={{ animationDelay: `${180 + index * 130}ms` }}>{word}</span>
                </span>
              ))}
            </h1>
            <p className="cinematic-opening-tagline">{data.tagline}</p>
            <p className="cinematic-opening-intro">{intro}</p>
            <div className="cinematic-opening-actions">
              <Link href="#work">Enter the work <ArrowDownRight size={18} /></Link>
              <Link href="#contact">Start a conversation <ArrowUpRight size={17} /></Link>
              <SaveContactButton
                fullName={data.name}
                email={data.callToAction.email}
                phone={profile.contact_numbers?.[0]?.number}
                url={`https://${hostname}`}
                photo={profile.avatar_url || undefined}
              />
            </div>
            {socialLinks.length > 0 && (
              <div className="cinematic-opening-socials">
                {socialLinks.slice(0, 4).map((social) => {
                  const Icon = getDynamicIcon(social.icon);
                  if (!Icon) return null;
                  return (
                    <a key={`${social.platform}-${social.href}`} href={social.href} target="_blank" rel="noopener noreferrer">
                      <Icon aria-hidden="true" />
                      <span>{social.display_label || social.platform}</span>
                    </a>
                  );
                })}
              </div>
            )}
          </div>
          <div className="cinematic-opening-foot">
            <span>01 <i aria-hidden="true">/</i> 07 <b>—</b> A portfolio in seven scenes</span>
            <span className="cinematic-scroll-cue"><span /> Scroll to move through the frame <b aria-hidden="true">↓</b></span>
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
