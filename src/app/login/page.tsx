import { AuthForm } from "@/components/AuthForm";
import { ThemeSelector } from "@/components/ThemeSelector";
import { Music2 } from "lucide-react";

export const dynamic = "force-dynamic";

export default function LoginPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/20 via-base-200 to-secondary/20 flex flex-col">
      <header className="flex justify-end p-4">
        <ThemeSelector />
      </header>

      <main className="flex-1 flex flex-col items-center justify-center px-4 pb-16">
        <div className="text-center mb-8 max-w-lg">
          <div className="inline-flex rounded-full bg-primary/15 p-4 mb-4">
            <Music2 className="h-12 w-12 text-primary" aria-hidden />
          </div>
          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight mb-3">
            Concert Cost Tracker
          </h1>
          <p className="text-lg text-base-content/70">
            Remember every show. See what you spent, how much fun you had, and which
            concerts were the best bang for your buck.
          </p>
        </div>

        <div className="card bg-base-100 shadow-xl w-full max-w-md border border-base-300">
          <div className="card-body">
            <h2 className="card-title text-center justify-center mb-2">Welcome</h2>
            <p className="text-center text-sm text-base-content/60 mb-4">
              Sign up or log in to start tracking your concerts.
            </p>
            <AuthForm />
          </div>
        </div>
      </main>
    </div>
  );
}

