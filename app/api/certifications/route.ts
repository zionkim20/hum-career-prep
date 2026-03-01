import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@/lib/supabase";
import { CertType, CertStatus } from "@/lib/types";
import { TIER_1_CERT_TYPES } from "@/lib/certifications-data";

// GET /api/certifications?candidate_id=xxx
export async function GET(request: NextRequest) {
  const candidateId = request.nextUrl.searchParams.get("candidate_id");
  if (!candidateId) {
    return NextResponse.json(
      { error: "candidate_id is required" },
      { status: 400 }
    );
  }

  const supabase = createClient();
  const { data, error } = await supabase
    .from("career_prep_certifications")
    .select("*")
    .eq("candidate_id", candidateId);

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ certifications: data });
}

// POST /api/certifications — upsert a certification status
export async function POST(request: NextRequest) {
  const body = await request.json();
  const {
    candidate_id,
    cert_type,
    status,
    expiry_date,
  }: {
    candidate_id: string;
    cert_type: CertType;
    status: CertStatus;
    expiry_date?: string | null;
  } = body;

  if (!candidate_id || !cert_type || !status) {
    return NextResponse.json(
      { error: "candidate_id, cert_type, and status are required" },
      { status: 400 }
    );
  }

  const validCertTypes: CertType[] = [
    "drivers_license",
    "background_check",
    "cpr_first_aid",
    "food_safety",
    "hm_certification",
  ];
  const validStatuses: CertStatus[] = [
    "has",
    "in_progress",
    "planned",
    "not_started",
  ];

  if (!validCertTypes.includes(cert_type)) {
    return NextResponse.json(
      { error: "Invalid cert_type" },
      { status: 400 }
    );
  }
  if (!validStatuses.includes(status)) {
    return NextResponse.json(
      { error: "Invalid status" },
      { status: 400 }
    );
  }

  const supabase = createClient();

  // Upsert the certification record
  const { data, error } = await supabase
    .from("career_prep_certifications")
    .upsert(
      {
        candidate_id,
        cert_type,
        status,
        expiry_date: expiry_date || null,
      },
      { onConflict: "candidate_id,cert_type" }
    )
    .select()
    .single();

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  // Check if all Tier 1 certs are complete to update step 8 progress
  const { data: allCerts } = await supabase
    .from("career_prep_certifications")
    .select("cert_type, status")
    .eq("candidate_id", candidate_id);

  const certStatuses: Record<string, string> = {};
  if (allCerts) {
    for (const cert of allCerts) {
      certStatuses[cert.cert_type] = cert.status;
    }
  }

  const tier1Complete = TIER_1_CERT_TYPES.every(
    (ct) => certStatuses[ct] === "has" || certStatuses[ct] === "in_progress"
  );

  // Update checklist progress for step 8
  const stepStatus = tier1Complete ? "completed" : "in_progress";

  // Fetch current progress, merge step_8 status, and save back
  const { data: candidate } = await supabase
    .from("career_prep_candidates")
    .select("checklist_progress")
    .eq("id", candidate_id)
    .single();

  const currentProgress =
    (candidate?.checklist_progress as Record<string, string>) || {};
  currentProgress.step_8 = stepStatus;

  await supabase
    .from("career_prep_candidates")
    .update({ checklist_progress: currentProgress })
    .eq("id", candidate_id);

  return NextResponse.json({
    certification: data,
    step_8_complete: tier1Complete,
  });
}
