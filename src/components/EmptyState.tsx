import { Music2 } from "lucide-react";

export function EmptyState({
  message = "No concerts logged yet. Add your first concert to start seeing your dashboard.",
}: {
  message?: string;
}) {
  return (
    <div className="flex flex-col items-center justify-center gap-4 rounded-2xl border border-dashed border-base-300 bg-base-200/50 px-6 py-16 text-center">
      <div className="rounded-full bg-primary/10 p-4">
        <Music2 className="h-10 w-10 text-primary" aria-hidden />
      </div>
      <p className="max-w-md text-base-content/80">{message}</p>
    </div>
  );
}

