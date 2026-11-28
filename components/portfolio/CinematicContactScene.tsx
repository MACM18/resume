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
}: {
  data: CallToAction;
  contactNumbers?: Profile["contact_numbers"];
}) {
  const ref = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const imageScale = useTransform(scrollYProgress, [0, 1], reducedMotion ? [1.02, 1.06] : [1.04, 1.2]);
  const imageX = useTransform(scrollYProgress, [0, 1], reducedMotion ? ["0vw", "-1vw"] : ["2vw", "-4vw"]);
  const imageY = useTransform(scrollYProgress, [0, 1], reducedMotion ? ["1vh", "-1vh"] : ["5vh", "-7vh"]);
  const copyX = useTransform(scrollYProgress, [0, 0.28, 0.78, 1], reducedMotion ? ["1rem", "0rem", "0rem", "-1rem"] : ["-9vw", "0vw", "0vw", "-4vw"]);
  const copyY = useTransform(scrollYProgress, [0, 0.28, 0.78, 1], reducedMotion ? ["1rem", "0rem", "0rem", "-1rem"] : ["10vh", "0vh", "0vh", "-5vh"]);
  const copyOpacity = useTransform(scrollYProgress, [0, 0.22, 0.78, 1], reducedMotion ? [0.36, 1, 1, 0.62] : [0, 1, 1, 0.12]);
  const formX = useTransform(scrollYProgress, [0, 0.34, 0.8, 1], reducedMotion ? ["1rem", "0rem", "0rem", "1rem"] : ["10vw", "0vw", "0vw", "5vw"]);
  const formY = useTransform(scrollYProgress, [0, 0.34, 0.8, 1], reducedMotion ? ["1rem", "0rem", "0rem", "1rem"] : ["8vh", "0vh", "0vh", "4vh"]);
  const formOpacity = useTransform(scrollYProgress, [0, 0.3, 0.8, 1], reducedMotion ? [0.4, 1, 1, 0.62] : [0, 1, 1, 0.08]);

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
        <svg className="cinematic-contact-thread" viewBox="0 0 1440 900" preserveAspectRatio="none" aria-hidden="true">
          <path className="cinematic-contact-thread-base" d="M120 720 C330 680 270 330 515 410 S850 630 1035 430 S1210 225 1450 250" />
          <motion.path className="cinematic-contact-thread-progress" d="M120 720 C330 680 270 330 515 410 S850 630 1035 430 S1210 225 1450 250" style={{ pathLength: scrollYProgress }} />
        </svg>
        <div className="cinematic-contact-topline">
          <p><span>07</span> / The next scene</p>
          <span>Every good thing starts somewhere</span>
        </div>
        <div className="cinematic-contact-content">
          <motion.div className="cinematic-contact-copy" style={{ opacity: copyOpacity, x: copyX, y: copyY }}>
            <p className="cinematic-contact-kicker">Tell me what you want to make possible</p>
            <h2>{data.title || "Have a project in mind?"}</h2>
            <p className="cinematic-contact-description">{data.description || "Tell me what you are working on and where you want to take it."}</p>
            {data.email && <a className="cinematic-contact-email" href={`mailto:${data.email}`}>{data.email}<ArrowUpRight size={17} /></a>}
            {contactNumbers && contactNumbers.length > 0 && <div className="cinematic-contact-numbers"><ContactNumbersDisplay contactNumbers={contactNumbers} /></div>}
          </motion.div>
          <motion.div className="cinematic-contact-form-wrap" style={{ opacity: formOpacity, x: formX, y: formY }}>
            <ContactForm compact />
          </motion.div>
        </div>
        <div className="cinematic-contact-footer">
          <span>07 / 07 <i>—</i> The conversation</span>
          <span>Take your time <b aria-hidden="true">↓</b></span>
        </div>
        <div className="cinematic-contact-progress" aria-hidden="true"><motion.span style={{ scaleX: scrollYProgress }} /></div>
      </div>
    </section>
  );
}
