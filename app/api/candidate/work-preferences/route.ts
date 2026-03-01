import { NextRequest, NextResponse } from "next/server";
import { createServerClient } from "@/lib/supabase-server";

const ALLOWED_FIELDS = [
  "willing_to_travel",
  "pet_comfortable",
  "languages",
  "salary_min",
  "salary_max",
  "has_drivers_license",
  "has_reliable_vehicle",
  "background_check_clearable",
  "motivation_statement",
] as const;

export async function PATCH(req: NextRequest) {
  const body = await req.json();
  const { candidate_id, ...fields } = body;

  if (!candidate_id) {
    return NextResponse.json(
      { error: "candidate_id is required" },
      { status: 400 }
    );
  }

  // Only allow known fields
  const updateData: Record<string, unknown> = {};
  for (const field of ALLOWED_FIELDS) {
    if (field in fields) {
      updateData[field] = fields[field];
    }
  }

  if (Object.keys(updateData).length === 0) {
    return NextResponse.json(
      { error: "No valid fields to update" },
      { status: 400 }
    );
  }

  const supabase = createServerClient();
  const { data, error } = await supabase
    .from("career_prep_candidates")
    .update(updateData)
    .eq("id", candidate_id)
    .select()
    .single();

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json(data);
}

export async function GET(req: NextRequest) {
  const candidateId = req.nextUrl.searchParams.get("candidate_id");
  if (!candidateId) {
    return NextResponse.json(
      { error: "candidate_id is required" },
      { status: 400 }
    );
  }

  const supabase = createServerClient();
  const { data, error } = await supabase
    .from("career_prep_candidates")
    .select(
      "willing_to_travel, pet_comfortable, languages, salary_min, salary_max, has_drivers_license, has_reliable_vehicle, background_check_clearable, motivation_statement"
    )
    .eq("id", candidateId)
    .single();

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json(data);
}
