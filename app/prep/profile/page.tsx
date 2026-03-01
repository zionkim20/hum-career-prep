import { cookies } from "next/headers";
import { getCandidate } from "@/lib/auth";
import { ProfileBuilderClient } from "./profile-builder-client";

export default async function ProfilePage() {
  const cookieStore = cookies();
  const token = cookieStore.get("hum_token")?.value;

  let candidate = null;

  if (token) {
    try {
      candidate = await getCandidate(token);
    } catch {
      // Supabase not configured yet — use demo data
    }
  }

  return (
    <ProfileBuilderClient
      initialData={{
        first_name: candidate?.first_name ?? "",
        last_name: candidate?.last_name ?? "",
        headline: candidate?.headline ?? "",
        about_narrative: candidate?.about_narrative ?? "",
        location_city: candidate?.location_city ?? "",
        location_state: candidate?.location_state ?? "",
        start_availability: candidate?.start_availability ?? "",
        schedule_preference: candidate?.schedule_preference ?? "",
        arrangement: candidate?.arrangement ?? "",
        photo_url: candidate?.photo_url ?? "",
      }}
    />
  );
}
