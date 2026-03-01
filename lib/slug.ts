import { createServiceClient } from "./supabase";

/**
 * Generate a URL-safe slug from a first and last name.
 * Strips accents, removes non-alphanumeric chars, and lowercases.
 * Example: "María Rodriguez" -> "maria-rodriguez"
 */
export function generateSlug(firstName: string, lastName: string): string {
  const combined = `${firstName} ${lastName}`;
  return combined
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "") // strip accents
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, "") // remove non-alphanumeric (keep spaces and hyphens)
    .trim()
    .replace(/\s+/g, "-") // spaces to hyphens
    .replace(/-+/g, "-"); // collapse multiple hyphens
}

/**
 * Generate a unique slug for a candidate. If the base slug is taken,
 * appends an incrementing number: maria-rodriguez-2, maria-rodriguez-3, etc.
 *
 * @param firstName - Candidate's first name
 * @param lastName - Candidate's last name
 * @param excludeCandidateId - Optionally exclude a candidate ID from the uniqueness check
 *                             (useful when updating the same candidate's own record)
 */
export async function generateUniqueSlug(
  firstName: string,
  lastName: string,
  excludeCandidateId?: string
): Promise<string> {
  const baseSlug = generateSlug(firstName, lastName);

  if (!baseSlug) {
    throw new Error("Cannot generate slug from empty name");
  }

  const supabase = createServiceClient();

  // Check if the base slug is available
  let query = supabase
    .from("career_prep_candidates")
    .select("id")
    .eq("profile_slug", baseSlug);

  if (excludeCandidateId) {
    query = query.neq("id", excludeCandidateId);
  }

  const { data: existing } = await query.maybeSingle();

  if (!existing) {
    return baseSlug;
  }

  // Find existing slugs that match the pattern: base-slug, base-slug-2, base-slug-3, ...
  let likeQuery = supabase
    .from("career_prep_candidates")
    .select("profile_slug")
    .like("profile_slug", `${baseSlug}%`);

  if (excludeCandidateId) {
    likeQuery = likeQuery.neq("id", excludeCandidateId);
  }

  const { data: existingSlugs } = await likeQuery;

  const slugSet = new Set(
    (existingSlugs || []).map((row) => row.profile_slug)
  );

  // Find the next available number
  let counter = 2;
  while (slugSet.has(`${baseSlug}-${counter}`)) {
    counter++;
  }

  return `${baseSlug}-${counter}`;
}
