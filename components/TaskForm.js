"use client";

import { useState } from "react";

export default function TaskForm({ onCreate }) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [dueDate, setDueDate] = useState("");
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    if (!title.trim()) return;
    setLoading(true);

    const res = await fetch("/api/tasks", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title, description, dueDate: dueDate || null }),
    });

    if (res.ok) {
      const data = await res.json();
      onCreate(data.task);
      setTitle("");
      setDescription("");
      setDueDate("");
      setOpen(false);
    }
    setLoading(false);
  }

  if (!open) {
    return (
      <button
        onClick={() => setOpen(true)}
        className="w-full text-left px-4 py-3 rounded-xl border border-dashed border-[var(--border)] text-[var(--muted)] hover:border-accent hover:text-accent transition bg-white"
      >
        + Add a new task
      </button>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white rounded-xl border border-[var(--border)] p-4 space-y-3"
    >
      <input
        autoFocus
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Task title"
        required
        className="w-full rounded-lg border border-[var(--border)] px-3 py-2 outline-none focus:ring-2 focus:ring-accent"
      />
      <textarea
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        placeholder="Description (optional)"
        rows={2}
        className="w-full rounded-lg border border-[var(--border)] px-3 py-2 outline-none focus:ring-2 focus:ring-accent"
      />
      <div className="flex items-center gap-3">
        <input
          type="date"
          value={dueDate}
          onChange={(e) => setDueDate(e.target.value)}
          className="rounded-lg border border-[var(--border)] px-3 py-2 outline-none focus:ring-2 focus:ring-accent text-sm"
        />
        <div className="flex-1" />
        <button
          type="button"
          onClick={() => setOpen(false)}
          className="px-3 py-2 text-sm rounded-lg text-[var(--muted)] hover:bg-gray-100"
        >
          Cancel
        </button>
        <button
          type="submit"
          disabled={loading}
          className="px-4 py-2 text-sm rounded-lg bg-[var(--ink)] text-white font-medium hover:opacity-90 disabled:opacity-50"
        >
          {loading ? "Adding…" : "Add task"}
        </button>
      </div>
    </form>
  );
}
