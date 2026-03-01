import { notFound } from "next/navigation";
import { createServiceClient } from "@/lib/supabase";
import CopyProfileLink from "@/components/CopyProfileLink";

interface PublicProfilePageProps {
  params: { slug: string };
}

export default async function PublicProfilePage({
  params,
}: PublicProfilePageProps) {
  const supabase = createServiceClient();

  const { data: candidate, error } = await supabase
    .from("career_prep_candidates")
    .select(
      "id, first_name, last_name, headline, about_narrative, profile_slug, photo_url, location_city, location_state, years_experience"
    )
    .eq("profile_slug", params.slug)
    .single();

  if (error || !candidate) {
    notFound();
  }

  const fullName = [candidate.first_name, candidate.last_name]
    .filter(Boolean)
    .join(" ");

  const location = [candidate.location_city, candidate.location_state]
    .filter(Boolean)
    .join(", ");

  return (
    <div className="min-h-screen bg-hum-bg">
      <div className="mx-auto max-w-3xl px-4 py-12">
        {/* Profile header */}
        <div className="rounded-2xl bg-white p-8 shadow-hum-md">
          <div className="flex items-start gap-6">
            {candidate.photo_url ? (
              <img
                src={candidate.photo_url}
                alt={fullName}
                className="h-24 w-24 rounded-full object-cover shadow-hum-sm"
              />
            ) : (
              <div className="flex h-24 w-24 items-center justify-center rounded-full bg-sage-light text-2xl font-semibold text-sage-dark">
                {(candidate.first_name?.[0] || "")
                  .concat(candidate.last_name?.[0] || "")
                  .toUpperCase()}
              </div>
            )}

            <div className="flex-1">
              <h1 className="font-display text-3xl text-forest">{fullName}</h1>
              {candidate.headline && (
                <p className="mt-1 text-lg text-hum-body">
                  {candidate.headline}
                </p>
              )}
              <div className="mt-2 flex flex-wrap items-center gap-3 text-sm text-hum-gray">
                {location && <span>{location}</span>}
                {candidate.years_experience && (
                  <span>{candidate.years_experience}+ years experience</span>
                )}
              </div>

              <div className="mt-4">
                <CopyProfileLink slug={candidate.profile_slug} />
              </div>
            </div>
          </div>
        </div>

        {/* About section */}
        {candidate.about_narrative && (
          <div className="mt-6 rounded-2xl bg-white p-8 shadow-hum-md">
            <h2 className="font-display text-xl text-forest">About</h2>
            <p className="mt-3 whitespace-pre-wrap text-hum-body">
              {candidate.about_narrative}
            </p>
          </div>
        )}

        {/* HUM Prepped badge */}
        <div className="mt-6 rounded-2xl bg-white p-6 shadow-hum-md">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-success/10">
              <svg
                width="20"
                height="20"
                viewBox="0 0 20 20"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
              >
                <path
                  d="M8.5 13.5L4.5 9.5L5.91 8.09L8.5 10.67L14.09 5.09L15.5 6.5L8.5 13.5Z"
                  fill="#5A8A6A"
                />
              </svg>
            </div>
            <div>
              <p className="font-semibold text-forest">HUM Prepped</p>
              <p className="text-sm text-hum-gray">
                This candidate is preparing with HUM Career Prep
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
