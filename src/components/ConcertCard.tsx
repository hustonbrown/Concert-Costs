import { Concert } from "@/lib/types";
import {
  formatCurrency,
  formatDate,
  getCostPerHour,
  getFunPointsPer100,
  getTopCostCategories,
  getTotalCost,
} from "@/lib/concert-metrics";
import { Calendar, MapPin, Star } from "lucide-react";

export function ConcertCard({ concert }: { concert: Concert }) {
  const total = getTotalCost(concert);
  const costPerHour = getCostPerHour(concert);
  const funPoints = getFunPointsPer100(concert);
  const topCategories = getTopCostCategories(concert);

  return (
    <div className="card bg-base-100 shadow-md border border-base-300">
      <div className="card-body gap-3">
        <div className="flex flex-wrap items-start justify-between gap-2">
          <div>
            <h3 className="card-title text-lg">{concert.concert_name}</h3>
            <p className="text-sm text-base-content/70">{concert.artist}</p>
          </div>
          <div className="badge badge-primary gap-1">
            <Star className="h-3 w-3" />
            {concert.fun_rating}/10
          </div>
        </div>

        <div className="flex flex-col gap-1 text-sm text-base-content/80">
          <span className="flex items-center gap-1">
            <MapPin className="h-3.5 w-3.5 shrink-0" />
            {concert.venue} · {concert.city}
            {concert.state ? `, ${concert.state}` : ""}
          </span>
          <span className="flex items-center gap-1">
            <Calendar className="h-3.5 w-3.5 shrink-0" />
            {formatDate(concert.concert_date)}
          </span>
        </div>

        <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
          <div className="stat bg-base-200 rounded-lg p-3">
            <div className="stat-title text-xs">Total cost</div>
            <div className="stat-value text-base">{formatCurrency(total)}</div>
          </div>
          <div className="stat bg-base-200 rounded-lg p-3">
            <div className="stat-title text-xs">Cost / hour</div>
            <div className="stat-value text-base">
              {costPerHour !== null ? formatCurrency(costPerHour) : "—"}
            </div>
          </div>
          <div className="stat bg-base-200 rounded-lg p-3 col-span-2 sm:col-span-1">
            <div className="stat-title text-xs">Fun Points per $100</div>
            <div className="stat-value text-base">{funPoints.toFixed(1)}</div>
          </div>
        </div>

        {topCategories.length > 0 && (
          <div>
            <p className="text-xs font-medium text-base-content/60 mb-1">Top costs</p>
            <div className="flex flex-wrap gap-1">
              {topCategories.map((c) => (
                <span key={c.label} className="badge badge-outline badge-sm">
                  {c.label}: {formatCurrency(c.amount)}
                </span>
              ))}
            </div>
          </div>
        )}

        {concert.notes && (
          <p className="text-sm text-base-content/70 border-t border-base-300 pt-2">
            {concert.notes}
          </p>
        )}
      </div>
    </div>
  );
}

