import { Concert } from "@/lib/types";
import {
  formatCurrency,
  getCostPerHour,
  getFunPointsPer100,
  getTotalCost,
} from "@/lib/concert-metrics";

function StatBox({ title, value, desc }: { title: string; value: string; desc?: string }) {
  return (
    <div className="stat bg-base-100 rounded-xl shadow border border-base-300 p-4">
      <div className="stat-title text-xs font-medium">{title}</div>
      <div className="stat-value text-xl lg:text-2xl">{value}</div>
      {desc && <div className="stat-desc text-xs">{desc}</div>}
    </div>
  );
}

export function DashboardStats({ concerts }: { concerts: Concert[] }) {
  if (concerts.length === 0) return null;

  const enriched = concerts.map((c) => ({
    ...c,
    total: getTotalCost(c),
    costPerHour: getCostPerHour(c),
    funPoints: getFunPointsPer100(c),
  }));

  const totalSpent = enriched.reduce((s, c) => s + c.total, 0);
  const avgCost = totalSpent / concerts.length;
  const avgFun = concerts.reduce((s, c) => s + c.fun_rating, 0) / concerts.length;

  const validCostPerHour = enriched.filter((c) => c.costPerHour !== null);
  const avgCostPerHour =
    validCostPerHour.length > 0
      ? validCostPerHour.reduce((s, c) => s + (c.costPerHour ?? 0), 0) / validCostPerHour.length
      : null;

  const bestValue = [...enriched].sort((a, b) => {
    if (b.funPoints !== a.funPoints) return b.funPoints - a.funPoints;
    return a.concert_name.localeCompare(b.concert_name);
  })[0];

  const mostExpensive = [...enriched].sort((a, b) => b.total - a.total)[0];
  const highestFun = [...enriched].sort((a, b) => b.fun_rating - a.fun_rating)[0];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      <StatBox title="Total concerts" value={String(concerts.length)} />
      <StatBox title="Total amount spent" value={formatCurrency(totalSpent)} />
      <StatBox title="Average cost per concert" value={formatCurrency(avgCost)} />
      <StatBox title="Average fun rating" value={avgFun.toFixed(1)} />
      <StatBox
        title="Average cost per hour"
        value={avgCostPerHour !== null ? formatCurrency(avgCostPerHour) : "—"}
      />
      <StatBox
        title="Best value concert"
        value={bestValue.concert_name}
        desc={`${bestValue.funPoints.toFixed(1)} Fun Points per $100`}
      />
      <StatBox
        title="Most expensive concert"
        value={mostExpensive.concert_name}
        desc={formatCurrency(mostExpensive.total)}
      />
      <StatBox
        title="Highest fun rating"
        value={highestFun.concert_name}
        desc={`${highestFun.fun_rating}/10`}
      />
    </div>
  );
}

