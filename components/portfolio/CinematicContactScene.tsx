"use client";

import Image from "next/image";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { LuArrowUpRight as ArrowUpRight } from "react-icons/lu";
import { ContactForm } from "@/components/ContactForm";
import { ContactNumbersDisplay } from "@/components/ContactNumbersDisplay";
import type { Profile } from "@/types/portfolio";

type CallToAction = { title: string; description: string; email: string };

export function CinematicContactScene({
  data,
  contactNumbers,
  chapter = "07",
  chapterCount = "07",
}: {
  data: CallToAction;
  contactNumbers?: Profile["contact_numbers"];
  chapter?: string;
  chapterCount?: string;
}) {
  const ref = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const imageScale = useTransform(scrollYProgress, [0, 1], reducedMotion ? [1.02, 1.06] : [1.04, 1.24]);
  const imageX = useTransform(scrollYProgress, [0, 1], reducedMotion ? ["0vw", "-1vw"] : ["4vw", "-7vw"]);
  const imageY = useTransform(scrollYProgress, [0, 1], reducedMotion ? ["1vh", "-1vh"] : ["7vh", "-8vh"]);
  const copyX = useTransform(scrollYProgress, [0, 0.28, 0.78, 1], reducedMotion ? ["0.4rem", "0rem", "0rem", "-0.4rem"] : ["-4vw", "0vw", "0vw", "-1.5vw"]);
  const copyY = useTransform(scrollYProgress, [0, 0.28, 0.78, 1], reducedMotion ? ["0.4rem", "0rem", "0rem", "-0.4rem"] : ["4vh", "0vh", "0vh", "-2vh"]);
  // The form is interactive content: keep it present on direct #contact jumps
  // and while mobile visitors scroll down through its fields to submit.
  const copyOpacity = useTransform(scrollYProgress, [0, 0.22, 0.78, 1], reducedMotion ? [0.96, 1, 1, 0.96] : [0.84, 1, 1, 0.84]);
  const titleReveal = useTransform(
    scrollYProgress,
    reducedMotion ? [0, 0.28, 1] : [0.08, 0.34, 0.78, 1],
    reducedMotion
      ? ["inset(0 12% 0 0)", "inset(0 0 0 0)", "inset(0 0 0 0)"]
      : ["inset(0 100% 0 0)", "inset(0 0 0 0)", "inset(0 0 0 0)", "inset(0 0 0 0)"],
  );
  const formX = useTransform(scrollYProgress, [0, 0.34, 0.8, 1], reducedMotion ? ["0.4rem", "0rem", "0rem", "0.4rem"] : ["4vw", "0vw", "0vw", "1.5vw"]);
  const formY = useTransform(scrollYProgress, [0, 0.34, 0.8, 1], reducedMotion ? ["0.4rem", "0rem", "0rem", "0.4rem"] : ["3vh", "0vh", "0vh", "1.5vh"]);
  const formOpacity = useTransform(scrollYProgress, [0, 0.3, 0.8, 1], reducedMotion ? [0.98, 1, 1, 0.98] : [0.9, 1, 1, 0.9]);
  const lightX = useTransform(scrollYProgress, [0, 1], reducedMotion ? ["-12vw", "12vw"] : ["-75vw", "75vw"]);
  const lightOpacity = useTransform(scrollYProgress, [0, 0.18, 0.76, 1], reducedMotion ? [0, 0.1, 0.1, 0] : [0, 0.72, 0.25, 0]);
  const formLine = useTransform(scrollYProgress, [0, 0.4, 0.82, 1], [0, 1, 1, 1]);

  return (
    <section
      ref={ref}
      id="contact"
      data-chapter="contact"
      className="cinematic-contact-scene"
      style={{ height: "170svh" }}
      aria-label="Start a conversation"
    >
      <div className="cinematic-contact-stage">
        <motion.div className="cinematic-contact-art" aria-hidden="true" style={{ scale: imageScale, x: imageX, y: imageY }}>
          <Image src="/images/cinematic-contact-v2.webp" alt="" fill sizes="100vw" quality={74} draggable={false} />
        </motion.div>
        <div className="cinematic-contact-grade" aria-hidden="true" />
        <motion.div className="cinematic-contact-light" aria-hidden="true" style={{ x: lightX, opacity: lightOpacity }} />
        <div className="cinematic-contact-topline">
          <p><span>{chapter}</span> / The next scene</p>
          <span>Every good thing starts somewhere</span>
        </div>
        <div className="cinematic-contact-content">
          <motion.div className="cinematic-contact-copy" style={{ opacity: copyOpacity, x: copyX, y: copyY }}>
            <p className="cinematic-contact-kicker">Tell me what you want to make possible</p>
            <motion.h2 style={{ clipPath: titleReveal }}>{data.title || "Have a project in mind?"}</motion.h2>
            <p className="cinematic-contact-description">{data.description || "Tell me what you are working on and where you want to take it."}</p>
            {data.email && <a className="cinematic-contact-email" href={`mailto:${data.email}`}>{data.email}<ArrowUpRight size={17} /></a>}
            {contactNumbers && contactNumbers.length > 0 && <div className="cinematic-contact-numbers"><ContactNumbersDisplay contactNumbers={contactNumbers} /></div>}
          </motion.div>
          <motion.div className="cinematic-contact-form-wrap" style={{ opacity: formOpacity, x: formX, y: formY }}>
            <motion.span className="cinematic-contact-form-line cinematic-contact-form-line--vertical" aria-hidden="true" style={{ scaleY: formLine }} />
            <motion.span className="cinematic-contact-form-line cinematic-contact-form-line--horizontal" aria-hidden="true" style={{ scaleX: formLine }} />
            <ContactForm compact />
          </motion.div>
        </div>
        <div className="cinematic-contact-footer">
          <span>{chapter} / {chapterCount} <i>—</i> The conversation</span>
          <span>Take your time <b aria-hidden="true">↓</b></span>
        </div>
        <div className="cinematic-contact-progress" aria-hidden="true"><motion.span style={{ scaleX: scrollYProgress }} /></div>
      </div>
    </section>
  );
}
