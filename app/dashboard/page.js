"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Navbar from "@/components/Navbar";
import TaskForm from "@/components/TaskForm";
import TaskItem from "@/components/TaskItem";

export default function DashboardPage() {
  const router = useRouter();
  const [user, setUser] = useState(null);
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("all");

  useEffect(() => {
    async function load() {
      const meRes = await fetch("/api/auth/me");
      if (!meRes.ok) {
        router.push("/login");
        return;
      }
      const meData = await meRes.json();
      setUser(meData.user);

      const tasksRes = await fetch("/api/tasks");
      const tasksData = await tasksRes.json();
      setTasks(tasksData.tasks || []);
      setLoading(false);
    }
    load();
  }, [router]);

  function handleCreate(task) {
    setTasks((prev) => [task, ...prev]);
  }

  function handleUpdate(updatedTask) {
    setTasks((prev) => prev.map((t) => (t.id === updatedTask.id ? updatedTask : t)));
  }

  function handleDelete(taskId) {
    setTasks((prev) => prev.filter((t) => t.id !== taskId));
  }

  const filteredTasks = tasks.filter((t) => filter === "all" || t.status === filter);

  const counts = {
    all: tasks.length,
    pending: tasks.filter((t) => t.status === "pending").length,
    "in-progress": tasks.filter((t) => t.status === "in-progress").length,
    completed: tasks.filter((t) => t.status === "completed").length,
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center text-[var(--muted)]">
        Loading…
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      <Navbar user={user} />

      <main className="max-w-2xl mx-auto px-6 py-8">
        <h1 className="font-display text-2xl font-bold mb-1">
          Your tasks
        </h1>
        <p className="text-[var(--muted)] text-sm mb-6">
          Click the dot on any task to move it through pending → in progress → completed.
        </p>

        <div className="flex gap-2 mb-5 flex-wrap">
          {["all", "pending", "in-progress", "completed"].map((key) => (
            <button
              key={key}
              onClick={() => setFilter(key)}
              className={`text-xs font-medium px-3 py-1.5 rounded-full border transition ${
                filter === key
                  ? "bg-[var(--ink)] text-white border-[var(--ink)]"
                  : "border-[var(--border)] text-[var(--muted)] bg-white hover:bg-[var(--accent-soft)]"
              }`}
            >
              {key === "all" ? "All" : key === "in-progress" ? "In progress" : key[0].toUpperCase() + key.slice(1)}{" "}
              <span className="opacity-60">({counts[key]})</span>
            </button>
          ))}
        </div>

        <div className="space-y-3">
          <TaskForm onCreate={handleCreate} />

          {filteredTasks.length === 0 ? (
            <p className="text-sm text-[var(--muted)] text-center py-8">
              {filter === "all"
                ? "No tasks yet — add your first one above."
                : `No ${filter.replace("-", " ")} tasks.`}
            </p>
          ) : (
            filteredTasks.map((task) => (
              <TaskItem
                key={task.id}
                task={task}
                onUpdate={handleUpdate}
                onDelete={handleDelete}
              />
            ))
          )}
        </div>
      </main>
    </div>
  );
}
