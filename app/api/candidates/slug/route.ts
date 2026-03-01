import { NextRequest, NextResponse } from "next/server";
import { createServiceClient } from "@/lib/supabase";
import { generateUniqueSlug } from "@/lib/slug";

/**
 * POST /api/candidates/slug
 * Generates a unique profile slug for a candidate when they first save their name.
 * Body: { candidateId: string, firstName: string, lastName: string }
 * Returns: { slug: string }
 */
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { candidateId, firstName, lastName } = body;

    if (!candidateId || !firstName || !lastName) {
      return NextResponse.json(
        { error: "candidateId, firstName, and lastName are required" },
        { status: 400 }
      );
    }

    const supabase = createServiceClient();

    // Check if candidate already has a slug
    const { data: candidate, error: fetchError } = await supabase
      .from("career_prep_candidates")
      .select("id, profile_slug")
      .eq("id", candidateId)
      .single();

    if (fetchError || !candidate) {
      return NextResponse.json(
        { error: "Candidate not found" },
        { status: 404 }
      );
    }

    // If candidate already has a slug, return it
    if (candidate.profile_slug) {
      return NextResponse.json({ slug: candidate.profile_slug });
    }

    // Generate a unique slug
    const slug = await generateUniqueSlug(firstName, lastName, candidateId);

    // Save to candidate record
    const { error: updateError } = await supabase
      .from("career_prep_candidates")
      .update({
        profile_slug: slug,
        first_name: firstName,
        last_name: lastName,
        updated_at: new Date().toISOString(),
      })
      .eq("id", candidateId);

    if (updateError) {
      return NextResponse.json(
        { error: "Failed to save slug" },
        { status: 500 }
      );
    }

    return NextResponse.json({ slug });
  } catch {
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
