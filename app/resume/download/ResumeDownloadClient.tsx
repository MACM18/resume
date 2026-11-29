import Link from "next/link";
import Image from "next/image";
import { LuDownload as Download } from "react-icons/lu";
import type { Profile, Resume } from "@/types/portfolio";

export default function ResumeDownloadClient({
  initialProfile,
  initialResume,
}: {
  initialProfile: Profile;
  initialResume: Resume | null;
}) {
  const name = initialProfile.full_name || "MACM";
  const role = initialResume?.title || initialResume?.role || initialProfile.tagline || "Software engineer";
  const experience = initialResume?.experience.slice(0, 2) ?? [];
  const skills = initialResume?.skills.slice(0, 6) ?? [];

  return (
    <main className="portfolio-page resume-download-page">
      <div className="resume-download-atmosphere" aria-hidden="true">
        <Image src="/images/resume-page-atmosphere-v2.webp" alt="" fill priority sizes="100vw" quality={82} draggable={false} />
        <div className="resume-download-atmosphere-shade" />
      </div>

      <div className="resume-download-content">
        <div className="resume-download-grid">
          <section className="resume-sample" aria-label="Résumé sample">
            <div className="resume-sample-topline"><span>PROFILE / 01</span><span>RÉSUMÉ EXCERPT</span></div>
            <div className="resume-sample-identity">
              <p>{name}</p>
              <h2>{role}</h2>
            </div>
            {initialResume?.summary && <p className="resume-sample-summary">{initialResume.summary}</p>}
            {experience.length > 0 && (
              <div className="resume-sample-section">
                <p className="resume-sample-label">Selected experience</p>
                {experience.map((item, index) => (
                  <div className="resume-sample-experience" key={`${item.company}-${item.position}-${index}`}>
                    <div><strong>{item.position}</strong><span>{item.duration}</span></div>
                    <p>{item.company}</p>
                  </div>
                ))}
              </div>
            )}
            {skills.length > 0 && (
              <div className="resume-sample-section resume-sample-skills">
                <p className="resume-sample-label">Core skills</p>
                <p>{skills.join("  /  ")}</p>
              </div>
            )}
            <div className="resume-sample-bottomline"><span>MACM.DEV</span><span>01 — 01</span></div>
          </section>

          <div className="resume-download-copy">
            <header>
              <p className="cinematic-overline"><span>RÉSUMÉ</span> / {name}</p>
              <h1>Experience,<br />clearly on paper.</h1>
              <p className="resume-download-description">A concise overview of my experience, skills, and selected work. Choose the version that works for you.</p>
            </header>

            <section className="resume-download-options" aria-label="Résumé downloads">
              {initialResume?.ats_pdf_url ? (
                <Link prefetch={false} className="resume-download-option resume-download-option-primary" href="/api/resumes/ats/download?format=ats" download>
                  <span><strong>ATS-friendly résumé</strong><small>Current experience and selected projects · PDF</small></span>
                  <Download size={19} aria-hidden="true" />
                </Link>
              ) : (
                <div className="resume-download-option resume-download-option-unavailable"><span><strong>ATS-friendly résumé</strong><small>The updated PDF is being prepared.</small></span></div>
              )}
              {initialResume?.resume_url && (
                <Link prefetch={false} className="resume-download-option" href="/api/resumes/ats/download?format=original" download>
                  <span><strong>Designed résumé</strong><small>Original document · PDF</small></span>
                  <Download size={19} aria-hidden="true" />
                </Link>
              )}
            </section>
            {initialResume?.ats_pdf_generated_at && <p className="resume-download-updated">Updated {new Date(initialResume.ats_pdf_generated_at).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" })}</p>}
          </div>
        </div>

        <footer className="resume-download-footer">
          <span>MACM <i>—</i> Independent digital practice</span>
          <Link href="/#contact">Start a conversation</Link>
        </footer>
      </div>
    </main>
  );
}
