"use client";

import { useState } from "react";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  FiArrowLeft as ArrowLeft,
  FiArrowUpRight as ArrowUpRight,
  FiBriefcase as BriefcaseBusiness,
  FiFileText as FileText,
  FiFolder as FolderKanban,
  FiHome as Home,
  FiImage as ImageIcon,
  FiInfo as Info,
  FiGrid as LayoutDashboard,
  FiMenu as Menu,
  FiDroplet as Palette,
  FiShield as ShieldCheck,
  FiUser as UserRound,
} from "react-icons/fi";
import { adminGroups, adminItems } from "./admin-routes";

const icons = {
  overview: LayoutDashboard,
  home: Home,
  about: Info,
  projects: FolderKanban,
  work: BriefcaseBusiness,
  resumes: FileText,
  gallery: ImageIcon,
  profile: UserRound,
  appearance: Palette,
  account: ShieldCheck,
};

function AdminLinks({ pathname, onNavigate }: { pathname: string; onNavigate?: () => void }) {
  return (
    <nav aria-label="Admin navigation" className="admin-nav-groups">
      {adminGroups.map((group) => (
        <div key={group.label} className="admin-nav-group">
          <p className="admin-nav-group-label">{group.label}</p>
          <div className="admin-nav-items">
            {group.items.map((item) => {
              const Icon = icons[item.icon];
              const active = pathname === item.path;
              return (
                <Link key={item.path} href={item.path} onClick={onNavigate} aria-current={active ? "page" : undefined}
                  className={`admin-nav-link${active ? " is-active" : ""}`}>
                  <Icon size={17} aria-hidden="true" className="admin-nav-icon" />
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </div>
        </div>
      ))}
    </nav>
  );
}

export function AdminShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname() || "/admin";
  const [mobileOpen, setMobileOpen] = useState(false);
  const current = adminItems.find((item) => item.path === pathname) || adminItems[0];

  return (
    <div className="admin-workspace min-h-screen bg-background text-foreground">
      <aside className="admin-sidebar fixed inset-y-0 left-0 z-40 hidden w-64 flex-col border-r border-border md:flex">
        <Link href="/admin" className="admin-brand-link">
          <Image src="https://cdn.macm.dev/macm-icon.webp" alt="" width={34} height={34} className="admin-brand-mark" />
          <span><span className="admin-brand-title">MACM <i>—</i> STUDIO</span><span className="admin-brand-caption">Portfolio workspace</span></span>
        </Link>
        <div className="min-h-0 flex-1 overflow-y-auto px-3 py-5"><AdminLinks pathname={pathname} /></div>
        <div className="admin-sidebar-footer">
          <Link href="/" className="admin-back-link"><ArrowLeft size={16} /> <span><strong>Back to site</strong><small>Open the public portfolio</small></span></Link>
        </div>
      </aside>

      <header className="admin-mobile-bar fixed inset-x-0 top-0 z-30 flex h-14 items-center justify-between border-b border-border px-4 md:hidden">
        <Link href="/admin" className="admin-mobile-brand flex items-center gap-2 text-sm font-semibold">
          <Image src="https://cdn.macm.dev/macm-icon.webp" alt="" width={25} height={25} className="rounded" />
          MACM <span className="admin-mobile-brand-label">Studio</span>
        </Link>
        <span className="admin-mobile-current">{current.label}</span>
        <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
          <SheetTrigger asChild>
            <button type="button" aria-label="Open admin menu" className="rounded-md p-2 hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"><Menu size={21} /></button>
          </SheetTrigger>
          <SheetContent side="left" className="admin-mobile-sheet flex h-full w-[min(20rem,86vw)] flex-col gap-0 border-border bg-card p-0">
            <SheetHeader className="border-b border-border px-4 py-4 text-left"><SheetTitle className="text-sm">MACM Studio</SheetTitle></SheetHeader>
            <div className="min-h-0 flex-1 overflow-y-auto px-3 py-5"><AdminLinks pathname={pathname} onNavigate={() => setMobileOpen(false)} /></div>
            <div className="border-t border-border p-3"><Link href="/" onClick={() => setMobileOpen(false)} className="flex min-h-10 items-center gap-3 rounded-lg px-3 text-sm text-muted-foreground hover:bg-muted hover:text-foreground"><ArrowLeft size={16} /> Back to site</Link></div>
          </SheetContent>
        </Sheet>
      </header>

      <div className="admin-main-column min-w-0 pt-14 md:pl-64 md:pt-0">
        <div className="admin-topbar border-b border-border px-4 py-3 sm:px-6 md:px-9">
          <div className="mx-auto flex max-w-[1720px] items-center justify-between gap-4">
            <div className="admin-breadcrumb"><span>{adminGroups.find((group) => group.items.some((item) => item.path === current.path))?.label}</span><i>/</i><strong>{current.label}</strong></div>
            <Link href="/" className="admin-view-site"><span>View portfolio</span><ArrowUpRight size={14} /></Link>
          </div>
        </div>
        <main id="admin-content" className="admin-content mx-auto min-h-[calc(100vh-4rem)] w-full max-w-[1720px] px-4 py-6 sm:px-6 md:px-9 md:py-9">
          {children}
        </main>
      </div>
    </div>
  );
}
