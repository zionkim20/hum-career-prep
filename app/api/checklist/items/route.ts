import { cookies } from "next/headers";
import { createClient } from "@/lib/supabase";
import { NextResponse } from "next/server";

export async function POST(request: Request) {
  const cookieStore = cookies();
  const token = cookieStore.get("hum_token")?.value;

  if (!token) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { step, items } = await request.json();

  if (!step || !items || typeof items !== "object") {
    return NextResponse.json(
      { error: "Missing step or items" },
      { status: 400 }
    );
  }

  const supabase = createClient();

  const { data: candidate, error: fetchError } = await supabase
    .from("career_prep_candidates")
    .select("id, checklist_progress")
    .eq("access_token", token)
    .single();

  if (fetchError || !candidate) {
    return NextResponse.json(
      { error: "Candidate not found" },
      { status: 404 }
    );
  }

  const checkedCount = Object.values(items).filter(Boolean).length;
  const stepStatus = checkedCount >= 5 ? "completed" : "in_progress";

  const updatedProgress = {
    ...candidate.checklist_progress,
    [`step_${step}`]: stepStatus,
    [`step_${step}_items`]: items,
  };

  const { error: updateError } = await supabase
    .from("career_prep_candidates")
    .update({ checklist_progress: updatedProgress })
    .eq("id", candidate.id);

  if (updateError) {
    return NextResponse.json(
      { error: "Failed to update progress" },
      { status: 500 }
    );
  }

  return NextResponse.json({ success: true, progress: updatedProgress });
}
