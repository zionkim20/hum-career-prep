import { NextRequest, NextResponse } from "next/server";
import { createServerClient } from "@/lib/supabase-server";

// PATCH /api/experiences/[id] — update an experience entry
export async function PATCH(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  const body = await req.json();
  const { role_title, family_description, duration, responsibilities, achievements, sort_order } = body;

  const updates: Record<string, unknown> = {};
  if (role_title !== undefined) updates.role_title = role_title;
  if (family_description !== undefined) updates.family_description = family_description;
  if (duration !== undefined) updates.duration = duration;
  if (responsibilities !== undefined) updates.responsibilities = responsibilities;
  if (achievements !== undefined) updates.achievements = achievements;
  if (sort_order !== undefined) updates.sort_order = sort_order;

  if (Object.keys(updates).length === 0) {
    return NextResponse.json(
      { error: "No fields to update" },
      { status: 400 }
    );
  }

  const supabase = createServerClient();
  const { data, error } = await supabase
    .from("career_prep_experiences")
    .update(updates)
    .eq("id", params.id)
    .select()
    .single();

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json(data);
}

// DELETE /api/experiences/[id] — remove an experience entry
export async function DELETE(
  _req: NextRequest,
  { params }: { params: { id: string } }
) {
  const supabase = createServerClient();
  const { error } = await supabase
    .from("career_prep_experiences")
    .delete()
    .eq("id", params.id);

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ success: true });
}
