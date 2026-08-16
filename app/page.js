import Link from "next/link";

export default function HomePage() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center px-6">
      <div className="max-w-md w-full text-center">
        <div className="inline-flex items-center gap-2 mb-6">
          <span className="status-dot completed" />
          <span className="status-dot in-progress" />
          <span className="status-dot pending" />
        </div>
        <h1 className="font-display text-4xl font-bold tracking-tight mb-3">
          Tasklog
        </h1>
        <p className="text-[var(--muted)] mb-10">
          A focused place to create, track, and finish your work — one task
          at a time.
        </p>
        <div className="flex gap-3 justify-center">
          <Link
            href="/signup"
            className="px-5 py-2.5 rounded-lg bg-[var(--ink)] text-white font-medium hover:opacity-90 transition"
          >
            Create account
          </Link>
          <Link
            href="/login"
            className="px-5 py-2.5 rounded-lg border border-[var(--border)] bg-white font-medium hover:bg-[var(--accent-soft)] transition"
          >
            Log in
          </Link>
        </div>
      </div>
    </main>
  );
}
