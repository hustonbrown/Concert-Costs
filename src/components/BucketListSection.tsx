"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { BucketListArtist } from "@/lib/types";
import { EmptyState } from "./EmptyState";
import { ListMusic, Trash2 } from "lucide-react";

export function BucketListSection({ artists }: { artists: BucketListArtist[] }) {
  const router = useRouter();
  const [artistName, setArtistName] = useState("");
  const [notes, setNotes] = useState("");
  const [loading, setLoading] = useState(false);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [message, setMessage] = useState<{ type: "error" | "success"; text: string } | null>(
    null
  );

  async function handleAdd(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setMessage(null);

    const supabase = createClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      setMessage({ type: "error", text: "You must be logged in." });
      setLoading(false);
      return;
    }

    const { error } = await supabase.from("bucket_list_artists").insert({
      user_id: user.id,
      artist_name: artistName.trim(),
      notes: notes.trim() || null,
    });

    setLoading(false);

    if (error) {
      setMessage({ type: "error", text: error.message });
      return;
    }

    setArtistName("");
    setNotes("");
    setMessage({ type: "success", text: "Added to your bucket list!" });
    router.refresh();
  }

  async function handleDelete(id: string) {
    setDeletingId(id);
    const supabase = createClient();
    const { error } = await supabase.from("bucket_list_artists").delete().eq("id", id);
    setDeletingId(null);

    if (error) {
      setMessage({ type: "error", text: error.message });
      return;
    }

    router.refresh();
  }

  return (
    <div className="flex flex-col gap-6 max-w-3xl">
      <div className="card bg-base-100 shadow-md border border-base-300">
        <div className="card-body gap-4">
          <h2 className="card-title text-lg flex items-center gap-2">
            <ListMusic className="h-5 w-5 text-primary" />
            Add an artist
          </h2>
          <p className="text-sm text-base-content/60 -mt-2">
            Artists you want to see live someday.
          </p>

          <form onSubmit={handleAdd} className="flex flex-col gap-4">
            <div className="grid grid-cols-1 sm:grid-cols-[minmax(8rem,11rem)_1fr] gap-1 sm:gap-x-4 sm:items-center">
              <label htmlFor="bucket-artist" className="text-sm font-medium sm:text-right">
                Artist or band
              </label>
              <input
                id="bucket-artist"
                className="input input-bordered w-full"
                placeholder="e.g. Taylor Swift"
                value={artistName}
                onChange={(e) => setArtistName(e.target.value)}
                required
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-[minmax(8rem,11rem)_1fr] gap-1 sm:gap-x-4 sm:items-start">
              <label htmlFor="bucket-notes" className="text-sm font-medium sm:text-right pt-2">
                Notes
                <span className="block text-xs font-normal text-base-content/50">Optional</span>
              </label>
              <textarea
                id="bucket-notes"
                className="textarea textarea-bordered w-full"
                rows={2}
                placeholder="Dream venue, who you'd go with, etc."
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
              />
            </div>

            {message && (
              <div
                role="alert"
                className={`alert ${message.type === "error" ? "alert-error" : "alert-success"} text-sm`}
              >
                <span>{message.text}</span>
              </div>
            )}

            <button type="submit" className="btn btn-primary w-full sm:w-auto" disabled={loading}>
              {loading ? <span className="loading loading-spinner loading-sm" /> : "Add to bucket list"}
            </button>
          </form>
        </div>
      </div>

      <div>
        <h2 className="text-xl font-bold mb-4">Your bucket list</h2>
        {artists.length === 0 ? (
          <EmptyState message="No artists on your bucket list yet. Add someone you’d love to see live!" />
        ) : (
          <ul className="flex flex-col gap-3">
            {artists.map((artist) => (
              <li
                key={artist.id}
                className="card bg-base-100 shadow-sm border border-base-300"
              >
                <div className="card-body flex-row items-center justify-between gap-4 py-4">
                  <div className="min-w-0">
                    <h3 className="font-semibold text-lg">{artist.artist_name}</h3>
                    {artist.notes && (
                      <p className="text-sm text-base-content/70 mt-1">{artist.notes}</p>
                    )}
                    <p className="text-xs text-base-content/50 mt-1">
                      Added{" "}
                      {new Date(artist.created_at).toLocaleDateString("en-US", {
                        month: "short",
                        day: "numeric",
                        year: "numeric",
                      })}
                    </p>
                  </div>
                  <button
                    type="button"
                    className="btn btn-ghost btn-sm text-error shrink-0"
                    aria-label={`Remove ${artist.artist_name} from bucket list`}
                    disabled={deletingId === artist.id}
                    onClick={() => handleDelete(artist.id)}
                  >
                    {deletingId === artist.id ? (
                      <span className="loading loading-spinner loading-xs" />
                    ) : (
                      <Trash2 className="h-4 w-4" />
                    )}
                  </button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
