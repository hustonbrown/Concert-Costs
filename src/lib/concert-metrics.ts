import { Concert, COST_FIELDS } from "./types";

export function getTotalCost(concert: Pick<Concert, (typeof COST_FIELDS)[number]["key"]>): number {
  return COST_FIELDS.reduce((sum, { key }) => sum + Number(concert[key] ?? 0), 0);
}

export function getCostPerHour(concert: Pick<Concert, (typeof COST_FIELDS)[number]["key"] | "hours_at_event">): number | null {
  const hours = Number(concert.hours_at_event);
  if (!hours || hours <= 0) return null;
  return getTotalCost(concert) / hours;
}

export function getFunPointsPer100(
  concert: Pick<Concert, (typeof COST_FIELDS)[number]["key"] | "fun_rating">
): number {
  const total = getTotalCost(concert);
  if (total <= 0) return 0;
  return (Number(concert.fun_rating) / total) * 100;
}

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount);
}

export function formatDate(dateStr: string): string {
  const [year, month, day] = dateStr.split("T")[0].split("-").map(Number);
  return new Date(year, month - 1, day).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

export function getTopCostCategories(
  concert: Pick<Concert, (typeof COST_FIELDS)[number]["key"]>,
  limit = 3
): { label: string; amount: number }[] {
  return COST_FIELDS.map(({ key, label }) => ({
    label,
    amount: Number(concert[key] ?? 0),
  }))
    .filter((c) => c.amount > 0)
    .sort((a, b) => b.amount - a.amount)
    .slice(0, limit);
}

export function getCategoryTotals(concerts: Concert[]): { name: string; value: number }[] {
  return COST_FIELDS.map(({ key, label }) => ({
    name: label,
    value: concerts.reduce((sum, c) => sum + Number(c[key] ?? 0), 0),
  })).filter((c) => c.value > 0);
}
