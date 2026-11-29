"use client";

import { useQuery } from "@tanstack/react-query";
import {
  FiArrowRight as ArrowRight,
  FiBriefcase as BriefcaseBusiness,
  FiCheckCircle as CheckCircle2,
  FiFileText as FileText,
  FiFolder as FolderKanban,
  FiGlobe as Globe2,
  FiImage as ImageIcon,
  FiDroplet as Palette,
  FiUser as UserRound,
} from "react-icons/fi";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { getCurrentUserProfile } from "@/lib/profile";
import { getProjectsForCurrentUser } from "@/lib/projects";
import { getResumesForCurrentUser } from "@/lib/resumes";
import { getWorkExperiencesForCurrentUser } from "@/lib/work-experiences";
import { getGalleryImages } from "@/lib/profile";
import { AdminEmptyState, AdminErrorState, AdminSectionHeader, AdminStatusBadge } from "./AdminUI";

function StatCard({ label, value, detail, icon: Icon }: { label: string; value: number | string; detail: string; icon: React.ElementType }) {
  return <div className='admin-overview-stat'><div className='admin-overview-stat-top'><p>{label}</p><span><Icon size={17} /></span></div><p className='admin-overview-stat-value'>{value}</p><p className='admin-overview-stat-detail'>{detail}</p></div>;
}

export function AdminOverview({ onNavigate }: { onNavigate: (section: string) => void }) {
  const profileQuery = useQuery({ queryKey: ["currentUserProfile"], queryFn: getCurrentUserProfile });
  const projectsQuery = useQuery({ queryKey: ["user-projects"], queryFn: getProjectsForCurrentUser });
  const workQuery = useQuery({ queryKey: ["user-work-experiences"], queryFn: getWorkExperiencesForCurrentUser });
  const resumesQuery = useQuery({ queryKey: ["user-resumes"], queryFn: getResumesForCurrentUser });
  const galleryQuery = useQuery({ queryKey: ["galleryImages"], queryFn: getGalleryImages });

  const isLoading = [profileQuery, projectsQuery, workQuery, resumesQuery, galleryQuery].some((query) => query.isLoading);
  if (isLoading) return <div className='admin-overview-page space-y-7' aria-busy='true' aria-label='Loading workspace overview'>
    <p className='sr-only' role='status'>Loading your portfolio overview</p>
    <div className='flex flex-wrap items-end justify-between gap-5'>
      <div className='space-y-3'><Skeleton className='h-3 w-32' /><Skeleton className='h-10 w-64 max-w-[75vw]' /><Skeleton className='h-4 w-80 max-w-[82vw]' /></div>
      <Skeleton className='h-10 w-32 rounded-md' />
    </div>
    <div className='admin-overview-stats grid gap-3 sm:grid-cols-2 lg:grid-cols-4'>
      {["projects", "experience", "resumes", "gallery"].map((item) => <div key={item} className='admin-overview-stat admin-overview-stat-skeleton space-y-3'>
        <div className='flex items-center justify-between'><Skeleton className='h-3 w-24' /><Skeleton className='h-4 w-4 rounded-sm' /></div>
        <Skeleton className='h-9 w-16' /><Skeleton className='h-3 w-28' />
      </div>)}
    </div>
    <div className='grid gap-5 lg:grid-cols-[1.1fr_0.9fr]'>
      <div className='admin-overview-panel space-y-7'>
        <div className='flex items-start justify-between gap-4'><div className='space-y-3'><Skeleton className='h-3 w-32' /><Skeleton className='h-7 w-52' /></div><Skeleton className='h-7 w-28 rounded-full' /></div>
        <Skeleton className='h-2 w-full rounded-full' />
        <div className='grid gap-4 sm:grid-cols-2'>{["identity", "tagline", "contact", "work"].map((item) => <div key={item} className='flex items-center gap-3 border-t border-foreground/10 pt-3'><Skeleton className='h-4 w-4 rounded-full' /><Skeleton className='h-4 w-28' /></div>)}</div>
      </div>
      <div className='admin-overview-panel space-y-5'>
        <Skeleton className='h-3 w-32' /><Skeleton className='h-7 w-40' />
        <div className='divide-y divide-foreground/10'>{["profile", "home", "project", "resume"].map((item) => <div key={item} className='flex items-center justify-between gap-4 py-4'><div className='space-y-2'><Skeleton className='h-4 w-36' /><Skeleton className='h-3 w-44 max-w-[55vw]' /></div><Skeleton className='h-4 w-4 rounded-sm' /></div>)}</div>
      </div>
    </div>
  </div>;
  const failedQuery = [profileQuery, projectsQuery, workQuery, resumesQuery, galleryQuery].find((query) => query.isError);
  if (failedQuery) return <div className='admin-overview-page space-y-7'><AdminSectionHeader eyebrow='Workspace overview' title='Your portfolio at a glance' description='The overview could not load all workspace data.' /><AdminErrorState onRetry={() => { void Promise.all([profileQuery.refetch(), projectsQuery.refetch(), workQuery.refetch(), resumesQuery.refetch(), galleryQuery.refetch()]); }} label='Some workspace data could not be loaded.' /></div>;

  const profile = profileQuery.data;
  const projects = projectsQuery.data || [];
  const work = workQuery.data || [];
  const resumes = resumesQuery.data || [];
  const gallery = galleryQuery.data || [];
  const publishedProjects = projects.filter((project) => project.published).length;
  const activeResume = resumes.find((resume) => resume.role === profile?.active_resume_role);
  const hasIdentity = Boolean(profile?.full_name && profile?.tagline);
  const hasBio = Boolean(profile?.tagline);
  const hasHome = Boolean(profile?.home_page_data?.callToAction?.email);
  const readiness = [hasIdentity, hasBio, hasHome, publishedProjects > 0].filter(Boolean).length;

  return <div className='admin-overview-page space-y-7'><AdminSectionHeader eyebrow='Workspace overview' title={`Good to see you${profile?.full_name ? `, ${profile.full_name.split(" ")[0]}` : ""}.`} description='A quick view of what is ready, what is published, and where to continue editing.' action={<Button onClick={() => onNavigate('profile')} variant='outline' className='gap-2'>Edit profile <ArrowRight size={15} /></Button>} />
    <div className='admin-overview-stats grid gap-3 sm:grid-cols-2 lg:grid-cols-4'><StatCard label='Projects' value={projects.length} detail={`${publishedProjects} published`} icon={FolderKanban} /><StatCard label='Experience' value={work.length} detail={`${work.filter((item) => item.visible).length} visible publicly`} icon={BriefcaseBusiness} /><StatCard label='Resumes' value={resumes.length} detail={activeResume ? `${activeResume.title || activeResume.role} active` : 'No active resume'} icon={FileText} /><StatCard label='Gallery' value={gallery.length} detail='Uploaded media assets' icon={ImageIcon} /></div>
    <div className='admin-overview-panels grid gap-5 lg:grid-cols-[1.1fr_0.9fr]'>
      <section className='admin-overview-panel'><div className='admin-overview-panel-heading'><div><p className='admin-panel-kicker'>Publishing status</p><h3>{readiness}/4 essentials ready</h3></div><AdminStatusBadge status={readiness === 4 ? 'success' : 'warning'}>{readiness === 4 ? 'Ready to share' : 'Needs attention'}</AdminStatusBadge></div><div className='admin-readiness-track'><div style={{ width: `${(readiness / 4) * 100}%` }} /></div><div className='admin-readiness-items'>{[{label:'Identity', ready:hasIdentity, section:'profile', icon:UserRound},{label:'Tagline', ready:hasBio, section:'profile', icon:Globe2},{label:'Contact CTA', ready:hasHome, section:'home', icon:Palette},{label:'Published work', ready:publishedProjects > 0, section:'projects', icon:FolderKanban}].map(({label, ready, section, icon: Icon}) => <button key={label} onClick={() => onNavigate(section)}><Icon size={16} className={ready ? 'is-ready' : ''} /><span>{label}</span>{ready ? <CheckCircle2 size={15} className='is-ready' /> : <ArrowRight size={15} />}</button>)}</div></section>
      <section className='admin-overview-panel admin-quick-actions'><p className='admin-panel-kicker'>Continue editing</p><h3>Quick actions</h3><div>{[{label:'Update profile', detail:'Identity, contact, and media', section:'profile'},{label:'Shape the home page', detail:'Hero, expertise, and proof', section:'home'},{label:'Add a project', detail:'Build your selected work', section:'projects'},{label:'Manage résumé versions', detail:'Set the active public résumé', section:'resumes'}].map((action) => <button key={action.section} onClick={() => onNavigate(action.section)}><span><strong>{action.label}</strong><small>{action.detail}</small></span><ArrowRight size={16} /></button>)}</div></section>
    </div>
    {projects.length === 0 && <AdminEmptyState title='Your portfolio is ready for its first project.' description='Add a published project to make the Projects page useful to visitors.' action={<Button onClick={() => onNavigate('projects')} className='gap-2'>Add a project <ArrowRight size={15} /></Button>} />}
  </div>;
}
