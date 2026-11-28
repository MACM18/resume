"use client";
import { motion } from "framer-motion";

interface PageTransitionProps {
  children: React.ReactNode;
}

export function PageTransition({ children }: PageTransitionProps) {
  return (
    <motion.div
      // Keep SSR content visible immediately; a parent-level hidden state made
      // the opening screen appear blank until the animation JS hydrated.
      initial={false}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -50 }}
      transition={{
        duration: 0.3,
        ease: "easeOut",
      }}
      className='min-h-screen'
    >
      {children}
    </motion.div>
  );
}
