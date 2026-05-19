import { createClient } from "@/lib/supabase/server";
import { BucketListArtist } from "@/lib/types";
import { BucketListSection } from "@/components/BucketListSection";

export const dynamic = "force-dynamic";

export default async function BucketListPage() {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("bucket_list_artists")
    .select("*")
    .order("artist_name", { ascending: true });

  if (error) {
    return (
      <div role="alert" className="alert alert-error">
        <span>Could not load bucket list: {error.message}</span>
      </div>
    );
  }

  const artists = (data ?? []) as BucketListArtist[];

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h2 className="text-2xl font-bold">Concert Bucket List</h2>
        <p className="text-base-content/70 mt-1">
          Keep a running list of artists you hope to see live.
        </p>
      </div>
      <BucketListSection artists={artists} />
    </div>
  );
}
