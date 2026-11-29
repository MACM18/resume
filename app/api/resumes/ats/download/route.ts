import { NextRequest, NextResponse } from "next/server";
import { getActiveAtsResumeFile } from "@/lib/ats-resume.server";
import { downloadFile } from "@/lib/storage";
import { extractStoragePath } from "@/lib/storage-urls";
import { safeAssetUrl } from "@/lib/remote-assets";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

export async function GET(request: NextRequest) {
  const format = request.nextUrl.searchParams.get("format") === "original" ? "original" : "ats";
  const inline = request.nextUrl.searchParams.get("view") === "1";
  const activeFiles = await getActiveAtsResumeFile();
  const rawPath = format === "original" ? activeFiles?.originalPdfPath : activeFiles?.atsPdfPath;
  const path = rawPath ? extractStoragePath(rawPath) : null;
  if (!path) return NextResponse.json({ error: "Résumé file is not available" }, { status: 404 });
  if (/^https?:\/\//i.test(path) && path === rawPath) {
    const legacyPublicUrl = safeAssetUrl(path);
    return legacyPublicUrl
      ? NextResponse.redirect(legacyPublicUrl)
      : NextResponse.json({ error: "Résumé file is not available" }, { status: 404 });
  }

  try {
    const file = await downloadFile("resumes", path);
    return new NextResponse(new Uint8Array(file), {
      headers: {
        "Content-Type": "application/pdf",
        "Content-Disposition": `${inline ? "inline" : "attachment"}; filename="${format === "original" ? "MACM-Resume-Original" : "MACM-Resume-ATS"}.pdf"`,
        "Cache-Control": "no-store",
        "X-Content-Type-Options": "nosniff",
      },
    });
  } catch (error) {
    console.error("Résumé download failed:", error);
    return NextResponse.json({ error: "Résumé file could not be loaded" }, { status: 503 });
  }
}
