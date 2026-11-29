"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { LuArrowUpRight as ArrowUpRight, LuMail as Mail } from "react-icons/lu";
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
  const reduceMotion = useReducedMotion();
  const reveal = reduceMotion
    ? { initial: false, whileInView: undefined, transition: undefined }
    : {
        initial: { opacity: 0, y: 22 },
        whileInView: { opacity: 1, y: 0 },
        transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] as const },
      };

  return (
    <section
      id="contact"
      data-chapter="contact"
      className="cinematic-contact-scene"
      aria-label="Start a conversation"
    >
      <div className="cinematic-contact-stage">
        <div className="cinematic-contact-art" aria-hidden="true">
          <Image src="/images/cinematic-contact-v2.webp" alt="" fill sizes="100vw" quality={74} draggable={false} />
        </div>
        <div className="cinematic-contact-grade" aria-hidden="true" />
        <div className="cinematic-contact-topline">
          <p><span>{chapter}</span> / The next scene</p>
          <span>Every good thing starts somewhere</span>
        </div>
        <div className="cinematic-contact-content">
          <motion.div className="cinematic-contact-copy" {...reveal}>
            <p className="cinematic-contact-kicker">Tell me what you want to make possible</p>
            <h2>{data.title || "Have a project in mind?"}</h2>
            <p className="cinematic-contact-description">{data.description || "Tell me what you are working on and where you want to take it."}</p>
            {data.email && <a className="cinematic-contact-email" href={`mailto:${data.email}`}><Mail size={16} />{data.email}<ArrowUpRight size={17} /></a>}
            {contactNumbers && contactNumbers.length > 0 && <div className="cinematic-contact-numbers"><ContactNumbersDisplay contactNumbers={contactNumbers} /></div>}
          </motion.div>
          <motion.div className="cinematic-contact-form-wrap" {...reveal} transition={reduceMotion ? undefined : { ...reveal.transition, delay: 0.12 }}>
            <ContactForm compact />
          </motion.div>
        </div>
        <div className="cinematic-contact-footer">
          <span>{chapter} / {chapterCount} <i>—</i> The conversation</span>
          <span>Take your time <b aria-hidden="true">↓</b></span>
        </div>
      </div>
    </section>
  );
}
