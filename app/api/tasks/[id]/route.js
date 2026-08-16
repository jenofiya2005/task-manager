import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getUserFromRequest } from "@/lib/auth";

// Helper: make sure the task exists AND belongs to the logged-in user.
// This stops User A from editing or deleting User B's tasks.
async function getOwnedTask(taskId, userId) {
  const task = await prisma.task.findUnique({ where: { id: taskId } });
  if (!task || task.userId !== userId) return null;
  return task;
}

// GET /api/tasks/:id -> get one task
export async function GET(req, { params }) {
  const user = getUserFromRequest(req);
  if (!user) return NextResponse.json({ error: "Not authenticated." }, { status: 401 });

  const taskId = parseInt(params.id, 10);
  const task = await getOwnedTask(taskId, user.userId);
  if (!task) return NextResponse.json({ error: "Task not found." }, { status: 404 });

  return NextResponse.json({ task });
}

// PUT /api/tasks/:id -> update a task (title, description, status, dueDate)
export async function PUT(req, { params }) {
  const user = getUserFromRequest(req);
  if (!user) return NextResponse.json({ error: "Not authenticated." }, { status: 401 });

  const taskId = parseInt(params.id, 10);
  const existing = await getOwnedTask(taskId, user.userId);
  if (!existing) return NextResponse.json({ error: "Task not found." }, { status: 404 });

  try {
    const { title, description, status, dueDate } = await req.json();

    const task = await prisma.task.update({
      where: { id: taskId },
      data: {
        title: title !== undefined ? title.trim() : existing.title,
        description: description !== undefined ? description : existing.description,
        status: status !== undefined ? status : existing.status,
        dueDate: dueDate !== undefined ? (dueDate ? new Date(dueDate) : null) : existing.dueDate,
      },
    });

    return NextResponse.json({ task });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: "Something went wrong." }, { status: 500 });
  }
}

// DELETE /api/tasks/:id -> delete a task
export async function DELETE(req, { params }) {
  const user = getUserFromRequest(req);
  if (!user) return NextResponse.json({ error: "Not authenticated." }, { status: 401 });

  const taskId = parseInt(params.id, 10);
  const existing = await getOwnedTask(taskId, user.userId);
  if (!existing) return NextResponse.json({ error: "Task not found." }, { status: 404 });

  await prisma.task.delete({ where: { id: taskId } });

  return NextResponse.json({ success: true });
}
