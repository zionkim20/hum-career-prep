import { NextRequest, NextResponse } from "next/server";
import { createServerClient } from "@/lib/supabase-server";

// GET /api/experiences?candidate_id=xxx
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
    .from("career_prep_experiences")
    .select("*")
    .eq("candidate_id", candidateId)
    .order("sort_order", { ascending: true });

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json(data);
}

// POST /api/experiences — create a new experience entry
export async function POST(req: NextRequest) {
  const body = await req.json();
  const { candidate_id, role_title, family_description, duration, responsibilities, achievements, sort_order } = body;

  if (!candidate_id) {
    return NextResponse.json(
      { error: "candidate_id is required" },
      { status: 400 }
    );
  }

  const supabase = createServerClient();
  const { data, error } = await supabase
    .from("career_prep_experiences")
    .insert({
      candidate_id,
      role_title: role_title || "",
      family_description: family_description || "",
      duration: duration || "",
      responsibilities: responsibilities || [],
      achievements: achievements || [],
      sort_order: sort_order ?? 0,
    })
    .select()
    .single();

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json(data, { status: 201 });
}
