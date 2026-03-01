import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase";

const VALID_DOMAINS = [
  "home_resets",
  "laundry_garment",
  "kitchen_meals",
  "vendor_coordination",
  "household_systems",
];

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { candidate_id, scores } = body;

    if (!candidate_id || typeof candidate_id !== "string") {
      return NextResponse.json(
        { error: "Missing candidate_id" },
        { status: 400 }
      );
    }

    if (!scores || typeof scores !== "object") {
      return NextResponse.json(
        { error: "Missing scores" },
        { status: 400 }
      );
    }

    // Validate all domains are present and values are 1-5
    for (const domain of VALID_DOMAINS) {
      const val = scores[domain];
      if (typeof val !== "number" || val < 1 || val > 5 || !Number.isInteger(val)) {
        return NextResponse.json(
          { error: `Invalid score for ${domain}: must be integer 1-5` },
          { status: 400 }
        );
      }
    }

    // Only keep valid domain keys
    const cleanScores: Record<string, number> = {};
    for (const domain of VALID_DOMAINS) {
      cleanScores[domain] = scores[domain];
    }

    const supabase = createClient();

    // Fetch current checklist progress so we merge rather than overwrite
    const { data: current, error: fetchError } = await supabase
      .from("career_prep_candidates")
      .select("checklist_progress")
      .eq("id", candidate_id)
      .single();

    if (fetchError) {
      console.error("Supabase fetch error:", fetchError);
      return NextResponse.json(
        { error: "Candidate not found" },
        { status: 404 }
      );
    }

    const existingProgress = (current?.checklist_progress as Record<string, string>) ?? {};

    // Update self_assessment_scores and mark step 2 as completed
    const { error } = await supabase
      .from("career_prep_candidates")
      .update({
        self_assessment_scores: cleanScores,
        checklist_progress: {
          ...existingProgress,
          step_2: "completed",
        },
        updated_at: new Date().toISOString(),
      })
      .eq("id", candidate_id);

    if (error) {
      console.error("Supabase update error:", error);
      return NextResponse.json(
        { error: "Failed to save assessment" },
        { status: 500 }
      );
    }

    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json(
      { error: "Invalid request" },
      { status: 400 }
    );
  }
}
