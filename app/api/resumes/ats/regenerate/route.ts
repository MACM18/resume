import { NextResponse } from "next/server";
import { getOwnerSession } from "@/lib/site-owner";
import { regenerateAtsResume } from "@/lib/ats-resume.server";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

export async function POST() {
  const session = await getOwnerSession();
  if (!session?.user?.id) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const result = await regenerateAtsResume(session.user.id, { force: true });
  return NextResponse.json(result, { status: result.status === "failed" ? 503 : 200 });
}
