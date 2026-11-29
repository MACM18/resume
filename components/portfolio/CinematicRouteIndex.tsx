"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { usePathname } from "next/navigation";
import { useRef, useState } from "react";

const routes = [
  ["/#intro", "First light"],
  ["/#work", "Selected work"],
  ["/#story", "About"],
  ["/resume/download", "Résumé"],
  ["/#contact", "Contact"],
] as const;

/** Text-only route index, styled like a film cue sheet rather than a standard navbar. */
export function CinematicRouteIndex() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const reducedMotion = useReducedMotion();
  const triggerRef = useRef<HTMLButtonElement>(null);
  const isActive = (href: string) => href === "/resume/download"
    ? pathname === "/resume/download" || pathname === "/resume"
    : href === "/#work"
      ? pathname.startsWith("/projects")
      : href === "/#intro" && pathname === "/";
  const current = routes.find(([href]) => isActive(href));

  return (
    <div className="cinematic-route-index" onKeyDown={(event) => { if (event.key === "Escape" && open) { setOpen(false); triggerRef.current?.focus(); } }}>
      <button ref={triggerRef} type="button" className="cinematic-route-index-trigger" aria-expanded={open} aria-controls="cinematic-route-index-menu" onClick={() => setOpen((value) => !value)}>
        <span className="cinematic-route-index-brand">MACM <i>—</i> PORTFOLIO</span>
        <span className="cinematic-route-index-current">{current?.[1] || "Menu"}</span>
        <span className={`cinematic-route-index-caret${open ? " is-open" : ""}`} aria-hidden="true">{open ? "−" : "+"}</span>
      </button>
      <motion.nav
        id="cinematic-route-index-menu"
        className="cinematic-route-index-menu"
        aria-label="Portfolio pages"
        aria-hidden={!open}
        initial={false}
        animate={open ? { height: "auto", opacity: 1, y: 0 } : { height: 0, opacity: 0, y: -8 }}
        transition={{ duration: reducedMotion ? 0 : 0.32, ease: [0.22, 1, 0.36, 1] }}
        style={{ pointerEvents: open ? "auto" : "none" }}
      >
        <svg className="cinematic-route-index-thread" viewBox="0 0 36 360" preserveAspectRatio="none" aria-hidden="true">
          <motion.path d="M18 0 C18 38 30 38 30 74 S6 110 6 145 S29 181 29 217 S8 252 8 287 S18 320 18 360" initial={false} animate={{ pathLength: open ? 1 : 0 }} transition={{ duration: reducedMotion ? 0 : 0.72, ease: [0.22, 1, 0.36, 1] }} />
        </svg>
        <ol>
          {routes.map(([href, label], index) => {
            const active = isActive(href);
            return <li key={href}><Link href={href} tabIndex={open ? 0 : -1} aria-current={active ? "page" : undefined} onClick={() => setOpen(false)}><span>{String(index + 1).padStart(2, "0")}</span><span>{label}</span><i aria-hidden="true">{active ? "NOW PLAYING" : "OPEN SCENE"}</i></Link></li>;
          })}
        </ol>
      </motion.nav>
    </div>
  );
}
