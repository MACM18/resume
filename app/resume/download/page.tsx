import { headers } from "next/headers";
import { getEffectiveDomain } from "@/lib/utils";
import { getProfileDataServer } from "@/lib/profile.server";
import { getActiveResumeServer } from "@/lib/resumes.server";
import { DomainNotClaimed } from "@/components/DomainNotClaimed";
import ResumeDownloadClient from "./ResumeDownloadClient";

export default async function ResumeDownloadPage() {
  const hdr = await headers();
  const host = hdr.get("host") ?? "";
  const domain = getEffectiveDomain(host);

  if (!domain) {
    return <DomainNotClaimed />;
  }

  // Render the saved résumé bundle directly; PDF generation happens after
  // owner data changes and never during a public page view.
  const [profileData, resume] = await Promise.all([
    getProfileDataServer(domain),
    getActiveResumeServer(domain),
  ]);

  if (!profileData) {
    return <DomainNotClaimed />;
  }

  return (
    <ResumeDownloadClient
      initialProfile={profileData}
      initialResume={resume}
    />
  );
}
