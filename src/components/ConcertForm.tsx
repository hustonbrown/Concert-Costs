"use client";

import { useMemo, useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { COST_FIELDS } from "@/lib/types";
import { formatCurrency } from "@/lib/concert-metrics";

const emptyForm = {
  concert_name: "",
  artist: "",
  venue: "",
  city: "",
  state: "",
  concert_date: "",
  distance_from_home: "0",
  hours_at_event: "",
  ticket_cost: "0",
  ticket_fees: "0",
  parking_cost: "0",
  food_drink_cost: "0",
  merchandise_cost: "0",
  lodging_cost: "0",
  travel_cost: "0",
  other_cost: "0",
  fun_rating: "7",
  notes: "",
};

function FormField({
  label,
  id,
  hint,
  children,
  className = "",
}: {
  label: string;
  id: string;
  hint?: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={`grid grid-cols-1 sm:grid-cols-[minmax(8rem,11rem)_1fr] gap-1 sm:gap-x-4 sm:items-center ${className}`}>
      <div className="sm:text-right">
        <label htmlFor={id} className="text-sm font-medium">
          {label}
        </label>
        {hint && <p className="text-xs text-base-content/50">{hint}</p>}
      </div>
      <div className="min-w-0">{children}</div>
    </div>
  );
}

export function ConcertForm() {
  const [form, setForm] = useState(emptyForm);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const costPreview = useMemo(() => {
    return COST_FIELDS.reduce((sum, { key }) => sum + Number(form[key] ?? 0), 0);
  }, [form]);

  function updateField(key: string, value: string) {
    setForm((prev) => ({ ...prev, [key]: value }));
    setSuccess(false);
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setSuccess(false);

    const supabase = createClient();

    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      setError("You must be logged in to save a concert.");
      setLoading(false);
      return;
    }

    const { error: insertError } = await supabase.from("concerts").insert({
      user_id: user.id,
      concert_name: form.concert_name.trim(),
      artist: form.artist.trim(),
      venue: form.venue.trim(),
      city: form.city.trim(),
      state: form.state.trim(),
      concert_date: form.concert_date,
      distance_from_home: Number(form.distance_from_home) || 0,
      hours_at_event: Number(form.hours_at_event),
      ticket_cost: Number(form.ticket_cost) || 0,
      ticket_fees: Number(form.ticket_fees) || 0,
      parking_cost: Number(form.parking_cost) || 0,
      food_drink_cost: Number(form.food_drink_cost) || 0,
      merchandise_cost: Number(form.merchandise_cost) || 0,
      lodging_cost: Number(form.lodging_cost) || 0,
      travel_cost: Number(form.travel_cost) || 0,
      other_cost: Number(form.other_cost) || 0,
      fun_rating: Number(form.fun_rating),
      notes: form.notes.trim() || null,
    });

    setLoading(false);

    if (insertError) {
      setError(insertError.message);
      return;
    }

    setSuccess(true);
    setForm(emptyForm);
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-6">
      {success && (
        <div role="alert" className="alert alert-success">
          <span>Concert saved! Add another or check My Concerts.</span>
        </div>
      )}
      {error && (
        <div role="alert" className="alert alert-error">
          <span>{error}</span>
        </div>
      )}

      <div className="card bg-base-100 shadow-md border border-base-300">
        <div className="card-body gap-4">
          <h2 className="card-title text-lg">Concert details</h2>
          <p className="text-sm text-base-content/60 -mt-2">
            Tell us where you went and when.
          </p>

          <FormField label="Concert name" id="concert_name">
            <input
              id="concert_name"
              className="input input-bordered w-full"
              value={form.concert_name}
              onChange={(e) => updateField("concert_name", e.target.value)}
              required
              placeholder="Summer Tour Night 1"
            />
          </FormField>
          <FormField label="Artist or band" id="artist">
            <input
              id="artist"
              className="input input-bordered w-full"
              value={form.artist}
              onChange={(e) => updateField("artist", e.target.value)}
              required
            />
          </FormField>
          <FormField label="Venue" id="venue">
            <input
              id="venue"
              className="input input-bordered w-full"
              value={form.venue}
              onChange={(e) => updateField("venue", e.target.value)}
              required
            />
          </FormField>
          <FormField label="City" id="city">
            <input
              id="city"
              className="input input-bordered w-full"
              value={form.city}
              onChange={(e) => updateField("city", e.target.value)}
              required
            />
          </FormField>
          <FormField label="State" id="state">
            <input
              id="state"
              className="input input-bordered w-full"
              value={form.state}
              onChange={(e) => updateField("state", e.target.value)}
              placeholder="MS"
            />
          </FormField>
          <FormField label="Concert date" id="concert_date">
            <input
              id="concert_date"
              type="date"
              className="input input-bordered w-full"
              value={form.concert_date}
              onChange={(e) => updateField("concert_date", e.target.value)}
              required
            />
          </FormField>
          <FormField label="Distance from home" id="distance" hint="Miles">
            <input
              id="distance"
              type="number"
              min="0"
              step="0.1"
              className="input input-bordered w-full"
              value={form.distance_from_home}
              onChange={(e) => updateField("distance_from_home", e.target.value)}
            />
          </FormField>
          <FormField label="Hours at event" id="hours" hint="Approximate time on site">
            <input
              id="hours"
              type="number"
              min="0.5"
              step="0.5"
              className="input input-bordered w-full"
              value={form.hours_at_event}
              onChange={(e) => updateField("hours_at_event", e.target.value)}
              required
            />
          </FormField>
          <FormField label="Notes" id="notes">
            <textarea
              id="notes"
              className="textarea textarea-bordered w-full"
              rows={3}
              value={form.notes}
              onChange={(e) => updateField("notes", e.target.value)}
              placeholder="Anything memorable about the night?"
            />
          </FormField>
        </div>
      </div>

      <div className="card bg-base-100 shadow-md border border-base-300">
        <div className="card-body gap-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="card-title text-lg">Costs</h2>
              <p className="text-sm text-base-content/60 -mt-1">
                Enter amounts in dollars. Leave blank fields as $0.
              </p>
            </div>
            <div className="stat bg-primary/10 rounded-lg px-4 py-2">
              <div className="stat-title text-xs">Total cost</div>
              <div className="stat-value text-lg text-primary">
                {formatCurrency(costPreview)}
              </div>
            </div>
          </div>

          {COST_FIELDS.map(({ key, label }) => (
            <FormField key={key} label={label} id={key}>
              <input
                id={key}
                type="number"
                min="0"
                step="0.01"
                className="input input-bordered w-full"
                value={form[key]}
                onChange={(e) => updateField(key, e.target.value)}
              />
            </FormField>
          ))}
        </div>
      </div>

      <div className="card bg-base-100 shadow-md border border-base-300">
        <div className="card-body gap-4">
          <h2 className="card-title text-lg">Fun rating</h2>
          <p className="text-sm text-base-content/60 -mt-2">
            How much did you enjoy the show?
          </p>

          <div className="px-2">
            <input
              type="range"
              min={1}
              max={10}
              step={1}
              className="range range-primary w-full"
              value={form.fun_rating}
              onChange={(e) => updateField("fun_rating", e.target.value)}
            />
            <div className="flex justify-between text-xs px-1 mt-1 text-base-content/60">
              <span>1 — Terrible Time</span>
              <span className="font-bold text-primary text-base">{form.fun_rating}</span>
              <span>10 — Best Time Ever</span>
            </div>
          </div>
        </div>
      </div>

      <button type="submit" className="btn btn-primary btn-lg w-full sm:w-auto" disabled={loading}>
        {loading ? <span className="loading loading-spinner" /> : "Save concert"}
      </button>
    </form>
  );
}

