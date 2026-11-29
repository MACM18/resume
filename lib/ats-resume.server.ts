import { createHash } from "node:crypto";
import { db } from "@/lib/db";
import { getSiteOwnerId } from "@/lib/site-owner";
import { getProfileByUserId } from "@/lib/profile.server";
import { getProjectsServer } from "@/lib/projects.server";
import { getVisibleWorkExperiencesServer } from "@/lib/work-experiences.server";
import { renderResumePdf } from "@/lib/resume-pdf.server";
import { uploadFile } from "@/lib/storage";
import { resolveStorageUrl } from "@/lib/storage-urls";
import { getActiveResumeServer } from "@/lib/resumes.server";

export type AtsResumeGeneration = {
  status: "generated" | "unchanged" | "failed" | "unavailable";
  generatedAt?: string;
  error?: string;
};

/** Build and persist the current owner's active ATS PDF after a content save. */
export async function regenerateAtsResume(
  requestedOwnerId?: string,
  options: { force?: boolean } = {},
): Promise<AtsResumeGeneration> {
  try {
  const ownerId = await getSiteOwnerId();
  if (!ownerId || (requestedOwnerId && requestedOwnerId !== ownerId)) {
    return { status: "unavailable" };
  }

  const [profile, resume] = await Promise.all([
    getProfileByUserId(ownerId),
    getActiveResumeServer("macm.dev"),
  ]);
  if (!profile || !resume) return { status: "unavailable" };

  const storedResume = await db.resume.findUnique({ where: { id: resume.id } });
  if (!storedResume || storedResume.userId !== ownerId) return { status: "unavailable" };

  try {
    const [projects, workExperiences] = await Promise.all([
      getProjectsServer("macm.dev"),
      getVisibleWorkExperiencesServer("macm.dev"),
    ]);
    const selectedProjects = projects.filter((project) => resume.project_ids.includes(project.id));
    const source = {
      resume: {
        role: resume.role,
        title: resume.title,
        summary: resume.summary,
        experience: resume.experience,
        skills: resume.skills,
        education: resume.education,
        project_ids: resume.project_ids,
        certifications: resume.certifications,
        location: resume.location,
      },
      profile: {
        full_name: profile.full_name,
        tagline: profile.tagline,
        email: profile.home_page_data?.callToAction?.email,
        socialLinks: profile.home_page_data?.socialLinks,
        contact_numbers: profile.contact_numbers,
      },
      workExperiences,
      projects: selectedProjects,
      generator: 3,
    };
    const sourceHash = createHash("sha256").update(JSON.stringify(source)).digest("hex");

    if (!options.force && storedResume.atsPdfPath && storedResume.atsPdfSourceHash === sourceHash) {
      return {
        status: "unchanged",
        generatedAt: storedResume.atsPdfGeneratedAt?.toISOString(),
      };
    }

    const pdf = await renderResumePdf({
      resume,
      profile,
      workExperiences,
      projects: selectedProjects,
    });
    const path = `${ownerId}/ats/${resume.id}-${sourceHash}.pdf`;
    const uploaded = await uploadFile("resumes", path, pdf, "application/pdf");
    const generatedAt = new Date();
    await db.resume.update({
      where: { id: resume.id },
      data: {
        atsPdfPath: uploaded.imagePath,
        atsPdfSourceHash: sourceHash,
        atsPdfGeneratedAt: generatedAt,
        atsPdfError: null,
      },
    });
    return { status: "generated", generatedAt: generatedAt.toISOString() };
  } catch (error) {
    console.error("ATS résumé refresh failed:", error);
    await db.resume.update({
      where: { id: resume.id },
      data: { atsPdfError: "The latest ATS résumé could not be generated. The previous file is still available." },
    }).catch((updateError) => console.error("Could not save ATS résumé error state:", updateError));
    return {
      status: "failed",
      generatedAt: storedResume.atsPdfGeneratedAt?.toISOString(),
      error: "The latest ATS résumé could not be generated. The previous file is still available.",
    };
  }
  } catch (error) {
    // Content saves should succeed even if owner/profile lookup or database
    // access needed for the derived PDF is temporarily unavailable.
    console.error("ATS résumé refresh could not start:", error);
    return {
      status: "failed",
      error: "The latest ATS résumé could not be generated. The previous file is still available.",
    };
  }
}

export async function getActiveAtsResumeFile() {
  const ownerId = await getSiteOwnerId();
  if (!ownerId) return null;
  const profile = await db.profile.findUnique({
    where: { userId: ownerId },
    select: { activeResumeRole: true },
  });
  if (!profile?.activeResumeRole) return null;
  const resume = await db.resume.findFirst({
    where: { userId: ownerId, role: profile.activeResumeRole },
    select: { atsPdfPath: true, resumeUrl: true },
  });
  if (!resume) return null;
  return {
    atsPdfPath: resume.atsPdfPath,
    atsPdfUrl: resolveStorageUrl(resume.atsPdfPath),
    originalPdfPath: resume.resumeUrl,
  };
}
