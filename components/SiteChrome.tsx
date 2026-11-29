"use client";

import { Suspense } from "react";
import { usePathname } from "next/navigation";
import { AuthButton } from "@/components/AuthButton";
import { Navigation } from "@/components/Navigation";
import { PageTransition } from "@/components/PageTransition";
import { isAdminPathname } from "@/components/admin/admin-routes";
import { ScrollToTopButton } from "@/components/ScrollToTopButton";
import { CinematicRouteIndex } from "@/components/portfolio/CinematicRouteIndex";

export function SiteChrome({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isAdmin = isAdminPathname(pathname);
  const isResumeDownload = pathname === "/resume/download";
  const isCinematicPortfolio = pathname === "/"
    || pathname === "/about"
    || pathname === "/contact"
    || pathname === "/gallery"
    || pathname === "/resume"
    || pathname === "/projects"
    || pathname.startsWith("/projects/");

  return (
    <div className={isAdmin ? "admin-route" : undefined}>
      {!isAdmin && !isCinematicPortfolio && !isResumeDownload && <Suspense fallback={null}><Navigation /></Suspense>}
      {!isAdmin && isCinematicPortfolio && <CinematicRouteIndex />}
      <PageTransition>{children}</PageTransition>
      {!isAdmin && <ScrollToTopButton />}
      {!isAdmin && <AuthButton />}
    </div>
  );
}
