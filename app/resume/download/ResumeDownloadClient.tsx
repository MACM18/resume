import Link from "next/link";
import { LuArrowLeft as ArrowLeft, LuArrowUpRight as ArrowUpRight, LuDownload as Download, LuFileText as FileText, LuMail as Mail, LuMapPin as MapPin } from "react-icons/lu";
import type { Profile, Project, Resume, WorkExperience } from "@/types/portfolio";

export default function ResumeDownloadClient({
  initialProfile,
  initialResume,
  initialProjects,
  initialWork,
}: {
  initialProfile: Profile;
  initialResume: Resume | null;
  initialProjects: Project[];
  initialWork: WorkExperience[];
}) {
  if (!initialResume) {
    return <main className="resume-download-page"><div className="resume-download-empty"><p>MACM / RÉSUMÉ</p><h1>Résumé is being prepared.</h1><Link href="/#intro">Return to portfolio <ArrowUpRight size={16} /></Link></div></main>;
  }

  const name = initialProfile.full_name || "MACM";
  const title = initialResume.title || initialResume.role || initialProfile.tagline || "Software developer";
  const projects = initialProjects.filter((project) => initialResume.project_ids.includes(project.id));
  const email = initialProfile.home_page_data?.callToAction?.email;
  const experience = initialWork.slice(0, 2);

  return (
    <main className="resume-download-page">
      <div className="resume-download-backdrop" aria-hidden="true" />
      <header className="resume-download-header">
        <Link href="/#intro" className="resume-download-brand">MACM <span>—</span> RÉSUMÉ</Link>
      </header>
      <section className="resume-download-hero">
        <div className="resume-download-intro">
          <Link href="/#intro" className="resume-download-back"><ArrowLeft size={16} /> Back to portfolio</Link>
          <p className="resume-download-eyebrow"><span>01</span> A clear view of the work</p>
          <h1>Experience,<br /><em>clearly on paper.</em></h1>
          <p className="resume-download-deck">A concise, ATS-friendly résumé shaped from current experience, skills, and selected projects.</p>
          <div className="resume-download-person"><span>{name.slice(0, 1).toUpperCase()}</span><div><strong>{name}</strong><small>{title}</small></div></div>
          <div className="resume-download-facts">
            {initialResume.location && <span><MapPin size={14} />{initialResume.location}</span>}
            {email && <a href={`mailto:${email}`}><Mail size={14} />{email}</a>}
          </div>
        </div>
        <div className="resume-document-preview" aria-label="Résumé content preview">
          <div className="resume-document-topline"><span>MACM / {new Date().getFullYear()}</span><span>PROFESSIONAL RÉSUMÉ</span></div>
          <div className="resume-document-heading"><span>PROFILE 01</span><h2>{name}</h2><p>{title}</p></div>
          <div className="resume-document-section"><span>SUMMARY</span><p>{initialResume.summary || "A practical software developer focused on building useful digital products."}</p></div>
          <div className="resume-document-section"><span>EXPERIENCE</span>{experience.length ? experience.map((item) => <p key={item.id}><b>{item.position}</b><br />{item.company}</p>) : <p>Professional experience</p>}</div>
          <div className="resume-document-section"><span>SELECTED WORK</span><p>{projects.length ? projects.slice(0, 3).map((item) => item.title).join("  /  ") : "Selected digital products"}</p></div>
          <div className="resume-document-skills">{initialResume.skills.slice(0, 6).map((skill) => <span key={skill}>{skill}</span>)}</div>
          <div className="resume-document-bottom"><span>TEXT-BASED · ATS FRIENDLY</span><span>PDF / A4</span></div>
        </div>
      </section>
      <section className="resume-download-options" aria-label="Résumé downloads">
        <article className="resume-download-option resume-download-option--primary">
          <span className="resume-download-option-number">01</span>
          <div className="resume-download-option-icon"><FileText size={20} /></div>
          <div className="resume-download-option-copy"><p>READY TO SEND</p><h2>ATS-friendly résumé</h2><span>Clean structure, selectable text, and current portfolio details.</span></div>
          {initialResume.ats_pdf_url ? (
            <Link prefetch={false} className="resume-download-button" href="/api/resumes/ats/download?format=ats" download><Download size={17} /> Download PDF <ArrowUpRight size={15} /></Link>
          ) : (
            <span className="resume-download-pending">Résumé is being prepared</span>
          )}
          {initialResume.ats_pdf_generated_at && <small className="resume-download-updated">Updated {new Date(initialResume.ats_pdf_generated_at).toLocaleDateString()}</small>}
        </article>
        <article className="resume-download-option">
          <span className="resume-download-option-number">02</span>
          <div className="resume-download-option-icon"><FileText size={20} /></div>
          <div className="resume-download-option-copy"><p>ORIGINAL DOCUMENT</p><h2>Designed résumé</h2><span>The original, personally designed PDF.</span></div>
          {initialResume.resume_url ? (
            <Link prefetch={false} className="resume-download-button resume-download-button--quiet" href="/api/resumes/ats/download?format=original" download><Download size={17} /> Download original <ArrowUpRight size={15} /></Link>
          ) : <span className="resume-download-pending">No original PDF uploaded</span>}
        </article>
      </section>
      <footer className="resume-download-footer"><span>MACM <i>—</i> Independent digital practice</span><Link href="/#contact">Let&apos;s talk <ArrowUpRight size={15} /></Link></footer>
    </main>
  );
}
