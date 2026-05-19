"use client";

import { useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { getSupabaseConfigError } from "@/lib/supabase/env";
import { useRouter } from "next/navigation";

type Mode = "login" | "signup";

function FormRow({
  label,
  id,
  children,
}: {
  label: string;
  id: string;
  children: React.ReactNode;
}) {
  return (
    <div className="grid grid-cols-[minmax(5.5rem,7rem)_1fr] items-center gap-x-4 gap-y-1">
      <label htmlFor={id} className="text-sm font-medium text-right">
        {label}
      </label>
      <div className="min-w-0">{children}</div>
    </div>
  );
}

export function AuthForm() {
  const router = useRouter();
  const [mode, setMode] = useState<Mode>("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<{ type: "error" | "success"; text: string } | null>(
    null
  );

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setMessage(null);

    const configError = getSupabaseConfigError();
    if (configError) {
      setMessage({ type: "error", text: configError });
      setLoading(false);
      return;
    }

    const supabase = createClient();

    if (mode === "signup") {
      const { error } = await supabase.auth.signUp({ email, password });
      if (error) {
        setMessage({ type: "error", text: error.message });
      } else {
        setMessage({
          type: "success",
          text: "Account created! Check your email to confirm, then log in.",
        });
      }
    } else {
      const { error } = await supabase.auth.signInWithPassword({ email, password });
      if (error) {
        setMessage({ type: "error", text: error.message });
      } else {
        router.push("/app");
        router.refresh();
      }
    }

    setLoading(false);
  }

  return (
    <div className="w-full max-w-md">
      <div role="tablist" className="tabs tabs-boxed mb-6">
        <button
          type="button"
          role="tab"
          className={`tab flex-1 ${mode === "login" ? "tab-active" : ""}`}
          onClick={() => setMode("login")}
        >
          Log in
        </button>
        <button
          type="button"
          role="tab"
          className={`tab flex-1 ${mode === "signup" ? "tab-active" : ""}`}
          onClick={() => setMode("signup")}
        >
          Sign up
        </button>
      </div>

      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <FormRow label="Email" id="email">
          <input
            id="email"
            type="email"
            className="input input-bordered w-full"
            placeholder="you@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            autoComplete="email"
          />
        </FormRow>

        <FormRow label="Password" id="password">
          <input
            id="password"
            type="password"
            className="input input-bordered w-full"
            placeholder="••••••••"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            minLength={6}
            autoComplete={mode === "signup" ? "new-password" : "current-password"}
          />
        </FormRow>

        {message && (
          <div
            role="alert"
            className={`alert ${message.type === "error" ? "alert-error" : "alert-success"} text-sm`}
          >
            <span>{message.text}</span>
          </div>
        )}

        <button type="submit" className="btn btn-primary w-full mt-2" disabled={loading}>
          {loading ? (
            <span className="loading loading-spinner loading-sm" />
          ) : mode === "login" ? (
            "Log in"
          ) : (
            "Create account"
          )}
        </button>
      </form>
    </div>
  );
}

