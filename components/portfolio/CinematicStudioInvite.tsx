"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { LuArrowUpRight as ArrowUpRight } from "react-icons/lu";
import { useRef } from "react";

/** A scroll-pinned final shot introducing MACM Studio. */
export function CinematicStudioInvite({ chapter = "08", chapterCount = "08" }: { chapter?: string; chapterCount?: string }) {
  const ref = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const imageScale = useTransform(scrollYProgress, [0, 1], reducedMotion ? [1.02, 1.05] : [1.08, 1.26]);
  const imageX = useTransform(scrollYProgress, [0, 1], reducedMotion ? ["0vw", "-1vw"] : ["5vw", "-7vw"]);
  const imageY = useTransform(scrollYProgress, [0, 1], reducedMotion ? ["0vh", "-1vh"] : ["7vh", "-8vh"]);
  const titleX = useTransform(scrollYProgress, [0, 0.28, 0.74, 1], reducedMotion ? ["1rem", "0rem", "0rem", "0rem"] : ["-8vw", "0vw", "0vw", "-2vw"]);
  const titleY = useTransform(scrollYProgress, [0, 0.28, 0.74, 1], reducedMotion ? ["1rem", "0rem", "0rem", "0rem"] : ["9vh", "0vh", "0vh", "-3vh"]);
  const titleOpacity = useTransform(scrollYProgress, [0, 0.24, 0.78, 1], reducedMotion ? [0.55, 1, 1, 0.8] : [0, 1, 1, 0.16]);
  const revealFirst = useTransform(scrollYProgress, [0.06, 0.34, 0.82, 1], ["inset(0 100% 0 0)", "inset(0 0 0 0)", "inset(0 0 0 0)", "inset(0 0 0 0)"]);
  const revealSecond = useTransform(scrollYProgress, [0.2, 0.48, 0.82, 1], ["inset(0 100% 0 0)", "inset(0 0 0 0)", "inset(0 0 0 0)", "inset(0 0 0 0)"]);
  const copyY = useTransform(scrollYProgress, [0, 0.42, 0.82, 1], reducedMotion ? [".5rem", "0rem", "0rem", "0rem"] : ["8vh", "0vh", "0vh", "3vh"]);
  const copyOpacity = useTransform(scrollYProgress, [0.08, 0.4, 0.82, 1], reducedMotion ? [0.5, 1, 1, 0.85] : [0, 1, 1, 0.08]);
  const lightX = useTransform(scrollYProgress, [0, 1], reducedMotion ? ["-10vw", "10vw"] : ["-70vw", "70vw"]);
  const lightOpacity = useTransform(scrollYProgress, [0, 0.16, 0.7, 1], reducedMotion ? [0, 0.1, 0.1, 0] : [0, 0.68, 0.22, 0]);

  return (
    <section
      ref={ref}
      id="studio"
      data-chapter="studio"
      className="cinematic-studio-invite"
      style={{ height: reducedMotion ? "125svh" : "170svh" }}
      aria-label="MACM Studio"
    >
      <div className="cinematic-studio-invite-stage">
        <motion.div className="cinematic-studio-invite-art" aria-hidden="true" style={{ scale: imageScale, x: imageX, y: imageY }}>
          <Image src="/images/cinematic-macm-studio-v1.webp" alt="" fill sizes="100vw" quality={74} draggable={false} />
        </motion.div>
        <div className="cinematic-studio-invite-shade" aria-hidden="true" />
        <motion.div className="cinematic-studio-invite-light" aria-hidden="true" style={{ x: lightX, opacity: lightOpacity }} />
        <div className="cinematic-studio-invite-topline">
          <p><span>MACM</span> / Independent digital studio</p>
          <span>Colombo <i>·</i> Worldwide</span>
        </div>
        <motion.div className="cinematic-studio-invite-copy" style={{ opacity: titleOpacity, x: titleX, y: titleY }}>
          <p className="cinematic-overline"><span>{chapter}</span> The work continues</p>
          <h2><motion.span style={{ clipPath: revealFirst }}>Digital work,</motion.span><motion.span style={{ clipPath: revealSecond }}>made useful.</motion.span></h2>
          <motion.p className="cinematic-studio-invite-description" style={{ opacity: copyOpacity, y: copyY }}>
            At macm.lk, design and development come together for businesses that need a clear, maintainable digital presence.
          </motion.p>
          <motion.div className="cinematic-studio-invite-action" style={{ opacity: copyOpacity, y: copyY }}>
            <Link href="https://macm.lk" target="_blank" rel="noopener noreferrer">Explore MACM Studio <ArrowUpRight size={18} /></Link>
            <span>Independent by design <i>—</i> Built to last</span>
          </motion.div>
        </motion.div>
        <div className="cinematic-studio-invite-footer">
          <span>{chapter} / {chapterCount} <i>—</i> End credits</span>
          <span>Scroll to close <b aria-hidden="true">↓</b></span>
        </div>
        <div className="cinematic-studio-invite-progress" aria-hidden="true"><motion.span style={{ scaleX: scrollYProgress }} /></div>
      </div>
    </section>
  );
}
