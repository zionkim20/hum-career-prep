import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@/lib/supabase";
import { getCandidate } from "@/lib/auth";

const ALLOWED_FIELDS = new Set([
  "first_name",
  "last_name",
  "headline",
  "about_narrative",
  "location_city",
  "location_state",
  "start_availability",
  "schedule_preference",
  "arrangement",
  "photo_url",
]);

export async function PATCH(request: NextRequest) {
  const token = request.cookies.get("hum_token")?.value;

  if (!token) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const candidate = await getCandidate(token);
  if (!candidate) {
    return NextResponse.json({ error: "Candidate not found" }, { status: 404 });
  }

  const body = await request.json();

  // Filter to only allowed fields
  const updates: Record<string, unknown> = {};
  for (const [key, value] of Object.entries(body)) {
    if (ALLOWED_FIELDS.has(key)) {
      updates[key] = value;
    }
  }

  if (Object.keys(updates).length === 0) {
    return NextResponse.json({ error: "No valid fields" }, { status: 400 });
  }

  updates.updated_at = new Date().toISOString();

  const supabase = createClient();
  const { error } = await supabase
    .from("career_prep_candidates")
    .update(updates)
    .eq("id", candidate.id);

  if (error) {
    return NextResponse.json(
      { error: "Failed to save" },
      { status: 500 }
    );
  }

  return NextResponse.json({ ok: true });
}
