"use client";

import { useState } from "react";

const STATUS_LABELS = {
  pending: "Pending",
  "in-progress": "In progress",
  completed: "Completed",
};

const STATUS_ORDER = ["pending", "in-progress", "completed"];

export default function TaskItem({ task, onUpdate, onDelete }) {
  const [editing, setEditing] = useState(false);
  const [title, setTitle] = useState(task.title);
  const [description, setDescription] = useState(task.description || "");
  const [saving, setSaving] = useState(false);

  async function cycleStatus() {
    const currentIndex = STATUS_ORDER.indexOf(task.status);
    const nextStatus = STATUS_ORDER[(currentIndex + 1) % STATUS_ORDER.length];
    const res = await fetch(`/api/tasks/${task.id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status: nextStatus }),
    });
    if (res.ok) {
      const data = await res.json();
      onUpdate(data.task);
    }
  }

  async function saveEdit() {
    setSaving(true);
    const res = await fetch(`/api/tasks/${task.id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title, description }),
    });
    if (res.ok) {
      const data = await res.json();
      onUpdate(data.task);
      setEditing(false);
    }
    setSaving(false);
  }

  async function handleDelete() {
    if (!confirm("Delete this task? This can't be undone.")) return;
    const res = await fetch(`/api/tasks/${task.id}`, { method: "DELETE" });
    if (res.ok) onDelete(task.id);
  }

  const isCompleted = task.status === "completed";

  return (
    <div className="bg-white rounded-xl border border-[var(--border)] p-4 flex gap-3">
      <button
        onClick={cycleStatus}
        title={`Status: ${STATUS_LABELS[task.status]} — click to advance`}
        className={`status-dot ${task.status} mt-1.5`}
      />

      <div className="flex-1 min-w-0">
        {editing ? (
          <div className="space-y-2">
            <input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full rounded-lg border border-[var(--border)] px-2 py-1.5 text-sm outline-none focus:ring-2 focus:ring-accent"
            />
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows={2}
              className="w-full rounded-lg border border-[var(--border)] px-2 py-1.5 text-sm outline-none focus:ring-2 focus:ring-accent"
            />
            <div className="flex gap-2">
              <button
                onClick={saveEdit}
                disabled={saving}
                className="text-xs font-medium px-3 py-1.5 rounded-lg bg-[var(--ink)] text-white hover:opacity-90"
              >
                {saving ? "Saving…" : "Save"}
              </button>
              <button
                onClick={() => setEditing(false)}
                className="text-xs font-medium px-3 py-1.5 rounded-lg text-[var(--muted)] hover:bg-gray-100"
              >
                Cancel
              </button>
            </div>
          </div>
        ) : (
          <>
            <div className="flex items-start justify-between gap-2">
              <p
                className={`font-medium ${isCompleted ? "line-through text-[var(--muted)]" : ""}`}
              >
                {task.title}
              </p>
              <span className="text-[11px] uppercase tracking-wide text-[var(--muted)] whitespace-nowrap mt-0.5">
                {STATUS_LABELS[task.status]}
              </span>
            </div>
            {task.description && (
              <p className="text-sm text-[var(--muted)] mt-1">{task.description}</p>
            )}
            {task.dueDate && (
              <p className="text-xs text-[var(--muted)] mt-2">
                Due {new Date(task.dueDate).toLocaleDateString()}
              </p>
            )}
            <div className="flex gap-3 mt-2">
              <button
                onClick={() => setEditing(true)}
                className="text-xs font-medium text-accent hover:underline"
              >
                Edit
              </button>
              <button
                onClick={handleDelete}
                className="text-xs font-medium text-warn hover:underline"
              >
                Delete
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
