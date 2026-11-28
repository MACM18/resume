"use client";

import { Suspense } from "react";
import { usePathname } from "next/navigation";
import { AuthButton } from "@/components/AuthButton";
import { Navigation } from "@/components/Navigation";
import { PageTransition } from "@/components/PageTransition";
import { isAdminPathname } from "@/components/admin/admin-routes";
import { ScrollToTopButton } from "@/components/ScrollToTopButton";

export function SiteChrome({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isAdmin = isAdminPathname(pathname);
  const isCinematicPortfolio = pathname === "/"
    || pathname === "/about"
    || pathname === "/contact"
    || pathname === "/gallery"
    || pathname === "/resume"
    || pathname === "/projects"
    || pathname.startsWith("/projects/");

  return (
    <div className={isAdmin ? "admin-route" : undefined}>
      {!isAdmin && !isCinematicPortfolio && <Suspense fallback={null}><Navigation /></Suspense>}
      <PageTransition>{children}</PageTransition>
      {!isAdmin && !isCinematicPortfolio && <ScrollToTopButton />}
      {!isAdmin && !isCinematicPortfolio && <AuthButton />}
    </div>
  );
}
