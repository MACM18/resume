import Link from "next/link";
import { LuDownload as Download, LuFileText as FileText } from "react-icons/lu";
import type { Profile, Resume } from "@/types/portfolio";

export default function ResumeDownloadClient({
  initialProfile,
  initialResume,
}: {
  initialProfile: Profile;
  initialResume: Resume | null;
}) {
  const name = initialProfile.full_name || "MACM";

  return (
    <main className="portfolio-page resume-download-page min-h-[100svh] px-6 pb-16 pt-32 text-foreground sm:px-10 sm:pt-36 lg:px-16">
      <div className="mx-auto flex min-h-[calc(100svh-12rem)] w-full max-w-6xl flex-col justify-center">
        <header className="max-w-3xl">
          <p className="cinematic-overline"><span>RÉSUMÉ</span> / {name}</p>
          <h1 className="mt-6 max-w-[13ch] text-[clamp(2.8rem,7vw,6.5rem)] font-medium leading-[.94] tracking-[-.065em]">
            Experience, clearly on paper.
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-7 text-foreground/65 sm:text-lg sm:leading-8">
            Download a concise overview of my experience, skills, and selected work.
          </p>
        </header>

        {initialResume ? (
          <section className="mt-12 grid max-w-5xl border-y border-foreground/15 md:grid-cols-2" aria-label="Résumé downloads">
            <article className="flex flex-col items-start gap-5 py-7 md:pr-8 md:py-9">
              <div className="flex items-center gap-3 text-primary">
                <FileText size={19} aria-hidden="true" />
                <p className="text-xs font-semibold uppercase tracking-[.18em]">ATS-friendly résumé</p>
              </div>
              <p className="max-w-md text-sm leading-6 text-foreground/60">A clean, text-based PDF with current experience and the projects selected for my résumé.</p>
              {initialResume.ats_pdf_url ? (
                <Link prefetch={false} className="inline-flex min-h-11 items-center gap-3 border border-primary bg-primary px-5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/85" href="/api/resumes/ats/download?format=ats" download>
                  <Download size={16} aria-hidden="true" /> Download PDF
                </Link>
              ) : (
                <span className="text-sm text-foreground/55">The updated résumé is being prepared.</span>
              )}
              {initialResume.ats_pdf_generated_at && <p className="text-xs text-foreground/45">Updated {new Date(initialResume.ats_pdf_generated_at).toLocaleDateString()}</p>}
            </article>

            <article className="flex flex-col items-start gap-5 border-foreground/15 py-7 md:border-l md:pl-8 md:py-9">
              <div className="flex items-center gap-3 text-foreground/75">
                <FileText size={19} aria-hidden="true" />
                <p className="text-xs font-semibold uppercase tracking-[.18em]">Designed résumé</p>
              </div>
              <p className="max-w-md text-sm leading-6 text-foreground/60">The original, personally designed résumé document.</p>
              {initialResume.resume_url ? (
                <Link prefetch={false} className="inline-flex min-h-11 items-center gap-3 border border-foreground/25 px-5 text-sm font-semibold text-foreground transition-colors hover:border-primary hover:text-primary" href="/api/resumes/ats/download?format=original" download>
                  <Download size={16} aria-hidden="true" /> Download original
                </Link>
              ) : (
                <span className="text-sm text-foreground/55">No original PDF is available.</span>
              )}
            </article>
          </section>
        ) : (
          <section className="mt-12 max-w-3xl border-y border-foreground/15 py-8">
            <p className="text-base leading-7 text-foreground/65">The résumé is being prepared. Please check back soon.</p>
          </section>
        )}

        <footer className="mt-10 flex flex-wrap items-center justify-between gap-4 text-sm text-foreground/55">
          <span>MACM <i className="px-2 text-primary">—</i> Independent digital practice</span>
          <Link className="transition-colors hover:text-primary" href="/#contact">Start a conversation</Link>
        </footer>
      </div>
    </main>
  );
}
