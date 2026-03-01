import { NextRequest, NextResponse } from 'next/server';
import { createServerClient } from '@/lib/supabase';

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const candidateId = searchParams.get('candidateId');

  if (!candidateId) {
    return NextResponse.json({ error: 'candidateId is required' }, { status: 400 });
  }

  const supabase = createServerClient();
  const { data, error } = await supabase
    .from('career_prep_skills')
    .select('*')
    .eq('candidate_id', candidateId);

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ skills: data });
}

export async function PUT(request: NextRequest) {
  const body = await request.json();
  const { candidateId, skills } = body as {
    candidateId: string;
    skills: { category: string; skill_name: string }[];
  };

  if (!candidateId) {
    return NextResponse.json({ error: 'candidateId is required' }, { status: 400 });
  }

  const supabase = createServerClient();

  // Delete all existing skills for this candidate, then insert the new set
  const { error: deleteError } = await supabase
    .from('career_prep_skills')
    .delete()
    .eq('candidate_id', candidateId);

  if (deleteError) {
    return NextResponse.json({ error: deleteError.message }, { status: 500 });
  }

  if (skills.length > 0) {
    const rows = skills.map((s) => ({
      candidate_id: candidateId,
      skill_name: s.skill_name,
      category: s.category,
    }));

    const { error: insertError } = await supabase
      .from('career_prep_skills')
      .insert(rows);

    if (insertError) {
      return NextResponse.json({ error: insertError.message }, { status: 500 });
    }
  }

  return NextResponse.json({ success: true, count: skills.length });
}
