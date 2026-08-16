"use client";

import { useRouter } from "next/navigation";

export default function Navbar({ user }) {
  const router = useRouter();

  async function handleLogout() {
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/login");
  }

  return (
    <nav className="flex items-center justify-between px-6 py-4 bg-white border-b border-[var(--border)]">
      <div className="flex items-center gap-2">
        <span className="status-dot completed" />
        <span className="font-display font-bold text-lg">Tasklog</span>
      </div>
      <div className="flex items-center gap-4">
        <span className="text-sm text-[var(--muted)] hidden sm:inline">
          {user?.name}
        </span>
        <button
          onClick={handleLogout}
          className="text-sm font-medium px-3 py-1.5 rounded-lg border border-[var(--border)] hover:bg-[var(--accent-soft)] transition"
        >
          Log out
        </button>
      </div>
    </nav>
  );
}
