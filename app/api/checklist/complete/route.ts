import { NextRequest, NextResponse } from "next/server";
import { cookies } from "next/headers";
import { createServiceClient } from "@/lib/supabase";

// Normalize step identifier to "step_N" format.
// Accepts: number (3), string number ("3"), or already-formatted ("step_3")
function normalizeStepKey(step: string | number): string {
  if (typeof step === "number") return `step_${step}`;
  if (/^\d+$/.test(step)) return `step_${step}`;
  if (/^step_\d+$/.test(step)) return step;
  // Fallback: pass through as-is
  return step;
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { step } = body;

    if (step === undefined || step === null) {
      return NextResponse.json(
        { error: "Missing or invalid step" },
        { status: 400 }
      );
    }

    const stepKey = normalizeStepKey(step);

    const cookieStore = cookies();
    const token = cookieStore.get("hum_token")?.value;

    if (!token) {
      // No auth token — still return success since we track locally too
      return NextResponse.json({ success: true, persisted: false });
    }

    try {
      const supabase = createServiceClient();

      const { data: candidate } = await supabase
        .from("career_prep_candidates")
        .select("checklist_progress")
        .eq("access_token", token)
        .single();

      const progress: Record<string, string> = candidate?.checklist_progress || {};
      progress[stepKey] = "completed";

      await supabase
        .from("career_prep_candidates")
        .update({ checklist_progress: progress })
        .eq("access_token", token);
    } catch {
      // Supabase not configured or query failed — return success anyway
      // so the client-side UX isn't blocked
      return NextResponse.json({ success: true, persisted: false });
    }

    return NextResponse.json({ success: true, persisted: true });
  } catch {
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
