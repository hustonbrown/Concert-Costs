"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { ThemeSelector } from "./ThemeSelector";
import { LogOut, Menu, Music } from "lucide-react";
import { useState } from "react";

const NAV = [
  { href: "/app", label: "Dashboard", exact: true },
  { href: "/app/add", label: "Add Concert" },
  { href: "/app/concerts", label: "My Concerts" },
  { href: "/app/bucket-list", label: "Bucket List" },
];

export function AppShell({
  userEmail,
  children,
}: {
  userEmail: string;
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const [menuOpen, setMenuOpen] = useState(false);

  async function handleLogout() {
    const supabase = createClient();
    await supabase.auth.signOut();
    router.push("/login");
    router.refresh();
  }

  function isActive(href: string, exact?: boolean) {
    if (exact) return pathname === href;
    return pathname.startsWith(href);
  }

  return (
    <div className="min-h-screen bg-base-200">
      <header className="navbar bg-base-100 shadow-sm px-4 lg:px-8">
        <div className="flex-1 gap-3">
          <Music className="h-7 w-7 text-primary shrink-0" aria-hidden />
          <div>
            <h1 className="text-lg font-bold leading-tight">Concert Cost Tracker</h1>
            <p className="text-xs text-base-content/60 hidden sm:block">
              Track what you spend, how much fun you had, and what was worth it.
            </p>
          </div>
        </div>

        <div className="flex-none gap-2 hidden lg:flex items-center">
          <span className="text-sm text-base-content/70 truncate max-w-[200px]">{userEmail}</span>
          <ThemeSelector />
          <button type="button" className="btn btn-ghost btn-sm gap-1" onClick={handleLogout}>
            <LogOut className="h-4 w-4" />
            Log out
          </button>
        </div>

        <div className="dropdown dropdown-end lg:hidden">
          <button
            type="button"
            tabIndex={0}
            className="btn btn-ghost btn-square"
            aria-label="Open menu"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <Menu className="h-5 w-5" />
          </button>
          {menuOpen && (
            <ul
              tabIndex={0}
              className="dropdown-content menu bg-base-100 rounded-box z-50 mt-2 w-64 p-2 shadow-lg border border-base-300"
            >
              <li className="menu-title px-2 text-xs">{userEmail}</li>
              <li className="px-2 py-2">
                <ThemeSelector />
              </li>
              {NAV.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className={isActive(item.href, item.exact) ? "active" : ""}
                    onClick={() => setMenuOpen(false)}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <button type="button" onClick={handleLogout}>
                  Log out
                </button>
              </li>
            </ul>
          )}
        </div>
      </header>

      <div className="border-b border-base-300 bg-base-100 hidden lg:block">
        <div className="max-w-6xl mx-auto px-8">
          <div role="tablist" className="tabs tabs-bordered">
            {NAV.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                role="tab"
                className={`tab ${isActive(item.href, item.exact) ? "tab-active" : ""}`}
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      </div>

      <main className="max-w-6xl mx-auto px-4 py-6 lg:px-8 lg:py-8">{children}</main>
    </div>
  );
}

