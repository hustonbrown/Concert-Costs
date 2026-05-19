import { ConcertForm } from "@/components/ConcertForm";

export default function AddConcertPage() {
  return (
    <div className="flex flex-col gap-6 max-w-3xl">
      <div>
        <h2 className="text-2xl font-bold">Add Concert</h2>
        <p className="text-base-content/70 mt-1">
          Log a show you attended. We&apos;ll calculate totals and value for you.
        </p>
      </div>
      <ConcertForm />
    </div>
  );
}

