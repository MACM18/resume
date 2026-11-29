import { regenerateAtsResume } from "../lib/ats-resume.server";

async function main() {
  const result = await regenerateAtsResume();
  if (result.status === "generated") console.log("Initial ATS résumé generated and saved.");
  else if (result.status === "unchanged") console.log("Saved ATS résumé is current.");
  else if (result.status === "unavailable") console.log("No active résumé is configured; ATS generation will run after one is selected.");
  else console.warn("ATS résumé generation failed; the site will continue using the previous file when available.");
}

main().catch((error) => {
  console.error("ATS résumé startup check failed; continuing without blocking the site:", error);
});
