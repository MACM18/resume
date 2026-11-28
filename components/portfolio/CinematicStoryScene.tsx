"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { LuArrowUpRight as ArrowUpRight } from "react-icons/lu";
import { useRef } from "react";

export function CinematicStoryScene({ description }: { description: string }) {
  const ref = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const imageScale = useTransform(scrollYProgress, [0, 1], reducedMotion ? [1.03, 1.08] : [1.04, 1.3]);
  const imageX = useTransform(scrollYProgress, [0, 1], reducedMotion ? ["0vw", "-1vw"] : ["3vw", "-6vw"]);
  const imageY = useTransform(scrollYProgress, [0, 1], reducedMotion ? ["1vh", "-1vh"] : ["8vh", "-9vh"]);
  const headlineX = useTransform(scrollYProgress, [0, 0.26, 0.74, 1], reducedMotion ? ["1rem", "0rem", "0rem", "-1rem"] : ["-10vw", "0vw", "0vw", "-7vw"]);
  const headlineY = useTransform(scrollYProgress, [0, 0.26, 0.74, 1], reducedMotion ? ["1rem", "0rem", "0rem", "-1rem"] : ["12vh", "0vh", "0vh", "-10vh"]);
  const headlineOpacity = useTransform(scrollYProgress, [0, 0.24, 0.72, 1], reducedMotion ? [0.62, 1, 1, 0.65] : [0, 1, 1, 0]);
  const headlineScale = useTransform(scrollYProgress, [0, 0.26, 0.74, 1], reducedMotion ? [0.99, 1, 1, 0.99] : [0.84, 1, 1, 0.9]);
  const copyX = useTransform(scrollYProgress, [0, 0.34, 0.8, 1], reducedMotion ? ["1rem", "0rem", "0rem", "-1rem"] : ["9vw", "0vw", "0vw", "4vw"]);
  const copyY = useTransform(scrollYProgress, [0, 0.34, 0.8, 1], reducedMotion ? ["1rem", "0rem", "0rem", "-1rem"] : ["9vh", "0vh", "0vh", "-5vh"]);
  const copyOpacity = useTransform(scrollYProgress, [0, 0.32, 0.78, 1], reducedMotion ? [0.35, 1, 1, 0.6] : [0, 1, 1, 0.05]);
  const lineScale = useTransform(scrollYProgress, [0, 1], [0, 1]);
  const threadNodeScale = useTransform(scrollYProgress, [0.35, 0.5], [0.6, 1.3]);

  return (
    <section
      ref={ref}
      id="story"
      data-chapter="story"
      className="cinematic-story-scene"
      style={{ height: "180svh" }}
      aria-label="The person behind the work"
    >
      <div className="cinematic-story-stage">
        <motion.div className="cinematic-story-art" aria-hidden="true" style={{ scale: imageScale, x: imageX, y: imageY }}>
          <Image src="/images/cinematic-story-v2.webp" alt="" fill sizes="100vw" quality={74} draggable={false} />
        </motion.div>
        <svg className="cinematic-story-thread" viewBox="0 0 1440 900" preserveAspectRatio="none" aria-hidden="true">
          <path className="cinematic-story-thread-base" d="M1120 -40 C880 100 1330 205 1090 340 S900 570 1090 665 C1260 750 800 780 625 940" />
          <motion.path className="cinematic-story-thread-progress" d="M1120 -40 C880 100 1330 205 1090 340 S900 570 1090 665 C1260 750 800 780 625 940" style={{ pathLength: scrollYProgress }} />
          <motion.circle className="cinematic-story-thread-node" cx="1090" cy="340" r="7" style={{ scale: threadNodeScale }} />
        </svg>
        <div className="cinematic-story-grade" aria-hidden="true" />
        <div className="cinematic-story-topline">
          <p><span>05</span> / The person behind the work</p>
          <span>Colombo <i>·</i> Worldwide</span>
        </div>
        <motion.h2 className="cinematic-story-title" style={{ x: headlineX, y: headlineY, opacity: headlineOpacity, scale: headlineScale }}>
          First, understand<br />what matters.
        </motion.h2>
        <motion.div className="cinematic-story-copy" style={{ x: copyX, y: copyY, opacity: copyOpacity }}>
          <span>How I got here</span>
          <p>{description || "I care about the details that make a digital experience feel simple, confident, and genuinely useful."}</p>
          <Link href="/about">Continue the story <ArrowUpRight size={18} /></Link>
        </motion.div>
        <div className="cinematic-story-footer">
          <span>05 / 07 <i>—</i> Story</span>
          <span>Keep scrolling <b aria-hidden="true">↓</b></span>
        </div>
        <div className="cinematic-story-progress" aria-hidden="true"><motion.span style={{ scaleX: lineScale }} /></div>
      </div>
    </section>
  );
}
